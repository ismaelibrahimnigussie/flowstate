import { useState } from "react";
import { Check } from "lucide-react";

const tones = {
  cyan: {
    bar: "from-cyan-400 to-cyan-500",
    text: "text-cyan-400",
  },
  purple: {
    bar: "from-purple-400 to-purple-500",
    text: "text-purple-400",
  },
  blue: {
    bar: "from-blue-400 to-blue-500",
    text: "text-blue-400",
  },
};

export default function TaskCard({ title, progress, tone = "cyan", reward = "+10 spark" }) {
  const [done, setDone] = useState(false);
  const color = tones[tone] || tones.cyan;

  return (
    <button
      type="button"
      onClick={() => setDone((value) => !value)}
      className={`group w-full rounded-2xl border border-[var(--border)] bg-[var(--card-bg)] p-4 text-left transition hover:-translate-y-0.5 hover:border-[var(--primary)] ${done ? "ring-2 ring-[var(--primary)]/25" : ""}`}
    >
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className={`grid h-6 w-6 place-items-center rounded-full border ${done ? "border-[var(--primary)] bg-[var(--primary)] text-[var(--bg)]" : "border-[var(--border)] text-transparent"}`}>
            <Check size={14} />
          </span>
          <h3 className={`text-sm font-bold text-[var(--text-main)] ${done ? "line-through opacity-60" : ""}`}>{title}</h3>
        </div>
        <span className={`text-sm font-black ${done ? "text-[var(--primary)]" : color.text}`}>{done ? "Won" : progress}</span>
      </div>

      <div className="mt-3 h-2 overflow-hidden rounded-full" style={{ backgroundColor: 'var(--progress-bg)' }}>
        <div
          className={`h-full rounded-full bg-gradient-to-r ${color.bar} shadow-lg transition-all`}
          style={{ width: done ? "100%" : progress }}
        />
      </div>
      <div className={`mt-3 text-xs font-black transition ${done ? "text-[var(--primary)]" : "text-[var(--text-muted)] group-hover:text-[var(--primary)]"}`}>
        {done ? `Collected ${reward}` : "Tap when this step is complete"}
      </div>
    </button>
  );
}
