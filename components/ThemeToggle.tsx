"use client";

import { useEffect } from "react";
import { Moon, Sun } from "lucide-react";

type Theme = "dark" | "light";

const STORAGE_KEY = "theme";

function applyTheme(theme: Theme) {
  const root = document.documentElement;
  root.classList.toggle("light", theme === "light");
  root.classList.toggle("dark", theme === "dark");
  root.style.colorScheme = theme;
}

export function ThemeToggle() {
  // No state: the icons swap with CSS based on the class set by ThemeScript,
  // which keeps the toggle working without a hydration flash.
  useEffect(() => {
    const query = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = (event: MediaQueryListEvent) => {
      // A manual choice always wins over later OS changes.
      if (localStorage.getItem(STORAGE_KEY)) return;
      applyTheme(event.matches ? "dark" : "light");
    };

    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  function toggleTheme() {
    const next: Theme = document.documentElement.classList.contains("light")
      ? "dark"
      : "light";
    applyTheme(next);
    localStorage.setItem(STORAGE_KEY, next);
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle color theme"
      title="Toggle color theme"
      className="border-line text-muted hover:border-accent/50 hover:text-accent grid h-9 w-9 place-items-center rounded-lg border transition-colors"
    >
      <Sun className="light:hidden block h-4 w-4" aria-hidden="true" />
      <Moon className="light:block hidden h-4 w-4" aria-hidden="true" />
    </button>
  );
}
