"use client";

import { useSyncExternalStore } from "react";

type Theme = "light" | "dark";

const SYSTEM_DARK = "(prefers-color-scheme: dark)";
const CHANGED = "themechange";

function currentTheme(): Theme {
  const chosen = document.documentElement.dataset.theme;
  if (chosen === "light" || chosen === "dark") return chosen;
  return window.matchMedia(SYSTEM_DARK).matches ? "dark" : "light";
}

function subscribe(onChange: () => void) {
  const system = window.matchMedia(SYSTEM_DARK);
  system.addEventListener("change", onChange);
  window.addEventListener(CHANGED, onChange);
  return () => {
    system.removeEventListener("change", onChange);
    window.removeEventListener(CHANGED, onChange);
  };
}

export function ThemeButton() {
  // The server can't know the visitor's theme, so it renders the button hidden
  // and the browser fills in the label.
  const theme = useSyncExternalStore<Theme | null>(subscribe, currentTheme, () => null);

  function switchTheme() {
    const next: Theme = currentTheme() === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Storage can be blocked. The theme still changes for this visit.
    }
    window.dispatchEvent(new Event(CHANGED));
  }

  return (
    <button
      type="button"
      onClick={switchTheme}
      aria-label={theme === "dark" ? "Light theme" : "Dark theme"}
      className={`key ml-1.5 min-h-11 min-w-11 sm:min-w-[74px] rounded-sm border-2 border-current sm:px-3.5 font-semibold hover:underline ${theme ? "" : "invisible"}`}
    >
      <svg aria-hidden="true" viewBox="0 0 20 20" className="mx-auto size-5 sm:hidden">
        <circle cx="10" cy="10" r="8" fill="none" stroke="currentColor" strokeWidth="2.5" />
        <path d="M10 2a8 8 0 0 1 0 16z" fill="currentColor" />
      </svg>
      <span className="max-sm:hidden">{theme === "dark" ? "Light" : "Dark"}</span>
    </button>
  );
}
