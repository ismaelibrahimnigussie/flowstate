import { PrimaryBtn } from "./ui";

export default function CTA({ onSignup }) {
  return (
    <section className="pb-36 px-10">
      <div className="max-w-[1300px] mx-auto relative overflow-hidden
        px-10 py-24 rounded-[2.5rem] text-center
        border border-white/5
        bg-gradient-to-br from-cyan-400/[0.03] to-violet-500/[0.03]">

        {/* Center glow */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="w-96 h-96 rounded-full bg-cyan-400/5 blur-[80px]" />
        </div>

        <div className="relative z-10">
          <h2 className="font-display text-[4rem] xl:text-[4.5rem] font-bold leading-[1.05] tracking-tight mb-6">
            Protect Your Output.<br />
            <span className="bg-gradient-to-br from-cyan-400 to-violet-500 bg-clip-text text-transparent">
              Reclaim The Flow.
            </span>
          </h2>

          <p className="max-w-xl mx-auto text-slate-400 leading-[1.7] text-[1.1rem] mb-10">
            Join professionals, developers, and creatives utilizing smart structural automation
            to eliminate cognitive friction and cross the finish line daily.
          </p>

          <PrimaryBtn onClick={onSignup}>Initialize FlowState Free</PrimaryBtn>
        </div>
      </div>
    </section>
  );
}
