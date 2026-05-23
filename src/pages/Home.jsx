import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import Features from "../components/Features";
import WorkflowSection from "../components/WorkflowSection";
import FocusSection from "../components/FocusSection";
import AnalyticsSection from "../components/AnalyticsSection";
import CTASection from "../components/CTASection";
import Footer from "../components/Footer";
import "../styles/theme.css";

export default function Home() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "dark";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((current) => (current === "dark" ? "light" : "dark"));
  };

  return (
    <div className="app-shell min-h-screen overflow-hidden" data-theme={theme}>
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <HeroSection />
        <Features />
        <WorkflowSection />
        <FocusSection />
        <AnalyticsSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
