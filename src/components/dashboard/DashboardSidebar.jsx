import {
  ArrowLeft,
  CalendarDays,
  CheckSquare,
  ChevronLeft,
  ChevronRight,
  Flag,
  LayoutDashboard,
  LogOut,
  Trophy,
} from "lucide-react";

const navItems = [
  { id: "overview", label: "Dashboard", icon: LayoutDashboard },
  { id: "tasks", label: "Tasks", icon: CheckSquare },
  { id: "goals", label: "Goals", icon: Flag },
  { id: "milestones", label: "Milestones", icon: Trophy },
  { id: "week", label: "Week", icon: CalendarDays },
];

export default function DashboardSidebar({ activeView, collapsed, user, onView, onToggle, onLogout }) {
  return (
    <aside className={`sticky top-0 h-screen border-r border-[var(--border)] bg-[var(--surface)] p-4 transition-all ${collapsed ? "w-[5.5rem]" : "w-72"}`}>
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between gap-2">
          <a href="/" className="grid h-11 w-11 place-items-center rounded-2xl bg-[var(--surface-muted)] text-[var(--text)]">
            <ArrowLeft size={19} />
          </a>
          {!collapsed && (
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-black text-[var(--text)]">GoGoal</p>
              <p className="truncate text-xs text-[var(--muted)]">Back to landing</p>
            </div>
          )}
          <button className="grid h-10 w-10 place-items-center rounded-full border border-[var(--border)] text-[var(--text)]" onClick={onToggle}>
            {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
          </button>
        </div>

        <nav className="mt-8 space-y-2">
          {navItems.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => onView(id)}
              className={`flex w-full items-center gap-3 rounded-2xl px-3 py-3 text-left font-black transition ${
                activeView === id ? "bg-[var(--primary)] text-white" : "text-[var(--muted)] hover:bg-[var(--surface-muted)] hover:text-[var(--text)]"
              }`}
              title={collapsed ? label : undefined}
            >
              <Icon size={20} />
              {!collapsed && <span>{label}</span>}
            </button>
          ))}
        </nav>

        <div className="mt-auto rounded-3xl border border-[var(--border)] bg-[var(--surface-muted)] p-3">
          {!collapsed && (
            <div className="mb-3">
              <p className="truncate font-black text-[var(--text)]">{user?.name || "Goal traveler"}</p>
              <p className="truncate text-xs text-[var(--muted)]">{user?.email}</p>
            </div>
          )}
          <button onClick={onLogout} className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[var(--primary)] px-3 py-3 font-black text-white">
            <LogOut size={18} />
            {!collapsed && <span>Sign out</span>}
          </button>
        </div>
      </div>
    </aside>
  );
}
