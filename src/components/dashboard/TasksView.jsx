import { Plus } from "lucide-react";
import { TaskRow } from "./shared";

export default function TasksView({
  taskForm,
  categories,
  milestones,
  tasks,
  upcomingTasks,
  busyTask,
  onTaskForm,
  onCreateTask,
  onStatus,
  onReschedule,
  onDelete,
}) {
  const allTasks = [...tasks, ...(upcomingTasks || []).filter((task) => !tasks.some((todayTask) => todayTask.id === task.id))];

  return (
    <div className="space-y-6">
      <form onSubmit={onCreateTask} className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[var(--shadow)]">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.2em] text-[var(--accent)]">Task file</p>
            <h2 className="text-2xl font-black text-[var(--text)]">Add the next Go</h2>
          </div>
          <button className="inline-flex items-center gap-2 rounded-full bg-[var(--primary)] px-5 py-3 font-black text-white"><Plus size={18} /> Add</button>
        </div>
        <div className="mt-5 grid gap-3 md:grid-cols-2">
          <input className="rounded-2xl border border-[var(--border)] bg-[var(--surface-muted)] px-4 py-3 text-[var(--text)] md:col-span-2" placeholder="Task title" value={taskForm.title} onChange={(event) => onTaskForm({ ...taskForm, title: event.target.value })} />
          <input className="rounded-2xl border border-[var(--border)] bg-[var(--surface-muted)] px-4 py-3 text-[var(--text)]" type="date" value={taskForm.scheduled_date} onChange={(event) => onTaskForm({ ...taskForm, scheduled_date: event.target.value })} />
          <input className="rounded-2xl border border-[var(--border)] bg-[var(--surface-muted)] px-4 py-3 text-[var(--text)]" type="time" value={taskForm.deadline_time} onChange={(event) => onTaskForm({ ...taskForm, deadline_time: event.target.value })} />
          <select className="rounded-2xl border border-[var(--border)] bg-[var(--surface-muted)] px-4 py-3 text-[var(--text)]" value={taskForm.category_id} onChange={(event) => onTaskForm({ ...taskForm, category_id: event.target.value })}>
            <option value="">No category</option>
            {categories.map((category) => <option key={category.id} value={category.id}>{category.icon} {category.name}</option>)}
          </select>
          <select className="rounded-2xl border border-[var(--border)] bg-[var(--surface-muted)] px-4 py-3 text-[var(--text)]" value={taskForm.milestone_id} onChange={(event) => onTaskForm({ ...taskForm, milestone_id: event.target.value })}>
            <option value="">Active goal</option>
            {milestones.map((milestone) => <option key={milestone.id} value={milestone.id}>{milestone.title}</option>)}
          </select>
          <input className="rounded-2xl border border-[var(--border)] bg-[var(--surface-muted)] px-4 py-3 text-[var(--text)]" type="number" min="1" placeholder="Minutes" value={taskForm.estimated_minutes} onChange={(event) => onTaskForm({ ...taskForm, estimated_minutes: event.target.value })} />
          <input className="rounded-2xl border border-[var(--border)] bg-[var(--surface-muted)] px-4 py-3 text-[var(--text)]" placeholder="Description" value={taskForm.description} onChange={(event) => onTaskForm({ ...taskForm, description: event.target.value })} />
        </div>
      </form>

      <section className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[var(--shadow)]">
        <h2 className="text-2xl font-black text-[var(--text)]">All visible tasks</h2>
        <div className="mt-5 space-y-3">
          {allTasks.length ? allTasks.map((task) => (
            <TaskRow key={task.id} task={task} busy={busyTask === task.id} onStatus={onStatus} onReschedule={onReschedule} onDelete={onDelete} />
          )) : <p className="py-8 text-center font-bold text-[var(--muted)]">No tasks yet.</p>}
        </div>
      </section>
    </div>
  );
}
