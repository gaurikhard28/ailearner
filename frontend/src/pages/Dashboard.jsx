import { useEffect, useState } from 'react';
import { api } from '../services/api';
import { FileUp, LayoutDashboard, BarChart3, BrainCircuit, Send, Sparkles, FileText, X } from 'lucide-react';

const NAV = [
  [LayoutDashboard, 'Overview'],
  [FileUp, 'Upload'],
  [BarChart3, 'Analysis'],
  [BrainCircuit, 'Training'],
];

function NoData({ go, message }) {
  return (
    <div className="empty-state">
      <span className="upload-icon"><FileUp /></span>
      <h2>{message || 'No data available'}</h2>
      <p>Start by uploading your first file to create a searchable index and unlock insights.</p>
      <button className="button primary" onClick={go}>Upload data</button>
    </div>
  );
}

function Data({ data }) {
  const metrics = data?.metrics || {};
  const documents = data?.documents || [];

  return (
    <section>
      <h1>Live data overview</h1>
      <p className="subhead">Values below come only from uploaded, indexed files.</p>
      <div className="metrics-grid">
        {Object.entries(metrics).length > 0 ? (
          Object.entries(metrics).map(([k, v]) => (
            <article className="metric-card" key={k}>
              <span>{k}</span>
              <strong>{v}</strong>
              <p>API derived</p>
            </article>
          ))
        ) : (
          <article className="metric-card empty">
            <span>Awaiting data</span>
            <strong>—</strong>
            <p>Metrics appear after indexing</p>
          </article>
        )}
      </div>
      <section className="panel">
        <h2>Indexed documents</h2>
        {documents.length > 0 ? (
          documents.map(d => (
            <div className="report-row" key={d.id}>
              <span className="file-icon"><FileText /></span>
              <div>
                <b>{d.name}</b>
                <small>{d.chunks} chunks • {d.characters.toLocaleString()} characters</small>
              </div>
              <span className="badge">✓ Indexed</span>
            </div>
          ))
        ) : (
          <div className="report-row empty">
            <span className="file-icon"><FileText /></span>
            <div>
              <b>No documents indexed yet</b>
              <small>Upload and process files to begin</small>
            </div>
          </div>
        )}
      </section>
    </section>
  );
}

export default function Dashboard() {
  const [tab, setTab] = useState('Overview');
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [messages, setMessages] = useState([]);
  const [q, setQ] = useState('');
  const [training, setTraining] = useState(null);

  const load = async () => {
    setBusy(true);
    setError('');
    try {
      const result = await api.dashboard();
      setData(result);
    } catch (e) {
      setError('Backend unavailable — start FastAPI on localhost:8000.');
    } finally {
      setBusy(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const upload = async f => {
    if (!f) return;
    setBusy(true);
    setError('');
    try {
      await api.upload(f);
      await load();
      setTab('Analysis');
    } catch (e) {
      setError(e?.message || 'Upload failed.');
    } finally {
      setBusy(false);
    }
  };

  const ask = async e => {
    e.preventDefault();
    const question = q.trim();
    if (!question) return;

    setQ('');
    setMessages(m => [...m, { who: 'You', text: question }]);
    setError('');

    try {
      const r = await api.ask(question);
      setMessages(m => [...m, { who: 'Nexora AI', text: r.answer, citations: r.citations }]);
    } catch (e) {
      setError(e?.message || 'Unable to get an answer right now.');
    }
  };

  const train = async () => {
    setBusy(true);
    setError('');
    try {
      const result = await api.train();
      setTraining(result);
    } catch (e) {
      setError(e?.message || 'Training evaluation failed.');
    } finally {
      setBusy(false);
    }
  };

  const empty = !data?.has_data;

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-mark"><Sparkles size={18} /></span>
          nexora<span className="brand-dot">.</span>
        </div>
        <nav>
          {NAV.map(([I, n]) => (
            <button
              className={tab === n ? 'nav-item active' : 'nav-item'}
              onClick={() => setTab(n)}
              key={n}
            >
              <I size={18} />
              {n}
            </button>
          ))}
        </nav>
      </aside>
      <main className="main-panel">
        <header className="topbar">
          <span>AI OPERATIONS / <b>{tab}</b></span>
          <button className="button secondary" onClick={load} disabled={busy}>
            {busy ? 'Refreshing…' : 'Refresh'}
          </button>
        </header>
        <section className="content">
          {error && (
            <div className="connection-banner">
              <span>{error}</span>
              <button className="close-button" onClick={() => setError('')}>
                <X size={14} />
              </button>
            </div>
          )}
          {tab === 'Overview' && (
            empty ? (
              <section className="hero">
                <p className="eyebrow">PRIVATE · GROUNDED · TRACEABLE</p>
                <h1>Turn files into<br /><em>decision intelligence.</em></h1>
                <p>Upload your own data, create a persistent vector index, then analyse and ask questions with cited answers.</p>
                <button className="button primary" onClick={() => setTab('Upload')}>Get started</button>
              </section>
            ) : (
              <Data data={data} />
            )
          )}
          {tab === 'Upload' && (
            <section className="upload-zone">
              <div className="upload-drop">
                <span className="upload-icon"><FileUp size={28} /></span>
                <h2>Upload & index</h2>
                <p>Supports PDF, CSV, JSON, TXT, Markdown, Python, and logs. Automatically parsed, chunked, and embedded.</p>
                <label className="button primary">
                  {busy ? 'Processing…' : 'Select file'}
                  <input type="file" disabled={busy} onChange={e => upload(e.target.files[0])} />
                </label>
              </div>
            </section>
          )}
          {tab === 'Analysis' && (
            empty ? (
              <NoData go={() => setTab('Upload')} />
            ) : (
              <>
                <Data data={data} />
                <section className="panel">
                  <h2>Suggestions</h2>
                  <ul>
                    <li>Review your indexed documents for quality and relevance</li>
                    <li>Use the copilot to ask questions about your data</li>
                    <li>Check the Training tab to evaluate model performance</li>
                  </ul>
                </section>
              </>
            )
          )}
          {tab === 'Training' && (
            empty ? (
              <NoData go={() => setTab('Upload')} message="No training data available" />
            ) : (
              <section className="panel">
                <h1>Train / test evaluation</h1>
                <p className="subhead">Runs an 80/20 readiness split from indexed data, with structured accuracy metrics.</p>
                <button className="button primary" onClick={train} disabled={busy}>
                  {busy ? 'Running…' : 'Run evaluation'}
                </button>
                {training && <pre className="result">{JSON.stringify(training, null, 2)}</pre>}
              </section>
            )
          )}
          <section className="chat-wide">
            <b>✦ Grounded AI copilot</b>
            <small>{empty ? 'Upload data to enable chat' : 'All answers sourced from your indexed files'}</small>
            <div className="messages">
              {messages.map((m, i) => (
                <article className={m.who === 'You' ? 'user' : ''} key={i}>
                  <b>{m.who}</b>
                  <p>{m.text}</p>
                  {m.citations?.map(c => (
                    <small key={c.chunk}>Source chunk {c.chunk}</small>
                  ))}
                </article>
              ))}
            </div>
            <form onSubmit={ask}>
              <input
                value={q}
                disabled={empty}
                onChange={e => setQ(e.target.value)}
                placeholder={empty ? 'Upload a file to activate chat' : 'Ask about uploaded data…'}
              />
              <button className="button primary" disabled={empty || busy}>
                <Send size={15} />
              </button>
            </form>
          </section>
        </section>
      </main>
    </div>
  );
}
