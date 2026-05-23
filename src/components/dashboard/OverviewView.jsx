import { CalendarDays, CheckCircle2, Flame } from "lucide-react";
import { Stat, TaskRow } from "./shared";

export default function OverviewView({ data, tasks, completion, busyTask, onStatus, onReschedule, onDelete }) {
  return (
    <div className="space-y-6">
      <div className="journey-shine rounded-[2rem] bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] p-8 text-white shadow-[0_24px_80px_var(--primary-glow)]">
        <p className="text-sm font-black uppercase tracking-[0.24em] text-white/75">Dashboard</p>
        <h1 className="mt-4 text-4xl font-black sm:text-6xl">Welcome back, {data?.user?.name || "Goal traveler"}.</h1>
        <p className="mt-5 max-w-xl text-lg leading-8 text-white/82">
          Your goals, milestones, week, and tasks are ready. Pick a step and keep moving from Go to Goal.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Stat icon={CalendarDays} value={tasks.length} label="today steps" />
        <Stat icon={CheckCircle2} value={`${completion}%`} label="journey lit" />
        <Stat icon={Flame} value={data?.weekly?.total_tasks || 0} label="weekly quests" />
      </div>

      <section className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[var(--shadow)]">
        <div className="flex items-center justify-between gap-4 border-b border-[var(--border)] pb-4">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.2em] text-[var(--accent)]">Today</p>
            <h2 className="text-2xl font-black text-[var(--text)]">Quest steps</h2>
          </div>
          <span className="rounded-full bg-[var(--primary-soft)] px-3 py-1 text-sm font-black text-[var(--primary)]">{completion}% complete</span>
        </div>
        <div className="mt-5 space-y-3">
          {tasks.length ? tasks.map((task) => (
            <TaskRow key={task.id} task={task} busy={busyTask === task.id} onStatus={onStatus} onReschedule={onReschedule} onDelete={onDelete} />
          )) : <p className="py-8 text-center font-bold text-[var(--muted)]">No tasks for today yet.</p>}
        </div>
      </section>
    </div>
  );
}
