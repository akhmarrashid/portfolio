"use client";

import { type ReactNode, useLayoutEffect, useRef } from "react";
import { VISITED } from "./ask";

/*
  Holds the animations inside it on their first frame, and starts them when the visitor can see them.
  They play once each time an answer is opened. Without JavaScript, or with reduced motion, nothing is held back and
  everything is simply in its finished state. The animations are in globals.css, under data-play.
*/
export function Play({
  children,
  className = "",
  early = false,
}: {
  children: ReactNode;
  className?: string;
  // Starts as soon as a little shows. For lists, so nobody scrolls into an empty tile.
  early?: boolean;
}) {
  const box = useRef<HTMLDivElement>(null);

  // Before the first paint, so the finished state never flashes.
  useLayoutEffect(() => {
    const element = box.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    element.dataset.play = "ready";
    const phone = window.matchMedia("(max-width: 767px)").matches;
    const watch = new IntersectionObserver(
      ([{ intersectionRatio, intersectionRect, rootBounds }]) => {
        // Half of it, or as much as a small screen can show.
        const enough = early
          ? intersectionRatio > 0
          : intersectionRatio >= 0.5 || intersectionRect.height > (rootBounds?.height ?? Infinity) * 0.35;
        if (enough) element.dataset.play = "run";
      },
      // The bottom of a phone's screen is behind the tabs and Safari's own toolbar, so it doesn't count as seen.
      { rootMargin: `0px 0px ${phone ? -22 : -8}% 0px`, threshold: [0.01, 0.1, 0.2, 0.3, 0.4, 0.5] },
    );
    // Another answer opened. Observing afresh makes the browser report where this one is now, even if nothing moved.
    const again = () => {
      element.dataset.play = "ready";
      watch.unobserve(element);
      watch.observe(element);
    };
    watch.observe(element);
    window.addEventListener(VISITED, again);
    window.addEventListener("popstate", again);
    return () => {
      watch.disconnect();
      window.removeEventListener(VISITED, again);
      window.removeEventListener("popstate", again);
      delete element.dataset.play;
    };
  }, [early]);

  return (
    <div ref={box} className={className}>
      {children}
    </div>
  );
}
