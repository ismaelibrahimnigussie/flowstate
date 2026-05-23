import { ArrowLeft, Compass, Sparkles } from "lucide-react";
import { getGoogleAuthUrl } from "../../lib/api";

export default function AuthScreen({
  authMode,
  authForm,
  error,
  onAuthMode,
  onAuthForm,
  onSubmit,
  onDemo,
}) {
  const isRegister = authMode === "register";
  const fieldStyle = {
    backgroundColor: "var(--card-bg)",
    borderColor: "var(--border)",
    color: "var(--text-main)",
  };

  return (
    <div
      className="relative min-h-screen overflow-hidden px-5 py-8 font-body lg:px-8"
      style={{
        backgroundColor: "var(--bg)",
        color: "var(--text-main)",
      }}
    >
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute -top-40 -left-40 h-[600px] w-[600px] rounded-full" style={{ background: "var(--glow-top)" }} />
        <div className="absolute -bottom-40 -right-40 h-[600px] w-[600px] rounded-full" style={{ background: "var(--glow-bottom)" }} />
      </div>

      <div className="relative z-10 mx-auto grid min-h-[calc(100vh-4rem)] max-w-[1180px] items-center gap-10 lg:grid-cols-[1.03fr_0.97fr]">
        <div>
          <a href="/" className="inline-flex items-center gap-2 font-bold transition hover:text-cyan-400" style={{ color: "var(--text-muted)" }}>
            <ArrowLeft size={18} />
            Back to FlowState
          </a>

          <div className="mt-10">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-cyan-400">
              <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_8px_theme(colors.cyan.400)]" />
              Start clean
            </span>

            <h1 className="mt-7 font-display text-[3.5rem] font-bold leading-[0.98] tracking-[-2px] sm:text-[4.7rem]">
              Build momentum in
              <span className="block bg-gradient-to-br from-cyan-400 to-violet-500 bg-clip-text text-transparent">
                one focused place.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-[1.05rem] leading-8" style={{ color: "var(--text-muted)" }}>
              Create your account, connect your goals, and let FlowState keep the next useful step close.
            </p>
          </div>
        </div>

        <form
          onSubmit={onSubmit}
          className="rounded-[2rem] border p-6 shadow-[0_30px_70px_rgba(0,0,0,0.2)] backdrop-blur-[30px] sm:p-8"
          style={{
            background: "var(--ui-card-bg)",
            borderColor: "var(--border)",
          }}
        >
          <div className="mb-7 flex rounded-2xl border p-1.5" style={fieldStyle}>
            {["login", "register"].map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => onAuthMode(mode)}
                className="flex-1 rounded-xl px-4 py-2.5 text-sm font-bold transition hover:bg-white/10"
                style={{
                  backgroundColor: authMode === mode ? "var(--nav-item-bg-active)" : "transparent",
                  color: authMode === mode ? "var(--text-main)" : "var(--text-muted)",
                }}
              >
                {mode === "login" ? "Login" : "Sign up"}
              </button>
            ))}
          </div>

          <div className="mb-5">
            <h2 className="font-display text-3xl font-bold">
              {isRegister ? "Create your account" : "Welcome back"}
            </h2>
            <p className="mt-2 text-sm leading-6" style={{ color: "var(--text-muted)" }}>
              {isRegister ? "Start free with email or continue with Google." : "Return to your dashboard with email or Google."}
            </p>
          </div>

          {isRegister && (
            <input
              className="mb-3 w-full rounded-2xl border px-4 py-3 outline-none transition placeholder:text-slate-500 focus:border-cyan-400/50"
              style={fieldStyle}
              placeholder="Name"
              value={authForm.name}
              onChange={(event) => onAuthForm({ ...authForm, name: event.target.value })}
            />
          )}
          <input
            className="mb-3 w-full rounded-2xl border px-4 py-3 outline-none transition placeholder:text-slate-500 focus:border-cyan-400/50"
            style={fieldStyle}
            placeholder="Email"
            value={authForm.email}
            onChange={(event) => onAuthForm({ ...authForm, email: event.target.value })}
          />
          <input
            className="mb-4 w-full rounded-2xl border px-4 py-3 outline-none transition placeholder:text-slate-500 focus:border-cyan-400/50"
            style={fieldStyle}
            type="password"
            placeholder="Password"
            value={authForm.password}
            onChange={(event) => onAuthForm({ ...authForm, password: event.target.value })}
          />

          {error && (
            <div className="mb-4 rounded-2xl border border-amber-400/30 bg-amber-400/10 p-4 text-sm font-bold text-amber-300">
              {error}
            </div>
          )}

          <button className="w-full rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-500 px-5 py-3.5 font-bold text-[#03050d] shadow-[0_15px_35px_rgba(34,211,238,0.2)] transition hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(34,211,238,0.35)]">
            {isRegister ? "Create account" : "Login to dashboard"}
          </button>

          <div className="my-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-slate-500">
            <span className="h-px flex-1 bg-white/10" />
            Or
            <span className="h-px flex-1 bg-white/10" />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <a
              href={getGoogleAuthUrl()}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-5 py-3 font-bold text-slate-950 transition hover:-translate-y-1"
            >
              <Sparkles size={18} />
              Continue with Google
            </a>
            <button
              type="button"
              onClick={onDemo}
              className="inline-flex items-center justify-center gap-2 rounded-2xl border px-5 py-3 font-bold transition hover:-translate-y-1 hover:bg-white/10"
              style={fieldStyle}
            >
              <Compass size={18} />
              Try demo
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
