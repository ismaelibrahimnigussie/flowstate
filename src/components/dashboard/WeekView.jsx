import { CalendarDays, CheckCircle2, Flame } from "lucide-react";
import { Stat } from "./shared";
import { statusLabel } from "./utils";

export default function WeekView({ data }) {
  const upcoming = data?.upcomingTasks || [];

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <Stat icon={CalendarDays} value={data?.weekly?.total_tasks || 0} label="weekly tasks" />
        <Stat icon={CheckCircle2} value={data?.weekly?.completion_pct || "0.0"} label="completion %" />
        <Stat icon={Flame} value={data?.deadline?.on_time_pct || "0.0"} label="on-time %" />
      </div>

      <section className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[var(--shadow)]">
        <p className="text-sm font-black uppercase tracking-[0.2em] text-[var(--accent)]">Week file</p>
        <h2 className="mt-2 text-2xl font-black text-[var(--text)]">Upcoming journey</h2>
        <div className="mt-5 space-y-3">
          {upcoming.length ? upcoming.map((task) => (
            <article key={task.id} className="flex items-center justify-between gap-4 rounded-3xl border border-[var(--border)] bg-[var(--surface-muted)] p-4">
              <div>
                <p className="font-black text-[var(--text)]">{task.title}</p>
                <p className="text-sm text-[var(--muted)]">{String(task.scheduled_date || "").slice(0, 10)} · {task.category_name || "Journey"}</p>
              </div>
              <span className="rounded-full bg-[var(--primary-soft)] px-3 py-1 text-xs font-black text-[var(--primary)]">{statusLabel(task.status)}</span>
            </article>
          )) : <p className="py-8 text-center font-bold text-[var(--muted)]">No upcoming tasks yet.</p>}
        </div>
      </section>
    </div>
  );
}
