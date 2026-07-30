# AI Operations Studio

A full-stack, generic GenAI platform for **real-time anomaly detection**, **document intelligence**, and **AI-assisted decision support**. It maps directly to the production anomaly-detection brief while also supporting compliance policies, research papers, and code-review material.

## What it demonstrates

- Upload and index CSV, JSON, TXT, Markdown, PDF, log, and Python files.
- Local Retrieval-Augmented Generation (RAG): extract text → chunk → index → retrieve → grounded answer with citations.
- Real-time-style operations dashboard, alert queue, data-health signals, recommendations, and operator feedback.
- Report generation and a training-run API with evaluation metrics.
- Dependency-light, offline-first implementation that is easy to demo. External embeddings/LLMs are optional upgrades.

## Current real-data behaviour

The UI begins with no operational data. Uploading a supported file calls `POST /api/documents/upload`; the backend extracts text, splits it into overlapping chunks, creates token embeddings, and persists them in `data/vector_store.json`. Only then do the overview, analysis, training, report, and chat experiences become available. The chatbot calls `POST /api/ask` and returns structured answer, confidence, actions, and citations from the local vector index.

## Flow

```text
Frontend Upload → FastAPI /documents/upload → file storage → text extraction
  → overlapping chunks → local retrieval index → document metadata
Frontend Chat → FastAPI /ask → retrieve relevant chunks → grounded response + sources
Frontend Dashboard → FastAPI /dashboard → telemetry / alerts / chart data
Frontend Reports → FastAPI /reports/latest → downloadable intelligence report
Feedback → /feedback → future threshold tuning and training dataset
```

## Repository layout

| Directory | Purpose |
|---|---|
| `frontend/` | Interactive React/Vite dashboard |
| `backend/` | FastAPI API, upload and orchestration routes |
| `rag/` | Local chunking, hashed embeddings, retrieval |
| `ai/` | Anomaly scoring, grounded response and suggestions |
| `backend/data/uploads/` | Runtime uploaded documents (created automatically) |
| `docs/` | Design notes and extensible architecture docs |

## Run locally

1. Start the backend:

   ```powershell
   cd backend
   python -m venv .venv
   .\.venv\Scripts\Activate.ps1
   pip install -r requirements.txt
   $env:PYTHONPATH=".."
   uvicorn app.main:app --reload --port 8000
   ```

2. In another terminal, start the frontend:

   ```powershell
   cd frontend
   npm install
   $env:VITE_API_BASE_URL="http://localhost:8000/api"
   npm run dev
   ```

3. Open the UI, choose **Upload**, upload a file, then ask a question through the chatbot. The FastAPI docs are at `http://localhost:8000/docs`.

## Production upgrades

- Replace `rag/engine.py` hashed vectors with OpenAI embeddings, Azure OpenAI, or sentence-transformers plus pgvector/Chroma.
- Add user authentication, tenant isolation, a job queue, object storage, malware scanning, and audit logs.
- Feed real IoT/MES/API data into a streaming broker and run anomaly detection with versioned models.
- Use LangGraph when your process needs multi-step/conditional workflows (e.g. retrieve → assess confidence → request clarification → generate report). The current service stays deliberately simple and reliable for a hackathon demo.

## API highlights

| Endpoint | Use |
|---|---|
| `POST /api/documents/upload` | Upload, extract, chunk and index a document |
| `POST /api/ask` | RAG question answering with source excerpts |
| `GET /api/dashboard` | Metrics, alerts and chart data |
| `GET /api/suggestions` | AI action recommendations |
| `POST /api/training/run` | Demo training/evaluation run |
| `GET /api/reports/latest` | Downloadable report text |
