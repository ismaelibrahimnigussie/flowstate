import { Plus } from "lucide-react";

export default function MilestonesView({ categoryForm, categories, milestones, onCategoryForm, onCreateCategory }) {
  return (
    <div className="space-y-6">
      <section className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[var(--shadow)]">
        <p className="text-sm font-black uppercase tracking-[0.2em] text-[var(--accent)]">Milestones file</p>
        <h2 className="mt-2 text-2xl font-black text-[var(--text)]">Goal checkpoints</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {milestones.map((milestone) => (
            <article key={milestone.id} className="rounded-3xl border border-[var(--border)] bg-[var(--surface-muted)] p-5">
              <p className="font-black text-[var(--text)]">{milestone.title}</p>
              <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{milestone.goal_description || "No details yet."}</p>
              <p className="mt-4 text-sm font-black text-[var(--primary)]">{milestone.progress_pct || 0}% complete</p>
            </article>
          ))}
        </div>
      </section>

      <form onSubmit={onCreateCategory} className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[var(--shadow)]">
        <p className="text-sm font-black uppercase tracking-[0.2em] text-[var(--primary)]">Category file</p>
        <h2 className="mt-2 text-2xl font-black text-[var(--text)]">Create task categories</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-4">
          <input className="rounded-2xl border border-[var(--border)] bg-[var(--surface-muted)] px-4 py-3 text-[var(--text)] sm:col-span-2" placeholder="Name" value={categoryForm.name} onChange={(event) => onCategoryForm({ ...categoryForm, name: event.target.value })} />
          <input className="rounded-2xl border border-[var(--border)] bg-[var(--surface-muted)] px-4 py-3 text-[var(--text)]" placeholder="Icon" value={categoryForm.icon} onChange={(event) => onCategoryForm({ ...categoryForm, icon: event.target.value })} />
          <input className="h-12 rounded-2xl border border-[var(--border)] bg-[var(--surface-muted)] px-2" type="color" value={categoryForm.color_hex} onChange={(event) => onCategoryForm({ ...categoryForm, color_hex: event.target.value })} />
        </div>
        <button className="mt-4 inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-5 py-3 font-black text-[var(--text)]"><Plus size={18} /> Create category</button>
      </form>

      <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((category) => (
          <article key={category.id} className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-[var(--shadow)]">
            <span className="text-2xl">{category.icon}</span>
            <p className="mt-3 font-black text-[var(--text)]">{category.name}</p>
            <p className="text-sm text-[var(--muted)]">{category.keyword}</p>
          </article>
        ))}
      </section>
    </div>
  );
}
