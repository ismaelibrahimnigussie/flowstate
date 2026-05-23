import { useState, useEffect } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Workflow from "./components/Workflow";
import FocusZone from "./components/FocusZone";
import Analytics from "./components/Analytics";
import CTA from "./components/CTA";
import Footer from "./components/Footer";
import { ThemeContext } from "./context/ThemeContext";
import Auth from "./pages/Auth";
import Dashboard from "./pages/Dashboard";

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem("fs-theme") || "dark");
  const [path, setPath] = useState(() => window.location.pathname);

  useEffect(() => {
    localStorage.setItem("fs-theme", theme);
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, []);

  const toggleTheme = () => setTheme(t => t === "dark" ? "light" : "dark");
  const navigate = (nextPath) => {
    window.history.pushState({}, "", nextPath);
    setPath(nextPath);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    const onPopState = () => setPath(window.location.pathname);
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  if (path === "/auth" || path === "/signup") {
    return (
      <ThemeContext.Provider value={{ theme, toggleTheme }}>
        <Auth />
      </ThemeContext.Provider>
    );
  }

  if (path === "/dashboard") {
    return <Dashboard />;
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <div style={{ 
        backgroundColor: 'var(--bg)',
        color: 'var(--text-main)',
        transition: 'background 0.4s ease, color 0.4s ease'
      }} className="relative min-h-screen overflow-x-hidden font-body">
        {/* Ambient glow elements */}
        <div className="pointer-events-none fixed inset-0 z-0">
          <div className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full" style={{ background: 'var(--glow-top)' }} />
          <div className="absolute -bottom-40 -right-40 w-[600px] h-[600px] rounded-full" style={{ background: 'var(--glow-bottom)' }} />
        </div>

        <Header onSignup={() => navigate("/signup")} />
        <main className="relative z-10">
          <Hero onSignup={() => navigate("/signup")} />
          <Features />
          <Workflow />
          <FocusZone />
          <Analytics />
          <CTA onSignup={() => navigate("/signup")} />
        </main>
        <Footer />
      </div>
    </ThemeContext.Provider>
  );
}
