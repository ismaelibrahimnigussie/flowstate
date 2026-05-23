import { TimelineStep, UICard, GlassCard, ProgressBar } from "./ui";

const STEPS = [
  {
    number: "1",
    title: "Deconstruct The Horizon",
    description: "Dump your biggest ambitions, software launches, or academic goals straight into the core engine.",
  },
  {
    number: "2",
    title: "Execute Daily Fractions",
    description: "The platform isolates the immediate milestone, serving up small, clear actions that matter right now.",
  },
  {
    number: "3",
    title: "Adaptive Calibration",
    description: "Missed a goal? The application updates your execution trends automatically, dynamically realigning expectations.",
  },
];

const VELOCITY = [
  { day: "Mon Velocity", value: 84 },
  { day: "Tue Velocity", value: 67 },
  { day: "Wed Velocity", value: 91 },
];

export default function Workflow() {
  return (
    <section className="py-36 px-10" id="workflow">
      <div className="max-w-[1300px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">

        {/* Left copy */}
        <div>
          <h2 className="font-display text-[3.5rem] font-bold leading-[1.1] tracking-tight mb-10">
            From Chaos To<br />
            <span className="bg-gradient-to-br from-cyan-400 to-violet-500 bg-clip-text text-transparent">
              Flawless Momentum
            </span>
          </h2>

          {STEPS.map((s) => <TimelineStep key={s.number} {...s} />)}
        </div>

        {/* Right card */}
        <UICard>
          <h3 className="font-display text-[1.75rem] font-bold mb-8">True Focus Velocity</h3>

          <div className="space-y-6 mb-10">
            {VELOCITY.map(({ day, value }) => (
              <div key={day}>
                <div className="flex justify-between mb-2 text-slate-400 text-sm">
                  <span>{day}</span>
                  <span className="text-cyan-400 font-semibold">{value}%</span>
                </div>
                <ProgressBar value={value} />
              </div>
            ))}
          </div>

          <GlassCard className="p-6 border-cyan-400/15 bg-cyan-400/[0.02]">
            <p className="text-slate-500 text-[0.75rem] uppercase font-bold tracking-widest mb-2">
              Predictive Milestone Target
            </p>
            <p className="font-display text-[2.8rem] font-bold text-cyan-400 leading-none mb-2">
              12 Days Out
            </p>
            <p className="text-slate-400 text-sm leading-relaxed">
              Calculated based on your actual, unembellished execution metrics this week.
            </p>
          </GlassCard>
        </UICard>

      </div>
    </section>
  );
}