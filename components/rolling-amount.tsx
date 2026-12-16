"use client";

import { useState } from "react";

export type Direction = "up" | "down" | null;

// Only the digits that changed roll, like the display on a till.
export function RollingAmount({ text, direction }: { text: string; direction: Direction }) {
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="inline-flex">
        {[...text].map((character, index) => (
          // The key changes with the digit, so a changed digit is a new element and animates once.
          // Digits count from the right, so RM99 to RM106 still lines up. "RM" itself never moves.
          <Digit key={/[A-Z]/.test(character) ? character : `${text.length - index}${character}`} character={character} direction={direction} />
        ))}
      </span>
    </>
  );
}

function Digit({ character, direction }: { character: string; direction: Direction }) {
  // Fixed when the digit appears, so a later change elsewhere can't replay it.
  const [from] = useState(direction);
  return (
    <span className="overflow-y-clip">
      <span className={`inline-block ${from === "up" ? "roll-up" : from === "down" ? "roll-down" : ""}`}>{character}</span>
    </span>
  );
}
