import {
  Radar,
  BrainCircuit,
  LineChart,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";

import { SectionTitle } from "./ui";

const ANALYTICS_FEATURES = [
  {
    icon: Radar,
    title: "Performance Intelligence",
    description:
      "Track execution depth, identify hidden bottlenecks, and understand where your momentum accelerates or collapses during active workflows.",
    accent: "from-cyan-500/20 to-sky-500/5",
  },
  {
    icon: BrainCircuit,
    title: "Predictive Workflow Engine",
    description:
      "Forecast milestone completion using live productivity velocity instead of optimistic human guessing. Humanity’s favorite KPI.",
    accent: "from-violet-500/20 to-fuchsia-500/5",
  },
  {
    icon: LineChart,
    title: "Behavior Trend Mapping",
    description:
      "Visualize your strongest focus windows and build schedules around actual output patterns rather than random motivation spikes.",
    accent: "from-emerald-500/20 to-green-500/5",
  },
  {
    icon: Sparkles,
    title: "Adaptive AI Recommendations",
    description:
      "Receive intelligent optimization suggestions powered by task history, execution consistency, and workload distribution behavior.",
    accent: "from-orange-500/20 to-amber-500/5",
  },
];

export default function Analytics() {
  return (
    <section
      id="analytics"
      className="relative overflow-hidden py-32 px-6 lg:px-10"
    >
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(80,80,255,0.12),transparent_45%)]" />
      <div className="absolute top-0 left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-3xl" />

      <div className="relative max-w-[1350px] mx-auto">
        <SectionTitle
          title="Operational Analytics Engine"
          subtitle="FlowState transforms your workflow behavior into measurable intelligence. Track execution quality, productivity patterns, and delivery efficiency through clean real-time analytics instead of recycled productivity nonsense from internet gurus."
        />

        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-7">
          {ANALYTICS_FEATURES.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl transition-all duration-500 hover:-translate-y-3 hover:border-cyan-400/30 hover:shadow-[0_20px_80px_rgba(34,211,238,0.12)]"
              >
                {/* Glow Hover */}
                <div
                  className={`absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-gradient-to-br ${feature.accent}`}
                />

                {/* Card Content */}
                <div className="relative p-7 flex flex-col h-full">
                  {/* Top */}
                  <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center justify-center w-14 h-14 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md">
                      <Icon className="w-7 h-7 text-cyan-300" />
                    </div>

                    <div className="opacity-0 translate-x-4 transition-all duration-500 group-hover:opacity-100 group-hover:translate-x-0">
                      <ArrowUpRight className="w-5 h-5 text-white/60" />
                    </div>
                  </div>

                  {/* Text */}
                  <div className="space-y-4">
                    <h3 className="text-xl font-semibold tracking-tight text-white">
                      {feature.title}
                    </h3>

                    <p className="text-sm leading-7 text-white/65">
                      {feature.description}
                    </p>
                  </div>

                  {/* Bottom Line */}
                  <div className="mt-8 flex items-center gap-2">
                    <div className="h-[3px] w-10 rounded-full bg-cyan-400 transition-all duration-500 group-hover:w-16" />
                    <div className="h-[3px] w-3 rounded-full bg-white/20" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}