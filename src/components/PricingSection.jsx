import { Compass, Flame, Rocket, Sparkles, Trophy, Zap } from "lucide-react";

export default function PricingSection() {
  return (
    <section id="pricing" className="px-5 py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">

        <div className="mb-10 grid gap-6 lg:grid-cols-2 lg:items-end">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.24em]" style={{ color: 'var(--primary)' }}>Journey modes</p>
            <h2 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl" style={{ color: 'var(--text-main)' }}>
              Pick the energy your goal needs today.
            </h2>
          </div>
          <p className="text-lg leading-8" style={{ color: 'var(--text-muted)' }}>
            GoGoal adapts to where you are — starting, staying consistent, or finishing strong.
          </p>
        </div>

        {/* Bento grid */}
        <div className="grid gap-3 grid-cols-2 lg:grid-cols-3">

          {/* Featured tall — cyan, spans 2 rows */}
          <article className="col-span-2 lg:col-span-1 lg:row-span-2 flex flex-col justify-between rounded-[1.75rem] border-2 border-cyan-400 bg-gradient-to-br from-cyan-500 to-cyan-600 p-6 transition hover:-translate-y-1">
            <div>
              <div className="mb-5 inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-black text-white">
                <Flame size={12} /> Step 2 · Featured
              </div>
              <div className="mb-5 grid h-13 w-13 place-items-center rounded-full bg-white/20 text-white">
                <Flame size={24} />
              </div>
              <p className="text-2xl font-black text-white">Build The Streak</p>
              <p className="mt-1 text-sm font-bold text-white/75">Turn action into momentum.</p>
              <p className="mt-3 text-sm leading-7 text-white/65">
                Complete focus runs, collect wins, and watch your journey path light up as consistency grows.
              </p>
              <p className="mt-4 text-[6rem] font-black leading-none text-white/10 select-none">7</p>
            </div>
            <div className="inline-flex items-center gap-2 rounded-2xl bg-white/15 px-4 py-3 text-sm font-black text-white">
              <Sparkles size={15} /> 7 day rhythm
            </div>
          </article>

          {/* Cyan */}
          <article className="rounded-[1.75rem] border-[1.5px] border-cyan-400 bg-cyan-50 p-6 transition hover:-translate-y-1 hover:border-cyan-300 dark:bg-cyan-900/20 dark:border-cyan-500">
            <div className="mb-5 inline-flex items-center gap-1.5 rounded-full bg-cyan-100 dark:bg-cyan-900/40 px-3 py-1 text-xs font-black text-cyan-700 dark:text-cyan-300">
              <Compass size={12} /> Step 1
            </div>
            <div className="mb-5 grid h-12 w-12 place-items-center rounded-full bg-cyan-500 text-white">
              <Compass size={22} />
            </div>
            <p className="text-xl font-black text-cyan-700 dark:text-cyan-300">Find Your Go</p>
            <p className="mt-1 text-xs font-bold text-cyan-600 dark:text-cyan-300">Start the day with direction.</p>
            <p className="mt-3 text-sm leading-7" style={{ color: 'var(--text-muted)' }}>Choose one meaningful goal and make the first move feel simple.</p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-2xl bg-cyan-100 dark:bg-cyan-900/40 px-4 py-2.5 text-sm font-black text-cyan-700 dark:text-cyan-300">
              <Sparkles size={14} /> 1 clear step
            </div>
          </article>

          {/* Purple */}
          <article className="rounded-[1.75rem] border-[1.5px] border-purple-400 bg-purple-50 p-6 transition hover:-translate-y-1 hover:border-purple-300 dark:bg-purple-900/20 dark:border-purple-500">
            <div className="mb-5 inline-flex items-center gap-1.5 rounded-full bg-purple-100 dark:bg-purple-900/40 px-3 py-1 text-xs font-black text-purple-700 dark:text-purple-300">
              <Trophy size={12} /> Step 3
            </div>
            <div className="mb-5 grid h-12 w-12 place-items-center rounded-full bg-purple-500 text-white">
              <Trophy size={22} />
            </div>
            <p className="text-xl font-black text-purple-700 dark:text-purple-300">Reach The Goal</p>
            <p className="mt-1 text-xs font-bold text-purple-600 dark:text-purple-300">Celebrate with purpose.</p>
            <p className="mt-3 text-sm leading-7" style={{ color: 'var(--text-muted)' }}>Honor the small wins and carry your energy into the next goal.</p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-2xl bg-purple-100 dark:bg-purple-900/40 px-4 py-2.5 text-sm font-black text-purple-700 dark:text-purple-300">
              <Sparkles size={14} /> Goal unlocked
            </div>
          </article>

          {/* Wide blue strip — spans 2 cols */}
          <article className="col-span-2 flex flex-col gap-4 rounded-[1.75rem] border-[1.5px] border-blue-400 bg-blue-50 p-6 transition hover:-translate-y-1 hover:border-blue-300 dark:bg-blue-900/20 dark:border-blue-500 sm:flex-row sm:items-center">
            <div className="grid h-14 w-14 flex-shrink-0 place-items-center rounded-full bg-blue-500 text-white">
              <Rocket size={24} />
            </div>
            <div className="flex-1">
              <div className="mb-1 inline-flex items-center gap-1.5 rounded-full bg-blue-100 dark:bg-blue-900/40 px-3 py-1 text-xs font-black text-blue-700 dark:text-blue-300">
                <Zap size={11} /> Bonus mode
              </div>
              <p className="text-xl font-black text-blue-700 dark:text-blue-300">Spark & Go</p>
              <p className="text-sm leading-7" style={{ color: 'var(--text-muted)' }}>Drop a thought, turn it into an action, move forward instantly.</p>
            </div>
            <div className="inline-flex items-center gap-2 rounded-2xl bg-blue-100 dark:bg-blue-900/40 px-4 py-2.5 text-sm font-black text-blue-700 dark:text-blue-300">
              <Sparkles size={14} /> Instant capture
            </div>
          </article>

        </div>

        <div className="mt-3 rounded-3xl border border-black/5 p-5 text-center" style={{ backgroundColor: 'var(--card-bg)' }}>
          <p className="font-bold" style={{ color: 'var(--text-muted)' }}>
            No pressure to be perfect. Just choose a mode, take the next step, and let GoGoal keep score with{" "}
            <span style={{ color: 'var(--primary)' }}>kindness</span>.
          </p>
        </div>

      </div>
    </section>
  );
}