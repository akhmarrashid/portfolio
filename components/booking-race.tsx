"use client";

import { useState } from "react";

type Result = { winner: "A" | "B"; round: number } | null;

export function BookingRace() {
  const [result, setResult] = useState<Result>(null);

  function race() {
    setResult((current) => ({
      winner: Math.random() < 0.5 ? "A" : "B",
      round: (current?.round ?? 0) + 1,
    }));
  }

  return (
    <div className="mt-7 overflow-hidden rounded-sm border-2 border-ink">
      <div role="status" className="grid grid-cols-2 divide-x-2 divide-ink">
        {(["A", "B"] as const).map((student) => {
          const won = result?.winner === student;
          return (
            <p key={student} className={`min-h-36 p-4 leading-snug ${won ? "bg-ink text-page" : ""}`}>
              <strong className="sign block pb-2 text-[26px]">Student {student}</strong>
              {!result && "Wants Monday, 14:00"}
              {result && (won ? "Your session is booked." : "That time was just taken. Please pick another.")}
            </p>
          );
        })}
      </div>
      <button
        type="button"
        onClick={race}
        className="min-h-14 w-full border-t-2 border-ink text-xl font-bold -outline-offset-5 hover:bg-page active:translate-y-px"
      >
        {result ? `Race again (${result.round} so far)` : "Both tap 14:00 at once"}
      </button>
    </div>
  );
}
