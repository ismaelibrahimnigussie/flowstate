import { ListChecks, MousePointer2, Rocket, Telescope } from "lucide-react";

const steps = [
  {
    icon: Telescope,
    title: "Name the Goal",
    text: "Pick the thing that matters and let GoGoal turn it into a clear destination.",
    bg: "bg-cyan-500/10 dark:bg-cyan-900/20",
    border: "border-cyan-400 dark:border-cyan-500 hover:border-cyan-300",
    iconBg: "bg-cyan-500",
    num: "text-cyan-400 dark:text-cyan-300",
    title_color: "text-cyan-400 dark:text-cyan-300",
    glow: "hover:shadow-[0_12px_32px_rgba(34,211,238,0.15)]",
  },
  {
    icon: ListChecks,
    title: "Find the Go",
    text: "Break the journey into one step you can start without needing a perfect mood.",
    bg: "bg-purple-500/10 dark:bg-purple-900/20",
    border: "border-purple-400 dark:border-purple-500 hover:border-purple-300",
    iconBg: "bg-purple-500",
    num: "text-purple-400 dark:text-purple-300",
    title_color: "text-purple-400 dark:text-purple-300",
    glow: "hover:shadow-[0_12px_32px_rgba(139,92,246,0.15)]",
  },
  {
    icon: MousePointer2,
    title: "Collect the Win",
    text: "Tap complete, watch the step light up, and feel the day move forward.",
    bg: "bg-cyan-500/10 dark:bg-cyan-900/20",
    border: "border-cyan-400 dark:border-cyan-500 hover:border-cyan-300",
    iconBg: "bg-cyan-500",
    num: "text-cyan-400 dark:text-cyan-300",
    title_color: "text-cyan-400 dark:text-cyan-300",
    glow: "hover:shadow-[0_12px_32px_rgba(34,211,238,0.15)]",
  },
  {
    icon: Rocket,
    title: "Level the Journey",
    text: "Reflect, adjust, and keep walking with a partner that remembers your progress.",
    bg: "bg-blue-500/10 dark:bg-blue-900/20",
    border: "border-blue-400 dark:border-blue-500 hover:border-blue-300",
    iconBg: "bg-blue-500",
    num: "text-blue-400 dark:text-blue-300",
    title_color: "text-blue-400 dark:text-blue-300",
    glow: "hover:shadow-[0_12px_32px_rgba(59,130,246,0.15)]",
  },
];

export default function HowItWorksSection() {
  return (
    <section id="how" className="relative px-5 py-20 lg:px-8">
      <div className="absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />
      <div className="relative mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.24em]" style={{ color: 'var(--primary)' }}>
              The GoGoal journey
            </p>
            <h2 className="mt-3 max-w-2xl text-4xl font-black tracking-tight sm:text-5xl" style={{ color: 'var(--text-main)' }}>
              Every goal gets a path. Every path starts with Go.
            </h2>
          </div>
          <p className="max-w-md text-lg leading-8" style={{ color: 'var(--text-muted)' }}>
            The experience is built to make progress feel friendly, visible, and a little exciting.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-4">
          {steps.map(({ icon: Icon, title, text, bg, border, iconBg, num, title_color, glow }, index) => (
            <article
              key={title}
              className={`rounded-3xl border p-6 transition hover:-translate-y-1 ${bg} ${border} ${glow}`}
            >
              <div className="flex items-center justify-between">
                <div className={`grid h-12 w-12 place-items-center rounded-2xl text-white ${iconBg}`}>
                  <Icon size={22} />
                </div>
                <span className={`text-5xl font-black ${num}`}>0{index + 1}</span>
              </div>
              <h3 className={`mt-8 text-xl font-black ${title_color}`}>{title}</h3>
              <p className="mt-3 leading-7" style={{ color: 'var(--text-muted)' }}>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}