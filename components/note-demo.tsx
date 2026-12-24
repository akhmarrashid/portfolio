"use client";

import { useRef, useState } from "react";
import { useMood } from "./ask";
import { Icon } from "./icon";

const people = [
  { id: "student", label: "A student", answer: "Students can’t open session notes." },
  { id: "staff", label: "College staff", answer: "Staff handle bookings, not notes." },
  { id: "admin", label: "An admin", answer: "Not even an admin." },
  { id: "other", label: "Another counsellor", answer: "This wasn’t their session." },
  { id: "own", label: "The counsellor from that session", answer: "Open. And every opening is logged.", allowed: true },
];

export function NoteDemo() {
  const showMood = useMood();
  const [who, setWho] = useState<string | null>(null);
  const note = useRef<HTMLDivElement>(null);
  const person = people.find(({ id }) => id === who);
  const open = person?.allowed === true;

  return (
    <div className="grid gap-8 rounded-tile bg-linear-to-b from-[#1d5a51] to-[#103a34] p-5 pt-9 text-white [--ring:white] md:p-12 lg:grid-cols-2 lg:gap-12">
      <fieldset className="min-w-0">
        <legend className="headline text-4xl md:text-5xl">Who gets to read the note?</legend>
        <p className="mt-3 text-lg text-white/80">Pick someone, and see if it opens.</p>
        <noscript>
          <p className="mt-3 font-semibold">Turn on JavaScript to try this.</p>
        </noscript>
        <div className="mt-6 divide-y divide-white/15 overflow-hidden rounded-[20px] bg-white/12">
          {people.map(({ id, label, allowed }) => (
            <label
              key={id}
              className="relative flex min-h-13 cursor-pointer items-center justify-between gap-4 px-5 py-2 transition-colors hover:bg-white/8 has-checked:bg-white/15 has-focus-visible:outline-3 has-focus-visible:-outline-offset-3 has-focus-visible:outline-white"
            >
              <input
                type="radio"
                name="note-reader"
                checked={who === id}
                onChange={() => {
                  setWho(id);
                  showMood(allowed ? "happy" : "refuse");
                  // On a phone the note is below the list, so bring the answer into view.
                  note.current?.scrollIntoView({ block: "nearest" });
                }}
                className="sr-only"
              />
              {label}
              <Icon name="check" className={`size-5 shrink-0 ${who === id ? "" : "invisible"}`} />
            </label>
          ))}
        </div>
      </fieldset>
      <div ref={note} className="scroll-mb-4 rounded-[20px] bg-white p-6 text-night md:p-8">
        <div className="flex min-h-15 items-center gap-3.5 border-b border-[#e5e5ea] pb-4">
          {/* The key replays the shake for each new person. */}
          <span
            key={who}
            className={`grid size-11 shrink-0 place-items-center rounded-full ${open ? "pop bg-[#d8f3df] text-[#14692c]" : "bg-[#e8e8ed] text-night"} ${who && !open ? "shake" : ""}`}
          >
            <Icon name={open ? "unlock" : "lock"} className="size-6" />
          </span>
          <p role="status" className="text-lg leading-snug font-semibold">
            {person ? person.answer : "This note is locked."}
          </p>
        </div>
        <h3 className="mt-5 text-[15px] text-[#6e6e73]">Session note</h3>
        <p
          aria-hidden={!open}
          className={`mt-1.5 text-xl leading-relaxed md:text-2xl md:leading-relaxed transition-[filter,opacity] duration-500 motion-reduce:transition-none ${open ? "" : "opacity-55 blur-[7px] select-none"}`}
        >
          Exams are close and sleep has been bad. We made a study timetable together, and will meet again next week.
        </p>
      </div>
      <p className="text-sm text-pretty text-white/75 lg:col-span-2">
        This demo runs in your browser with a made-up note. In CounselLink, the server decides who can read, and the
        text is stored encrypted.
      </p>
    </div>
  );
}
