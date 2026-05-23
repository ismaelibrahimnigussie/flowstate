import { UICard, TimelineStep } from "./ui";

const CHECKS = [
  {
    number: "✓",
    title: "High-Signal Workspace",
    description: "Minimal layouts with zero fluff mean less cognitive processing and faster focus entry.",
  },
  {
    number: "✓",
    title: "Autonomous Session Tracking",
    description: "Your depth metrics document themselves behind the scenes. Review your true metrics anytime.",
  },
];

export default function FocusZone() {
  return (
    <section className="py-36 px-10" id="focus">
      <div className="max-w-[1300px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">

        {/* Left card */}
        <UICard>
          <div className="flex justify-between items-center mb-8 flex-wrap gap-4">
            <div>
              <h2 className="font-display text-[1.75rem] font-bold mb-1">Deep Focus Zone</h2>
              <p className="text-slate-500 text-sm">Zero notification perimeter</p>
            </div>
            <span className="px-4 py-1.5 rounded-xl bg-red-500/5 text-red-400 border border-red-500/15 text-sm font-bold">
              Locked Down
            </span>
          </div>

          <div className="text-center py-8 px-5">
            <div className="w-40 h-40 rounded-full border-4 border-cyan-400/20 mx-auto
              flex items-center justify-center font-display text-[2.8rem] font-black text-cyan-400
              shadow-[0_0_50px_rgba(34,211,238,0.08)]">
              45m
            </div>

            <h3 className="font-display text-[1.5rem] font-bold mt-7 mb-3">Refactor Core API Pipeline</h3>
            <p className="text-slate-500 max-w-md mx-auto leading-relaxed text-[0.95rem]">
              Everything else disappears. The system holds the perimeter so you can build unbothered.
            </p>
          </div>
        </UICard>

        {/* Right copy */}
        <div>
          <h2 className="font-display text-[3.5rem] font-bold leading-[1.1] tracking-tight mb-8">
            Engineered For<br />
            <span className="bg-gradient-to-br from-cyan-400 to-violet-500 bg-clip-text text-transparent">
              Elite Mindsets
            </span>
          </h2>

          <p className="text-slate-400 text-[1.1rem] leading-[1.8] mb-10">
            The regular web is looking for ways to capture your gaze. We want to give you your
            attention span back. This environment is custom-tailored for raw execution.
          </p>

          {CHECKS.map((c) => <TimelineStep key={c.title} {...c} />)}
        </div>

      </div>
    </section>
  );
}