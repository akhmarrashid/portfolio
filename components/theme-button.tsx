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
      className={`ml-2 min-h-11 min-w-[70px] cursor-pointer rounded border border-line px-3.5 font-medium hover:border-ink active:translate-y-px ${theme ? "" : "invisible"}`}
    >
      {theme === "dark" ? "Light" : "Dark"}
    </button>
  );
}
