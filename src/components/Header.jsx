
import { useState, useEffect } from "react";
import { useTheme } from "../context/ThemeContext";
import { SecondaryBtn } from "./ui";
 
const NAV_LINKS = [
  { href: "#features", label: "The Engine" },
  { href: "#workflow", label: "Your Blueprint" },
  { href: "#focus", label: "Hyper-Focus" },
  { href: "#analytics", label: "The Dashboard" },
];
 
function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
      <circle cx="12" cy="12" r="5" />
      <line x1="12" y1="1" x2="12" y2="3" /><line x1="12" y1="21" x2="12" y2="23" />
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" /><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
      <line x1="1" y1="12" x2="3" y2="12" /><line x1="21" y1="12" x2="23" y2="12" />
      <line x1="4.22" y1="19.22" x2="5.64" y2="17.78" /><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
    </svg>
  );
}
 
function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}
 
export default function Header({ onSignup }) {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
 
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      const sections = document.querySelectorAll("section[id]");
      let current = "";
      sections.forEach(s => {
        if (window.scrollY >= s.offsetTop - 160) current = s.id;
      });
      setActive(current);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
 
  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300
      backdrop-blur-2xl border-b border-white/5`}
      style={{
        backgroundColor: scrolled ? 'rgba(3, 5, 13, 0.8)' : 'rgba(3, 5, 13, 0.5)',
        boxShadow: scrolled ? '0 10px 30px rgba(0,0,0,0.1)' : 'none'
      }}>
      <div className="max-w-[1300px] mx-auto px-10 flex items-center justify-between
        transition-all duration-300"
        style={{ padding: scrolled ? "14px 40px" : "20px 40px" }}>
 
        {/* Logo */}
        <span className="font-display text-[1.8rem] font-bold tracking-[-1px]"
          style={{ color: 'var(--text-main)' }}>
          Flow<span style={{ color: 'var(--primary)' }}>State</span>
        </span>
 
        {/* Nav */}
        <nav className="hidden md:flex gap-2 items-center bg-white/[0.03] border border-white/5 rounded-full px-1.5 py-1.5">
          {NAV_LINKS.map(({ href, label }) => (
            <a key={href} href={href}
              className={`px-[18px] py-2 rounded-full text-[0.88rem] font-semibold transition-all duration-200`}
              style={{
                color: active === href.slice(1) ? 'var(--text-main)' : 'var(--text-muted)',
                backgroundColor: active === href.slice(1) ? 'rgba(255, 255, 255, 0.1)' : 'transparent'
              }}>
              {label}
            </a>
          ))}
        </nav>
 
        {/* Controls */}
        <div className="flex items-center gap-4">
          <button onClick={toggleTheme} aria-label="Toggle theme"
            className="w-10 h-10 rounded-full flex items-center justify-center
              bg-white/[0.03] border border-white/5 hover:bg-white/10 hover:scale-105
              transition-all duration-300"
            style={{ color: 'var(--text-muted)' }}>
            {theme === "dark" ? <SunIcon /> : <MoonIcon />}
          </button>
          <SecondaryBtn onClick={onSignup} className="!px-5 !py-2.5 !rounded-xl !text-sm">
            Get Started
          </SecondaryBtn>
        </div>
      </div>
    </header>
  );
}
 
