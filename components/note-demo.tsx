"use client";

import { useState } from "react";
import { useMood } from "./ask";

const people = [
  { id: "student", label: "A student", refused: "Refused. Students never see session notes." },
  { id: "staff", label: "College staff", refused: "Refused. Staff can manage bookings, not read notes." },
  { id: "admin", label: "An admin", refused: "Refused. Running the system doesn't mean reading the notes." },
  { id: "other", label: "Another counsellor", refused: "Refused. This wasn't their session." },
  { id: "own", label: "The counsellor from that session", refused: null },
];

// What the database holds. Laravel's encrypted text really does start like this.
const STORED = "eyJpdiI6Ik9XbTR2R1pLc0F3PT0iLCJ2YWx1ZSI6InA3TmRZUXhKZjFvUjhIa0w2dEJ5c1VnMmNWZTlhV2kwIiwibWFjIjoiNGY5YzBlNzFkYTM4YjY1MiJ9";

export function NoteDemo() {
  const setMood = useMood();
  const [who, setWho] = useState<string | null>(null);
  const person = people.find(({ id }) => id === who);
  const open = person?.refused === null;

  return (
    <div className="grid gap-8 rounded-xl bg-[#1f5a52] p-6 text-white [--ring:white] md:p-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-14">
      <fieldset>
        <legend className="text-2xl leading-tight font-semibold md:text-3xl">Who may open a counselling note?</legend>
        <p className="mt-3 text-lg">Pick someone and try.</p>
        <div className="mt-6 grid gap-2">
          {people.map(({ id, label, refused }) => (
            <label
              key={id}
              className="flex min-h-12 cursor-pointer items-center gap-3 rounded-md px-3 text-lg font-medium outline-offset-0 hover:bg-white/12 has-checked:bg-white has-checked:text-navy has-focus-visible:outline-3 has-focus-visible:outline-white"
            >
              <input
                type="radio"
                name="note-reader"
                checked={who === id}
                onChange={() => {
                  setWho(id);
                  setMood(refused ? "refuse" : "happy");
                }}
                className="size-5 accent-navy outline-none"
              />
              {label}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="flex min-h-80 flex-col rounded-lg bg-white p-6 text-navy md:p-8">
        <p className="text-lg font-semibold">Session note, sample</p>
        {open ? (
          <p key="open" className="answer mt-4 text-xl leading-relaxed">
            Exams are close and sleep has been bad. We made a study timetable together and will meet again next
            week.
          </p>
        ) : (
          <p key="stored" className="mt-4 text-xl leading-relaxed break-all text-[#4a5374]" aria-label="Encrypted text">
            {STORED}
          </p>
        )}
        <p role="status" className="mt-auto min-h-[3.4em] pt-6 text-lg font-semibold">
          {person && (
            <span key={who} className="answer block">
              {person.refused ?? "Opened, and the opening is written in a log."}
            </span>
          )}
        </p>
      </div>
    </div>
  );
}
