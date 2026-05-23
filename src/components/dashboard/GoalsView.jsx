import { Plus } from "lucide-react";

export default function GoalsView({ goalForm, milestones, onGoalForm, onCreateGoal }) {
  return (
    <div className="space-y-6">
      <form onSubmit={onCreateGoal} className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[var(--shadow)]">
        <p className="text-sm font-black uppercase tracking-[0.2em] text-[var(--primary)]">Goal file</p>
        <h2 className="mt-2 text-2xl font-black text-[var(--text)]">Create a goal</h2>
        <input className="mt-4 w-full rounded-2xl border border-[var(--border)] bg-[var(--surface-muted)] px-4 py-3 text-[var(--text)]" placeholder="Goal title" value={goalForm.title} onChange={(event) => onGoalForm({ ...goalForm, title: event.target.value })} />
        <textarea className="mt-3 w-full rounded-2xl border border-[var(--border)] bg-[var(--surface-muted)] px-4 py-3 text-[var(--text)]" placeholder="Why this goal matters" value={goalForm.goal_description} onChange={(event) => onGoalForm({ ...goalForm, goal_description: event.target.value })} />
        <input className="mt-3 w-full rounded-2xl border border-[var(--border)] bg-[var(--surface-muted)] px-4 py-3 text-[var(--text)]" type="date" value={goalForm.target_date} onChange={(event) => onGoalForm({ ...goalForm, target_date: event.target.value })} />
        <button className="mt-4 inline-flex items-center gap-2 rounded-full bg-[var(--primary)] px-5 py-3 font-black text-white"><Plus size={18} /> Add goal</button>
      </form>

      <section className="grid gap-4 md:grid-cols-2">
        {milestones.map((goal) => (
          <article key={goal.id} className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[var(--shadow)]">
            <div className="flex items-center justify-between gap-4">
              <h3 className="text-xl font-black text-[var(--text)]">{goal.title}</h3>
              <span className="rounded-full bg-[var(--primary-soft)] px-3 py-1 text-xs font-black text-[var(--primary)]">{goal.status}</span>
            </div>
            <p className="mt-3 leading-7 text-[var(--muted)]">{goal.goal_description || "No description yet."}</p>
            <div className="mt-5 h-2 overflow-hidden rounded-full bg-[var(--border)]">
              <div className="h-full rounded-full bg-gradient-to-r from-[var(--primary)] to-[var(--accent)]" style={{ width: `${goal.progress_pct || 0}%` }} />
            </div>
            <p className="mt-3 text-sm font-bold text-[var(--muted)]">Target: {String(goal.target_date || "").slice(0, 10)}</p>
          </article>
        ))}
      </section>
    </div>
  );
}
