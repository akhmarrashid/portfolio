"use client";

import { useState } from "react";
import { evenSplit } from "@/lib/split";
import { recordVisit } from "@/lib/visit";

const CHOICES = [3, 6, 7];

export function PotSplit() {
  const [pots, setPots] = useState(3);
  const [tried, setTried] = useState(false);
  const parts = evenSplit(100_000, pots);
  const extras = parts.filter((part) => part.gotExtra).length;

  function choose(choice: number) {
    setPots(choice);
    setTried(true);
    recordVisit(() => ({ pots: choice }));
  }

  return (
    <div>
      <div role="group" aria-label="Number of pots" className="flex flex-wrap items-center gap-2">
        <span className="mr-1 max-sm:w-full">Pots to split RM1,000 into:</span>
        {CHOICES.map((choice) => (
          <button
            key={choice}
            type="button"
            aria-pressed={choice === pots}
            onClick={() => choose(choice)}
            className="key size-12 rounded-sm border-2 border-edge text-xl font-bold hover:border-ink aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-page"
          >
            {choice}
          </button>
        ))}
      </div>

      {/* The whole RM1,000, cut into equal pieces. A new key per choice replays the cut. */}
      <div key={`bar${pots}`} aria-hidden="true" className="mt-6 flex h-9 max-w-[38em] gap-1.5">
        {parts.map((_, index) => (
          <span key={index} className={`cut-piece flex-1 bg-ink ${tried ? "cut" : ""}`} />
        ))}
      </div>

      {/* Tall enough for seven pots, so choosing never moves the page. */}
      <div className="mt-5 min-h-[11.75rem] sm:min-h-[11.5rem]">
        <ul key={pots} className={`grid w-fit grid-cols-3 gap-x-6 gap-y-3 sm:gap-x-8 ${pots === 7 ? "sm:grid-cols-4" : ""}`}>
          {parts.map((part, index) => {
            const amount = (part.sen / 100).toFixed(2);
            return (
              <li key={index} className="sign text-[clamp(26px,2.6vw,36px)] tabular-nums">
                <span className="sr-only">RM{amount}</span>
                <span aria-hidden="true">{amount.slice(0, -1)}</span>
                <span
                  aria-hidden="true"
                  className={`inline-block ${part.gotExtra ? "border-b-4 border-ink" : ""} ${part.gotExtra && tried ? "sen-lands" : ""}`}
                  style={{ animationDelay: `${120 + index * 50}ms` }}
                >
                  {amount.slice(-1)}
                </span>
              </li>
            );
          })}
        </ul>
        <p role="status" className="mt-4">
          {extras === 1
            ? "One sen is left over. It goes into the first pot"
            : `${extras} sen are left over. They go into the first ${extras} pots`}
          , so the total is still RM1,000.00.
        </p>
      </div>
    </div>
  );
}
