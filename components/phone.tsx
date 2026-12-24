import type { ReactNode } from "react";

// The body every phone on this site shares: near-black with a thin metal edge.
export const phoneBody = "bg-[#0b0b0c] shadow-[inset_0_0_0_2px_#4a4a4f]";

export function Island({ className }: { className: string }) {
  return (
    <span aria-hidden="true" className={`absolute left-1/2 z-10 -translate-x-1/2 rounded-full bg-black ${className}`} />
  );
}

// An iPhone drawn in CSS. The screen inside always uses light colours, like the apps' own screenshots.
// It grows with its content, so larger text never pushes a button out of reach.
export function Phone({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`grid rounded-[54px] p-[10px] ${phoneBody} ${className}`}>
      <div className="relative grid overflow-hidden rounded-[44px] bg-[#f2f2f7] text-night scheme-light [--ring:var(--color-blue)]">
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-3 flex items-center justify-between px-7 text-[15px] leading-none font-semibold"
        >
          9:41
          <svg viewBox="0 0 27 13" className="h-3 w-auto">
            <rect x="0.5" y="0.5" width="23" height="12" rx="3.8" fill="none" stroke="currentColor" opacity="0.4" />
            <rect x="2" y="2" width="20" height="9" rx="2.5" fill="currentColor" />
            <path d="M25 4.5v4c.8-.3 1.4-1.1 1.4-2s-.6-1.7-1.4-2Z" fill="currentColor" opacity="0.5" />
          </svg>
        </span>
        <Island className="top-2 h-6 w-20" />
        {children}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-2 left-1/2 h-[5px] w-28 -translate-x-1/2 rounded-full bg-black"
        />
      </div>
    </div>
  );
}
