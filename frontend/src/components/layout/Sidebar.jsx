import {
  LayoutDashboard,
  Upload,
  BarChart3,
  ListChecks,
  Settings,
  ShieldCheck,
} from "lucide-react";

const navItems = [
  {
    key: "overview",
    label: "Dashboard",
    icon: LayoutDashboard,
  },
  {
    key: "upload",
    label: "Upload",
    icon: Upload,
  },
  {
    key: "reports",
    label: "Reports",
    icon: BarChart3,
  },
  {
    key: "suggestions",
    label: "Suggestions",
    icon: ListChecks,
  },
];

export default function Sidebar({ view, setView }) {
  return (
    <aside className="sidebar">
      <div className="sidebar__brand">
        <ShieldCheck size={20} />
        <span>CodeGuard AI</span>
      </div>

      <nav className="sidebar__nav">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = view === item.key;

          return (
            <button
              key={item.key}
              type="button"
              className={`sidebar__item ${isActive ? "active" : ""}`}
              onClick={() => setView(item.key)}
              aria-current={isActive ? "page" : undefined}
            >
              <Icon size={16} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="sidebar__footer">
        <button type="button" className="sidebar__item sidebar__item--settings">
          <Settings size={15} />
          <span>Settings</span>
        </button>
      </div>
    </aside>
  );
}
