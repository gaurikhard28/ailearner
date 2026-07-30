import { useState } from "react";
import { Search, GitBranch, ChevronDown } from "lucide-react";

export default function Topbar(){
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const suggestions = [
    "Recent files",
    "Open issues",
    "Pull requests",
    "Team boards",
  ].filter((item) => item.toLowerCase().includes(query.toLowerCase()));

  return (
    <>
      <div className="topbar">
        <div className={`search ${focused ? "active" : ""}`}>
          <Search size={16} />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            placeholder="Search files, issues..."
          />
          {focused && (
            <div className="search-hint">
              {suggestions.length > 0 ? (
                suggestions.map((item) => (
                  <button key={item} type="button" className="hint-item" onMouseDown={(e) => e.preventDefault()}>
                    {item}
                  </button>
                ))
              ) : (
                <div className="hint-empty">No matching items</div>
              )}
            </div>
          )}
        </div>

        <div className="profile">
          <button type="button" className="branch">
            <GitBranch size={14} />
            main
          </button>

          <button type="button" className="avatar" onClick={() => setDropdownOpen((prev) => !prev)}>
            GG
            <ChevronDown size={14} />
          </button>

          {dropdownOpen && (
            <div className="profile-dropdown">
              <button type="button">View profile</button>
              <button type="button">Settings</button>
              <button type="button">Logout</button>
            </div>
          )}
        </div>
      </div>

      <style>{`
        .topbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 16px 20px;
          background: linear-gradient(135deg, #1d2648 0%, #2f3e74 100%);
          color: #f8fafc;
          border-radius: 18px;
          box-shadow: 0 18px 50px rgba(15, 23, 42, 0.18);
          gap: 16px;
        }

        .search {
          position: relative;
          flex: 1;
          max-width: 520px;
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px 16px;
          border-radius: 14px;
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.12);
          transition: transform 0.2s ease, box-shadow 0.2s ease, background 0.2s ease;
        }

        .search.active {
          transform: translateY(-1px);
          box-shadow: 0 18px 30px rgba(15, 23, 42, 0.14);
          background: rgba(255, 255, 255, 0.12);
        }

        .search svg {
          color: #cbd5e1;
        }

        .search input {
          flex: 1;
          min-width: 0;
          border: none;
          outline: none;
          background: transparent;
          color: #f8fafc;
          font-size: 0.95rem;
          letter-spacing: 0.01em;
        }

        .search input::placeholder {
          color: rgba(248, 250, 252, 0.65);
        }

        .search-hint {
          position: absolute;
          left: 0;
          right: 0;
          top: calc(100% + 10px);
          background: rgba(15, 23, 42, 0.96);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 14px;
          padding: 10px;
          backdrop-filter: blur(10px);
          z-index: 10;
          box-shadow: 0 18px 40px rgba(15, 23, 42, 0.25);
        }

        .hint-item,
        .hint-empty {
          width: 100%;
          text-align: left;
          font-size: 0.9rem;
          color: #e2e8f0;
        }

        .hint-item {
          padding: 8px 10px;
          border-radius: 10px;
          background: transparent;
          border: none;
          cursor: pointer;
          transition: background 0.2s ease;
        }

        .hint-item:hover {
          background: rgba(255, 255, 255, 0.08);
        }

        .hint-empty {
          padding: 6px 10px;
          color: rgba(226, 232, 240, 0.7);
        }

        .profile {
          display: flex;
          align-items: center;
          gap: 12px;
          position: relative;
        }

        .branch,
        .avatar {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          border: none;
          border-radius: 14px;
          padding: 12px 16px;
          background: rgba(255, 255, 255, 0.08);
          color: #f8fafc;
          cursor: pointer;
          font-size: 0.95rem;
          transition: background 0.2s ease, transform 0.2s ease;
        }

        .branch:hover,
        .avatar:hover {
          background: rgba(255, 255, 255, 0.14);
          transform: translateY(-1px);
        }

        .avatar {
          min-width: 48px;
          justify-content: center;
          font-weight: 700;
        }

        .profile-dropdown {
          position: absolute;
          right: 0;
          top: calc(100% + 14px);
          background: rgba(15, 23, 42, 0.98);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 16px;
          overflow: hidden;
          display: grid;
          gap: 4px;
          padding: 8px;
          min-width: 160px;
          box-shadow: 0 20px 40px rgba(15, 23, 42, 0.18);
        }

        .profile-dropdown button {
          width: 100%;
          text-align: left;
          border: none;
          background: transparent;
          color: #e2e8f0;
          padding: 10px 12px;
          border-radius: 12px;
          cursor: pointer;
          transition: background 0.2s ease;
        }

        .profile-dropdown button:hover {
          background: rgba(255, 255, 255, 0.08);
        }
      `}</style>
    </>
  );
}
