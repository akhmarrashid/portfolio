import type { ReactNode } from "react";

/*
  The five icons on the first screen, drawn as one set: the same lighting, one white shape in the middle,
  and details cut out in the icon's own dark colour (--deep). Each makes one small move of its own when
  pointed at, focused or pressed. The moves are in globals.css, under .app.
*/
const cut = { fill: "none", stroke: "var(--deep)", strokeWidth: 1.7, strokeLinecap: "round" } as const;

const icons: Record<string, { colours: string; shape: ReactNode }> = {
  work: {
    colours: "from-[#4fb0ff] to-[#0a62d6] [--deep:#0a62d6]",
    shape: (
      <>
        <g className="app-window">
          <rect x="1.5" y="4" width="18" height="14.5" rx="3" fill="white" />
          <path d="M5 7.6h.01M7.6 7.6h.01" {...cut} />
        </g>
        <g className="app-phone">
          <rect x="13.2" y="7.7" width="9.6" height="14.6" rx="2.9" fill="white" stroke="var(--deep)" strokeWidth="1.5" />
          <path d="M17 19.6h2" {...cut} strokeWidth="1.3" />
        </g>
      </>
    ),
  },
  cheat: {
    colours: "from-[#ffbf3f] to-[#ee7f00] [--deep:#d96f00]",
    shape: (
      <g className="app-tag">
        <path
          d="M10.4 2.6a2.3 2.3 0 0 1 3.2 0l4.3 4.2c.6.6 1 1.5 1 2.300v10a2.7 2.7 0 0 1-2.7 2.700H7.800a2.7 2.7 0 0 1-2.7-2.700v-10c0-.8.4-1.7 1-2.300Z"
          fill="white"
        />
        <circle cx="12" cy="6.7" r="1.5" fill="var(--deep)" />
        <path d="M8.6 12.700h6.800M8.6 16.800h4" {...cut} />
      </g>
    ),
  },
  security: {
    colours: "from-[#8b8b91] to-[#434347] [--deep:#434347]",
    shape: (
      <>
        <path className="app-shackle" d="M8 11.500V7.200a4 4 0 0 1 8 0v4.3" fill="none" stroke="white" strokeWidth="2.4" />
        <rect x="4.5" y="10" width="15" height="11.8" rx="3" fill="white" />
        <path d="M12 14.700v2.4" {...cut} strokeWidth="2" />
      </>
    ),
  },
  about: {
    colours: "from-[#ff9285] to-[#e2453c] [--deep:#e2453c]",
    shape: (
      <>
        <path d="M3.3 20.300c0-4 3.9-6.6 8.7-6.600s8.7 2.6 8.7 6.600c0 1-.7 1.5-1.7 1.500H5c-1 0-1.7-.5-1.7-1.500Z" fill="white" />
        <g className="app-head">
          <circle cx="12" cy="7.3" r="5.2" fill="white" stroke="var(--deep)" strokeWidth="1.3" />
          <path d="M9.9 8.700c.5.7 1.2 1.1 2.1 1.100s1.6-.4 2.1-1.1" {...cut} strokeWidth="1.3" />
        </g>
      </>
    ),
  },
  contact: {
    colours: "from-[#6fdd78] to-[#1d9e3c] [--deep:#1d9e3c]",
    shape: (
      <>
        <path
          d="M12 3.200c5.7 0 10.2 3.7 10.2 8.400S17.7 20 12 20c-1.1 0-2.2-.1-3.2-.4-1.3 1-3 1.7-4.9 1.8-.5 0-.7-.5-.4-.9.8-.9 1.3-1.9 1.4-3-1.9-1.5-3.1-3.6-3.1-5.9 0-4.7 4.5-8.4 10.2-8.400Z"
          fill="white"
        />
        <g className="app-dots" fill="var(--deep)">
          <circle cx="7.7" cy="11.6" r="1.35" />
          <circle cx="12" cy="11.6" r="1.35" />
          <circle cx="16.3" cy="11.6" r="1.35" />
        </g>
      </>
    ),
  },
};

export function AppIcon({ id }: { id: string }) {
  const { colours, shape } = icons[id];

  return (
    <span
      aria-hidden="true"
      className={`app-tile flex aspect-square items-center justify-center rounded-[23%] bg-linear-to-b shadow-[inset_0_1px_1px_rgb(255_255_255/0.35)] ${colours}`}
    >
      <svg viewBox="0 0 24 24" className="w-[60%] overflow-visible">
        {shape}
      </svg>
    </span>
  );
}
