"use client";

import { type MouseEvent, useSyncExternalStore } from "react";
import { flushSync } from "react-dom";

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

function setTheme(next: Theme) {
  document.documentElement.dataset.theme = next;
  try {
    localStorage.setItem("theme", next);
  } catch {
    // Storage can be blocked. The theme still changes for this visit.
  }
  window.dispatchEvent(new Event(CHANGED));
}

const RAYS = [0, 45, 90, 135, 180, 225, 270, 315];

export function ThemeButton() {
  // The server can't know the visitor's theme, so it renders the button hidden
  // and the browser fills in the icon.
  const theme = useSyncExternalStore<Theme | null>(subscribe, currentTheme, () => null);
  const dark = theme === "dark";
  const label = dark ? "Switch to light theme" : "Switch to dark theme";

  function switchTheme(event: MouseEvent<HTMLButtonElement>) {
    const next: Theme = currentTheme() === "dark" ? "light" : "dark";
    // Not on touch screens: iPhone Safari blanks the strip behind its toolbar while the theme spreads.
    const canSpread = window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches;
    if (!canSpread || !("startViewTransition" in document)) {
      setTheme(next);
      return;
    }

    // The new theme spreads out from the middle of this button (theme-spread in globals.css).
    const root = document.documentElement;
    const button = event.currentTarget.getBoundingClientRect();
    root.style.setProperty("--theme-x", `${button.left + button.width / 2}px`);
    root.style.setProperty("--theme-y", `${button.top + button.height / 2}px`);
    root.dataset.spreading = "";
    const change = document.startViewTransition(() => flushSync(() => setTheme(next)));
    change.finished.finally(() => delete root.dataset.spreading);
    // A second press cuts the first animation short, which the browser reports as an error.
    change.ready.catch(() => {});
  }

  return (
    <button
      type="button"
      onClick={switchTheme}
      aria-label={label}
      title={label}
      className={`glass glass-key bar-theme relative col-start-3 grid size-12 justify-self-end place-items-center rounded-full ${theme ? "" : "invisible"}`}
    >
      {/* The key makes a fresh icon once the theme is known, so it doesn't animate on page load. */}
      <svg key={theme ? "known" : "unknown"} aria-hidden="true" viewBox="0 0 24 24" className="size-5">
        <mask id="moon-bite" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" />
          <circle
            cx="17"
            cy="8"
            r="7.5"
            fill="black"
            className={`theme-part ${dark ? "" : "translate-x-[14px] -translate-y-[14px]"}`}
          />
        </mask>
        <g mask="url(#moon-bite)">
          <circle cx="12" cy="12" r="9" fill="currentColor" className={`theme-part ${dark ? "" : "scale-[0.5]"}`} />
        </g>
        <g
          stroke="currentColor"
          strokeWidth="2.25"
          strokeLinecap="round"
          className={`theme-part ${dark ? "scale-0 rotate-90" : ""}`}
        >
          {RAYS.map((angle) => (
            <path key={angle} d="M12 2.5v1.75" transform={`rotate(${angle} 12 12)`} />
          ))}
        </g>
      </svg>
    </button>
  );
}
