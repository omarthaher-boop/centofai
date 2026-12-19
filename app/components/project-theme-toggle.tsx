"use client";

import { useEffect, useState } from "react";
import type { Language } from "./home-experience";
import { safeLocalStorage } from "./browser-storage";

type Theme = "light" | "dark";

function ThemeIcon({ theme }: { theme: Theme }) {
  return theme === "dark"
    ? <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a7 7 0 1 0 9 9 8.7 8.7 0 0 1-9-9Z" /></svg>
    : <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>;
}

export default function ProjectThemeToggle({ language }: { language: Language }) {
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === "light" ? "light" : "dark");
  }, []);

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    safeLocalStorage.setItem("centof-theme", next);
    document.documentElement.dataset.theme = next;
  }

  const label = theme === "dark"
    ? (language === "de" ? "Helles Design aktivieren" : "Switch to light design")
    : (language === "de" ? "Dunkles Design aktivieren" : "Switch to dark design");

  return <button className="theme-toggle project-theme-toggle" type="button" onClick={toggleTheme} aria-label={label} title={label}><ThemeIcon theme={theme} /></button>;
}
