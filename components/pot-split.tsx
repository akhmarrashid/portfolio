"use client";

import { useState } from "react";
import { evenSplit } from "@/lib/split";

const CHOICES = [3, 6, 7];

export function PotSplit() {
  const [pots, setPots] = useState(3);
  const parts = evenSplit(100_000, pots);
  const extras = parts.filter((part) => part.gotExtra).length;

  return (
    <div>
      <div role="group" aria-label="Number of pots" className="flex flex-wrap items-center gap-2">
        <span className="mr-1">Pots to split RM1,000 into:</span>
        {CHOICES.map((choice) => (
          <button
            key={choice}
            type="button"
            aria-pressed={choice === pots}
            onClick={() => setPots(choice)}
            className="size-12 rounded-sm border-2 border-edge text-xl font-bold hover:border-ink active:translate-y-px aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-page"
          >
            {choice}
          </button>
        ))}
      </div>
      <div role="status">
        <ul className="mt-5 flex flex-wrap gap-x-7 gap-y-1">
          {parts.map((part, index) => {
            const amount = (part.sen / 100).toFixed(2);
            return (
              <li key={index} className="sign text-[clamp(34px,3.6vw,52px)] tabular-nums">
                {amount.slice(0, -1)}
                <span className={part.gotExtra ? "border-b-[5px] border-ink" : ""}>{amount.slice(-1)}</span>
              </li>
            );
          })}
        </ul>
        <p className="mt-3">
          {extras === 1
            ? "One sen is left over. It goes into the first pot"
            : `${extras} sen are left over. They go into the first ${extras} pots`}
          , so the total is still RM1,000.00.
        </p>
      </div>
    </div>
  );
}
