"use client";

import { useEffect, useRef, useState } from "react";
import { recordVisit, useVisit } from "@/lib/visit";

type Student = "A" | "B";
type Race = { round: number; winner: Student; gap: number; finished: boolean };

// The same time as request-refused in globals.css.
const TRAVEL_MS = 620;

// Each tap gets its own arrival time, and the earlier one wins. Never a tie, like a real database.
function arrivals() {
  const a = 4 + Math.floor(Math.random() * 40);
  const b = 4 + Math.floor(Math.random() * 40);
  return a === b ? { a, b: b + 1 } : { a, b };
}

export function BookingRace() {
  const [race, setRace] = useState<Race | null>(null);
  const { races } = useVisit();
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  function start() {
    const { a, b } = arrivals();
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const next: Race = {
      round: (race?.round ?? 0) + 1,
      winner: a < b ? "A" : "B",
      gap: Math.abs(a - b),
      finished: false,
    };
    function finish() {
      setRace({ ...next, finished: true });
      recordVisit((visit) => ({ races: visit.races + 1 }));
    }

    clearTimeout(timer.current);
    if (still) {
      finish();
    } else {
      setRace(next);
      timer.current = setTimeout(finish, TRAVEL_MS);
    }
  }

  const done = race?.finished ? race : null;

  return (
    <div className="mt-7 overflow-hidden rounded-sm border-2 border-ink">
      <p className={`flex min-h-16 items-center justify-between gap-4 px-4 ${done ? "bg-ink text-page" : ""}`}>
        <strong className="sign text-[28px]">Monday, 14:00</strong>
        <span className="text-right leading-tight font-semibold">{done ? `Booked by ${done.winner}` : "One place free"}</span>
      </p>

      {/* The two requests travel up to the one free place. */}
      <div aria-hidden="true" className="relative grid h-28 grid-cols-2 border-t-2 border-ink">
        {(["A", "B"] as const).map((student) => {
          const won = race?.winner === student;
          const move = !race ? "" : won ? "request-wins" : "request-refused";
          return (
            <div key={student} className="relative mx-auto w-10">
              <div className="absolute inset-y-0 left-1/2 border-l-2 border-dashed border-edge" />
              <div
                key={race?.round ?? 0}
                className={`absolute bottom-0 grid size-10 place-items-center border-2 border-ink text-lg font-extrabold ${move} ${done && !won ? "bg-panel text-ink" : "bg-ink text-page"}`}
              >
                {student}
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-2 divide-x-2 divide-ink border-t-2 border-ink">
        {(["A", "B"] as const).map((student) => (
          <p key={student} className="min-h-32 p-4 leading-snug">
            <strong className="sign block pb-2 text-[26px]">Student {student}</strong>
            {!race && "Wants Monday, 14:00"}
            {race && !done && "Asking for 14:00"}
            {done && (done.winner === student ? "Your session is booked." : `${done.gap} ms too late. Pick another time.`)}
          </p>
        ))}
      </div>
      <p role="status" className="sr-only">
        {done && `Race ${races}. Student ${done.winner} is booked. The other was ${done.gap} milliseconds too late.`}
      </p>
      <button
        type="button"
        onClick={start}
        className="key min-h-14 w-full border-t-2 border-ink text-xl font-bold -outline-offset-5 hover:bg-page"
      >
        {races > 0 ? "Race again" : "Both tap 14:00 at once"}
      </button>
    </div>
  );
}
