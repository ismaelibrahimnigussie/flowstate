import { BarChart3, Brain, CalendarCheck2, Flag, TimerReset, Zap } from "lucide-react";

export default function FeaturesSection() {
  const features = [
    {
      icon: Flag,
      title: "Quest maps",
      desc: "Turn a big dream into checkpoints, tiny steps, and a path that feels possible.",
      accent: "text-[#22d3ee] bg-cyan-500/10 dark:bg-cyan-900/20 dark:text-cyan-300",
      hover: "hover:border-cyan-500/40",
      bar: "from-cyan-400 to-blue-500",
    },
    {
      icon: TimerReset,
      title: "Focus runs",
      desc: "Start a short push, stay with one mission, and feel the progress bar move.",
      accent: "text-purple-400 bg-purple-500/10 dark:bg-purple-900/20 dark:text-purple-300",
      hover: "hover:border-purple-500/40",
      bar: "from-purple-400 to-indigo-500",
    },
    {
      icon: CalendarCheck2,
      title: "Win streaks",
      desc: "Collect daily wins that make consistency feel visible, fun, and worth returning to.",
      accent: "text-cyan-400 bg-cyan-500/10 dark:bg-cyan-900/20 dark:text-cyan-300",
      hover: "hover:border-cyan-500/40",
      bar: "from-cyan-400 to-blue-500",
    },
    {
      icon: Brain,
      title: "Partner nudges",
      desc: "GoGoal helps you choose the next kind, useful action when the day gets noisy.",
      accent: "text-purple-400 bg-purple-500/10 dark:bg-purple-900/20 dark:text-purple-300",
      hover: "hover:border-purple-500/40",
      bar: "from-purple-400 to-indigo-500",
    },
    {
      icon: BarChart3,
      title: "Journey pulse",
      desc: "See how far you have traveled, what is moving, and where your energy is strongest.",
      accent: "text-cyan-400 bg-cyan-500/10 dark:bg-cyan-900/20 dark:text-cyan-300",
      hover: "hover:border-cyan-500/40",
      bar: "from-cyan-400 to-blue-500",
    },
    {
      icon: Zap,
      title: "Spark capture",
      desc: "Catch ideas before they disappear, then turn them into a next step when you are ready.",
      accent: "text-purple-400 bg-purple-500/10 dark:bg-purple-900/20 dark:text-purple-300",
      hover: "hover:border-purple-500/40",
      bar: "from-purple-400 to-indigo-500",
    },
  ];

  return (
    <section id="features" className="px-5 py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="text-sm font-black uppercase tracking-[0.24em] text-cyan-400" style={{ color: 'var(--primary)' }}>
            GoGoal powers
          </p>
          <h2 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl" style={{ color: 'var(--text-main)' }}>
            A playful system that makes progress feel alive.
          </h2>
          <p className="mt-5 text-lg leading-8" style={{ color: 'var(--text-muted)' }}>
            GoGoal is part planner, part progress buddy, part launchpad for the person you are becoming.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, desc, accent, hover, bar }) => (
            <article
              key={title}
              className={`group rounded-3xl border transition hover:-translate-y-1 hover:rotate-1 p-6 shadow-sm ${hover}`}
              style={{ 
                borderColor: 'var(--border)',
                backgroundColor: 'var(--card-bg)'
              }}
            >
              <div className={`mb-8 grid h-12 w-12 place-items-center rounded-2xl ${accent}`}>
                <Icon size={23} />
              </div>
              <h3 className="text-xl font-black" style={{ color: 'var(--text-main)' }}>{title}</h3>
              <p className="mt-3 leading-7" style={{ color: 'var(--text-muted)' }}>{desc}</p>
              <div className="mt-6 h-1.5 overflow-hidden rounded-full" style={{ backgroundColor: 'var(--progress-bg)' }}>
                <div className={`h-full w-2/3 rounded-full bg-gradient-to-r ${bar} transition-all duration-500 group-hover:w-full`} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}