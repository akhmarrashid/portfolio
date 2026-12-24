"use client";

import { useState, type FormEvent } from "react";
import { bill, billTotal, readAmount, ringgit } from "@/lib/bill";

type Answer = "refused" | "accepted" | "unreadable";

export function CheatDemo() {
  const [typed, setTyped] = useState(ringgit(billTotal));
  const [answer, setAnswer] = useState<Answer | null>(null);
  // Counts the sends, so sending the same amount again is announced again.
  const [sends, setSends] = useState(0);

  function send(event: FormEvent) {
    event.preventDefault();
    const amount = readAmount(typed);
    setAnswer(amount === null ? "unreadable" : amount === billTotal ? "accepted" : "refused");
    setSends(sends + 1);
  }

  return (
    <form onSubmit={send} noValidate>
      <p className="max-w-[30em] text-xl leading-snug lg:text-2xl">
        You ordered {bill.map((line) => `${line.quantity} ${line.name}`).join(" and ")}. Change the
        total to any price you like, then send it.
      </p>

      <label htmlFor="cheat-total" className="mt-10 block text-lg font-semibold lg:mt-14">
        Total your phone sends
      </label>
      <div className="mt-1 flex items-baseline gap-[0.12em] border-b-4 border-white text-[clamp(76px,17vw,232px)] leading-none font-bold tracking-tight focus-within:border-b-8 focus-within:-mb-1">
        <span aria-hidden="true" className="-ml-[0.05em]">RM</span>
        <input
          id="cheat-total"
          type="text"
          inputMode="decimal"
          autoComplete="off"
          maxLength={7}
          value={typed}
          onChange={(event) => {
            setTyped(event.target.value);
            setAnswer(null);
          }}
          aria-describedby="cheat-answer"
          aria-invalid={answer === "unreadable"}
          className="w-full min-w-0 bg-transparent py-[0.08em] tabular-nums outline-none"
          style={{ textDecoration: answer === "refused" ? "line-through 0.06em" : undefined }}
        />
      </div>

      <div className="mt-7 grid items-start gap-x-10 gap-y-5 md:grid-cols-[auto_minmax(0,1fr)]">
        <button
          type="submit"
          className="key min-h-14 rounded-sm bg-white px-8 text-xl font-bold text-navy underline-offset-4 hover:underline max-md:w-full"
        >
          Send order
        </button>
        <p id="cheat-answer" role="status" className="min-h-[5.5em] max-w-[34em] text-xl leading-snug md:min-h-[3em]">
          {answer && (
            <span key={sends} className="answer block">
              {answer === "refused" && (
                <>
                  <strong>Refused.</strong> The server adds up the bill from its own prices and gets
                  RM{ringgit(billTotal)}. It never takes the phone&apos;s word for it.
                </>
              )}
              {answer === "accepted" && (
                <>
                  <strong>Accepted,</strong> because that&apos;s the real price. Now try RM1.00.
                </>
              )}
              {answer === "unreadable" && (
                <>
                  <strong>That isn&apos;t a price.</strong> Type an amount like 1.00.
                </>
              )}
            </span>
          )}
        </p>
      </div>
    </form>
  );
}
