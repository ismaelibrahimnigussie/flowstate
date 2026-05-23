
/* ── Badge ─────────────────────────────────── */
export function Badge({ children }) {
  return (
    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 text-cyan-400 text-xs font-semibold tracking-widest uppercase mb-8">
      <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_theme(colors.cyan.400)] animate-pulse" />
      {children}
    </span>
  );
}
 
/* ── Button ────────────────────────────────── */
export function PrimaryBtn({ children, className = "", ...props }) {
  return (
    <button
      {...props}
      className={`relative px-7 py-3.5 rounded-2xl font-bold text-[0.95rem] text-[#03050d]
        bg-gradient-to-br from-cyan-400 to-blue-500
        shadow-[0_15px_35px_rgba(34,211,238,0.2)]
        transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(34,211,238,0.35)]
        active:translate-y-0 ${className}`}
    >
      {children}
    </button>
  );
}
 
export function SecondaryBtn({ children, className = "", ...props }) {
  return (
    <button
      {...props}
      className={`px-7 py-3.5 rounded-2xl font-bold text-[0.95rem] text-slate-100
        bg-white/5 border border-white/10
        transition-all duration-300 hover:-translate-y-1 hover:bg-white/10 hover:border-white/20
        active:translate-y-0 ${className}`}
    >
      {children}
    </button>
  );
}
 
/* ── ProgressBar ───────────────────────────── */
export function ProgressBar({ value = 75, className = "" }) {
  return (
    <div className={`w-full h-2.5 rounded-full bg-slate-900 overflow-hidden ${className}`}>
      <div
        className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 transition-all duration-700"
        style={{ width: `${value}%` }}
      />
    </div>
  );
}
 
/* ── StatCard ──────────────────────────────── */
export function StatCard({ value, label, valueColor = "text-cyan-400", children }) {
  return (
    <div className="p-6 rounded-3xl border border-white/5 bg-white/[0.02] backdrop-blur-xl
      hover:border-white/10 transition-colors duration-300">
      {children ?? (
        <>
          <p className={`font-display text-[2.4rem] font-bold leading-none mb-1 ${valueColor}`}>{value}</p>
          <p className="text-sm text-slate-500">{label}</p>
        </>
      )}
    </div>
  );
}
 
/* ── GlassCard ─────────────────────────────── */
export function GlassCard({ children, className = "" }) {
  return (
    <div className={`rounded-3xl border border-white/5 bg-white/[0.02] backdrop-blur-2xl ${className}`}>
      {children}
    </div>
  );
}
 
/* ── UICard ────────────────────────────────── */
export function UICard({ children, className = "" }) {
  return (
    <div className={`relative p-10 rounded-[2rem] border border-white/5
      bg-gradient-to-b from-white/[0.04] to-white/[0.01]
      backdrop-blur-[30px] shadow-[0_30px_70px_rgba(0,0,0,0.2)]
      transition-colors duration-300 ${className}`}>
      {children}
    </div>
  );
}
 
/* ── SectionTitle ──────────────────────────── */
export function SectionTitle({ title, subtitle }) {
  return (
    <div className="text-center mb-20">
      <h2 className="font-display text-[3.5rem] font-bold tracking-tight leading-none mb-5">{title}</h2>
      {subtitle && <p className="text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed">{subtitle}</p>}
    </div>
  );
}
 
/* ── FeatureCard ───────────────────────────── */
export function FeatureCard({ icon, title, description }) {
  return (
    <div className="group p-11 rounded-3xl border border-white/5 bg-white/[0.02] backdrop-blur-xl
      cursor-default transition-all duration-[400ms] hover:-translate-y-2 hover:border-white/10 hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)]">
      <div className="w-14 h-14 flex items-center justify-content-center rounded-[18px] bg-white/5 border border-white/5 mb-8 text-2xl text-cyan-400 flex items-center justify-center">
        {icon}
      </div>
      <h3 className="font-display text-[1.4rem] font-bold mb-4">{title}</h3>
      <p className="text-slate-400 leading-relaxed text-[0.95rem]">{description}</p>
    </div>
  );
}
 
/* ── TimelineStep ──────────────────────────── */
export function TimelineStep({ number, title, description }) {
  return (
    <div className="flex gap-6 mb-10">
      <div className="min-w-[54px] h-[54px] rounded-2xl flex items-center justify-center
        bg-white/5 border border-white/10 text-cyan-400 font-display font-bold text-lg shrink-0">
        {number}
      </div>
      <div>
        <h3 className="font-display text-[1.35rem] font-bold mb-2">{title}</h3>
        <p className="text-slate-400 leading-relaxed">{description}</p>
      </div>
    </div>
  );
}
 
/* ── FloatingChip ──────────────────────────── */
export function FloatingChip({ children, className = "" }) {
  return (
    <div className={`absolute px-4 py-3 rounded-2xl bg-white/5 border border-white/10
      text-sm font-semibold backdrop-blur-xl z-10 animate-float ${className}`}>
      {children}
    </div>
  );
}
 

