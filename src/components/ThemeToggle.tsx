"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    const isDark = document.documentElement.classList.contains("dark");
    setTheme(isDark ? "dark" : "light");
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    const root = document.documentElement;
    if (next === "dark") {
      root.classList.add("dark");
      root.classList.remove("light");
      root.style.colorScheme = "dark";
    } else {
      root.classList.remove("dark");
      root.classList.add("light");
      root.style.colorScheme = "light";
    }
    try {
      window.localStorage.setItem("gstv-theme", next);
    } catch {
      // ignore storage errors
    }
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={theme === "dark" ? "Hellen Modus (Light Mode) aktivieren" : "Dunklen Modus (Dark Mode) aktivieren"}
      title={theme === "dark" ? "Light Mode" : "Dark Mode"}
      className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-white/[0.1] bg-[#111920] px-2.5 text-xs font-semibold text-[#F8FAFC] transition hover:border-emerald-500/50"
    >
      {theme === "dark" ? (
        <>
          <Sun className="h-3.5 w-3.5 text-emerald-400" />
          <span className="hidden xl:inline">Hell</span>
        </>
      ) : (
        <>
          <Moon className="h-3.5 w-3.5 text-emerald-600" />
          <span className="hidden xl:inline">Dunkel</span>
        </>
      )}
    </button>
  );
}
