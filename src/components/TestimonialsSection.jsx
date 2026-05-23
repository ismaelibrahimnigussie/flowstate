const quotes = [
  {
    quote: "GoGoal makes tasks feel less like pressure and more like a journey I actually want to return to.",
    name: "Maya", role: "Founder",
    bg: "bg-cyan-50 dark:bg-cyan-900/20",
    border: "border-cyan-400 dark:border-cyan-500 hover:border-cyan-300",
    mark: "text-cyan-400 dark:text-cyan-300",
    avatar: "bg-cyan-500",
    nameColor: "text-cyan-700 dark:text-cyan-300",
  },
  {
    quote: "The little wins make a difference. I tap one task and suddenly I want to do the next one.",
    name: "Jon", role: "Product designer",
    bg: "bg-purple-50 dark:bg-purple-900/20",
    border: "border-purple-400 dark:border-purple-500 hover:border-purple-300",
    mark: "text-purple-400 dark:text-purple-300",
    avatar: "bg-purple-500",
    nameColor: "text-purple-700 dark:text-purple-300",
  },
  {
    quote: "It feels like a partner, not a checklist. That makes the hard days softer.",
    name: "Ari", role: "Student",
    bg: "bg-blue-50 dark:bg-blue-900/20",
    border: "border-blue-400 dark:border-blue-500 hover:border-blue-300",
    mark: "text-blue-400 dark:text-blue-300",
    avatar: "bg-blue-500",
    nameColor: "text-blue-700 dark:text-blue-300",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="px-5 py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 max-w-3xl">
          <p className="text-sm font-black uppercase tracking-[0.24em]" style={{ color: 'var(--primary)' }}>
            Journey notes
          </p>
          <h2 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl" style={{ color: 'var(--text-main)' }}>
            People do better when progress feels personal.
          </h2>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {quotes.map(({ quote, name, role, bg, border, mark, avatar, nameColor }) => (
            <article
              key={name}
              className={`rounded-3xl border p-6 transition hover:-translate-y-1 ${bg} ${border}`}
            >
              <p className={`text-5xl font-black leading-none mb-4 ${mark}`}>"</p>
              <p className="text-lg leading-8" style={{ color: 'var(--text-main)' }}>{quote}</p>
              <div className="mt-8 flex items-center gap-3">
                <div className={`grid h-11 w-11 place-items-center rounded-full font-black text-white ${avatar}`}>
                  {name[0]}
                </div>
                <div>
                  <p className={`font-black ${nameColor}`}>{name}</p>
                  <p className="text-sm" style={{ color: 'var(--text-muted)' }}>{role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}