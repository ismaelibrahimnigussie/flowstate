import { Check, CircleDot, TrendingUp } from "lucide-react";

const tasks = [
  { label: "Pick today goal",     state: "Won",       stateStyle: "bg-cyan-50 text-cyan-600 dark:bg-cyan-900/30 dark:text-cyan-300", icon: "check" },
  { label: "Create focus run",    state: "In motion", stateStyle: "bg-purple-50 text-purple-600 dark:bg-purple-900/30 dark:text-purple-300", icon: "dot" },
  { label: "Celebrate tiny win",  state: "Next",      stateStyle: "bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-300", icon: "dot" },
];

const stats = [
  { value: "2x", label: "more eager starts", bg: "bg-cyan-50 dark:bg-cyan-900/30 border-cyan-400 dark:border-cyan-500", val: "text-cyan-600 dark:text-cyan-300" },
  { value: "7",  label: "day win streak",    bg: "bg-purple-50 dark:bg-purple-900/30 border-purple-400 dark:border-purple-500", val: "text-purple-600 dark:text-purple-300" },
  { value: "0",  label: "lonely goals",      bg: "bg-blue-50 dark:bg-blue-900/30 border-blue-400 dark:border-blue-500", val: "text-blue-600 dark:text-blue-300" },
];

export default function ProductivitySection() {
  return (
    <section id="productivity" className="px-5 py-20 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">

        {/* Left Panel */}
        <div className="rounded-[2rem] border border-black/5 p-6 shadow-sm" style={{ backgroundColor: 'var(--card-bg)' }}>
          <div className="rounded-3xl bg-cyan-100 dark:bg-cyan-900/20 p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-bold text-[var(--text-muted)]">Journey energy</p>
                <p className="mt-1 text-5xl font-black text-[var(--text-main)]">94</p>
              </div>
              <div className="grid h-16 w-16 place-items-center rounded-3xl bg-cyan-500 text-white">
                <TrendingUp size={30} />
              </div>
            </div>
            <div className="mt-6 space-y-2">
              {tasks.map(({ label, state, stateStyle, icon }) => (
                <div key={label} className="flex items-center justify-between rounded-2xl p-4" style={{ backgroundColor: 'var(--card-bg)' }}>
                  <div className="flex items-center gap-3 font-bold text-[var(--text-main)]">
                    {icon === "check"
                      ? <Check className="text-cyan-500" size={18} />
                      : <CircleDot className={state === "In motion" ? "text-purple-500" : "text-blue-500"} size={18} />
                    }
                    {label}
                  </div>
                  <span className={`rounded-full px-3 py-1 text-xs font-bold ${stateStyle}`}>{state}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Content */}
        <div>
          <p className="text-sm font-black uppercase tracking-[0.24em]" style={{ color: 'var(--primary)' }}>Partner energy</p>
          <h2 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl" style={{ color: 'var(--text-main)' }}>
            It is easier to keep going when the app feels on your side.
          </h2>
          <p className="mt-5 text-lg leading-8" style={{ color: 'var(--text-muted)' }}>
            GoGoal gives your day a companion rhythm: a clear next step, a visible win, and a reason to come back tomorrow.
          </p>
          <div className="mt-8 grid grid-cols-3 gap-3">
            {stats.map(({ value, label, bg, val }) => (
              <div key={label} className={`rounded-3xl border p-5 ${bg}`}>
                <p className={`text-3xl font-black ${val}`}>{value}</p>
                <p className="mt-1 text-sm text-[var(--text-muted)]">{label}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 rounded-3xl border border-blue-400 dark:border-blue-500 bg-blue-50 dark:bg-blue-900/20 p-5">
            <p className="text-sm font-black text-blue-600 dark:text-blue-300">GoGoal says</p>
            <p className="mt-2 text-lg font-bold leading-8 text-[var(--text-main)]">
              "You do not need to finish the mountain today. Just light up the next step."
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}