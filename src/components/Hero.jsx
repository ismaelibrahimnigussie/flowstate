import { Badge, PrimaryBtn, SecondaryBtn, StatCard, UICard, GlassCard, ProgressBar, FloatingChip } from "./ui";

function HeroStats() {
  return (
    <div className="grid grid-cols-3 gap-5">
      <StatCard value="1" label="Absolute Focus Goal" valueColor="text-cyan-400" />
      <StatCard value="Predictive" label="Velocity Timelines" valueColor="text-violet-400" />
      <StatCard value="Zero" label="Unnecessary Friction" valueColor="text-emerald-400" />
    </div>
  );
}

function HeroUICard() {
  return (
    <div className="relative">
      <FloatingChip className="text-cyan-400 -top-5 -left-10">
        Rollover Active → Defending Schedule
      </FloatingChip>

      <UICard>
        {/* Header */}
        <div className="flex justify-between items-center mb-9">
          <div>
            <h2 className="font-display text-[1.75rem] font-bold mb-1">Active Horizon</h2>
            <p className="text-slate-500 text-sm">One path. Zero side-tracks.</p>
          </div>
          <div className="w-[70px] h-[70px] rounded-full border-4 border-cyan-400
            flex items-center justify-center font-display font-black text-cyan-400
            bg-cyan-400/5">
            74%
          </div>
        </div>

        {/* Active Task */}
        <GlassCard className="p-6 mb-6">
          <div className="flex justify-between items-start gap-5 flex-wrap mb-3">
            <div>
              <h3 className="font-display text-[1.25rem] font-bold mb-1">Refactor Distributed System Architecture</h3>
              <p className="text-cyan-400 text-[0.85rem] font-semibold">Deep Focus Track</p>
            </div>
            <span className="px-3 py-1.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-bold shrink-0">
              Engaged
            </span>
          </div>
          <ProgressBar value={74} className="my-4" />
          <div className="flex justify-between text-slate-500 text-sm">
            <span>Project Target: 3 Days</span>
            <span>4h Left in Cycle</span>
          </div>
        </GlassCard>

        {/* Rollover row */}
        <div className="flex gap-4 items-center mb-6 flex-wrap">
          <GlassCard className="p-4 flex-1 min-w-[170px] bg-red-500/[0.02]">
            <p className="text-slate-500 text-xs font-bold mb-1.5">Past Window</p>
            <h4 className="font-semibold text-[0.95rem] mb-1">Optimize Database Clusters</h4>
            <span className="text-red-400 text-xs font-bold">Incomplete Run</span>
          </GlassCard>

          <span className="text-2xl text-cyan-400">→</span>

          <GlassCard className="p-4 flex-1 min-w-[170px] border-cyan-400/20 bg-cyan-400/[0.02]">
            <p className="text-slate-500 text-xs font-bold mb-1.5">Next Window</p>
            <h4 className="font-semibold text-[0.95rem] mb-1">Optimize Database Clusters</h4>
            <span className="text-cyan-400 text-xs font-bold">Auto-Rolled Safely</span>
          </GlassCard>
        </div>

        {/* Mini stats row */}
        <div className="grid grid-cols-3 gap-4">
          <div className="p-4 rounded-2xl border border-white/5 bg-white/[0.02] text-center">
            <p className="font-display text-[1.75rem] font-bold text-violet-400 leading-none mb-1">18</p>
            <p className="text-xs text-slate-500">Conquered</p>
          </div>
          <div className="p-4 rounded-2xl border border-white/5 bg-white/[0.02] text-center">
            <p className="font-display text-[1.75rem] font-bold text-slate-500 leading-none mb-1">4</p>
            <p className="text-xs text-slate-500">Snoozed</p>
          </div>
          <div className="p-4 rounded-2xl border border-white/5 bg-white/[0.02] text-center">
            <p className="font-display text-[1.75rem] font-bold text-emerald-400 leading-none mb-1">92%</p>
            <p className="text-xs text-slate-500">Flow Rating</p>
          </div>
        </div>
      </UICard>

      <FloatingChip className="text-violet-400 -bottom-5 -right-8 animation-delay-2000">
        Recalibrating velocity metrics live...
      </FloatingChip>
    </div>
  );
}

export default function Hero({ onSignup }) {
  return (
    <section className="min-h-screen flex items-center pt-[160px] pb-24 px-10" id="hero">
      <div className="max-w-[1300px] mx-auto w-full grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-16 items-center">

        {/* Left copy */}
        <div>
          <Badge>Farewell, Digital Chaos</Badge>

          <h1 className="font-display text-[5rem] xl:text-[5.5rem] font-bold leading-[0.95] tracking-[-2px] mb-8">
            Tasks That<br />
            <span className="bg-gradient-to-br from-cyan-400 to-violet-500 bg-clip-text text-transparent">
              Organize Themselves.
            </span>
          </h1>

          <p className="text-slate-400 text-[1.1rem] leading-[1.8] mb-10 max-w-[520px]">
            Stop managing productivity systems that require their own separate productivity systems.
            FlowState mirrors how your brain actually works — isolating your primary challenge,
            burying distraction, and shifting unfinished momentum forward. You create; we run the logic.
          </p>

          <div className="flex gap-5 mb-16 flex-wrap">
            <PrimaryBtn onClick={onSignup}>Enter Your FlowState</PrimaryBtn>
            <SecondaryBtn>See Live Preview</SecondaryBtn>
          </div>

          <HeroStats />
        </div>

        {/* Right card */}
        <HeroUICard />
      </div>
    </section>
  );
}
