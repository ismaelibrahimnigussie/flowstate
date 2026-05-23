import { Circle, Clock3, Trash2 } from "lucide-react";
import { statusLabel } from "./utils";

export function Stat({ icon: Icon, value, label }) {
  return (
    <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[var(--shadow)]">
      <Icon className="text-[var(--primary)]" />
      <p className="mt-4 text-3xl font-black text-[var(--text)]">{value}</p>
      <p className="text-sm text-[var(--muted)]">{label}</p>
    </div>
  );
}

export function TaskRow({ task, busy, onStatus, onReschedule, onDelete }) {
  return (
    <article className="rounded-3xl border border-[var(--border)] bg-[var(--surface-muted)] p-4">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-2xl font-black text-white" style={{ background: task.category_color || "var(--primary)" }}>
            {task.category_icon || <Circle size={18} />}
          </span>
          <div>
            <h3 className="font-black text-[var(--text)]">{task.title}</h3>
            <p className="mt-1 flex flex-wrap items-center gap-2 text-sm text-[var(--muted)]">
              <Clock3 size={14} />
              {task.deadline_time || "Anytime"} · {task.category_name || "Journey"} · {statusLabel(task.status)}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <button disabled={busy} onClick={() => onStatus(task, "active")} className="rounded-full border border-[var(--border)] px-3 py-2 text-xs font-black text-[var(--text)] disabled:opacity-50">Start</button>
          <button disabled={busy} onClick={() => onStatus(task, task.status === "done" ? "pending" : "done")} className="rounded-full bg-[var(--primary)] px-3 py-2 text-xs font-black text-white disabled:opacity-50">{task.status === "done" ? "Undo" : "Win"}</button>
          <button disabled={busy} onClick={() => onReschedule(task)} className="rounded-full border border-[var(--border)] px-3 py-2 text-xs font-black text-[var(--text)] disabled:opacity-50">Move</button>
          <button disabled={busy} onClick={() => onDelete(task)} className="grid h-9 w-9 place-items-center rounded-full border border-[var(--border)] text-[var(--muted)] disabled:opacity-50"><Trash2 size={15} /></button>
        </div>
      </div>
    </article>
  );
}
