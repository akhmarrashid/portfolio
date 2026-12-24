"use client";

import { type FormEvent, useEffect, useRef, useState } from "react";
import { bill, billTotal, readAmount, ringgit } from "@/lib/bill";
import type { Mood } from "@/lib/answers";
import { useMood } from "./ask";
import { Character } from "./character";

const STEP = 520;

// The visitor changes the total on a customer's phone, then watches the server check it.
export function CheatDemo() {
  const showMood = useMood();
  const [mood, setOwnMood] = useState<Mood>("listen");
  const server = useRef<HTMLDivElement>(null);
  const setMood = (next: Mood) => {
    setOwnMood(next);
    showMood(next);
  };
  const [typed, setTyped] = useState(ringgit(billTotal));
  // What was sent, in sen. null before the first order.
  const [sent, setSent] = useState<number | null>(null);
  const [unreadable, setUnreadable] = useState(false);
  // How much of the server's check is on screen: 1 the order, 2 its own sum, 3 the decision.
  const [step, setStep] = useState(0);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const stopTimers = () => timers.current.forEach(clearTimeout);
  useEffect(() => stopTimers, []);

  function send(event: FormEvent) {
    event.preventDefault();
    stopTimers();
    const amount = readAmount(typed);
    setUnreadable(amount === null);
    if (amount === null) {
      setSent(null);
      setStep(0);
      return;
    }
    const decide = () => {
      setStep(3);
      setMood(amount === billTotal ? "happy" : "refuse");
    };
    setSent(amount);
    // On a phone the server's side is below the form, so bring it into view.
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (window.matchMedia("(max-width: 1023px)").matches) {
      server.current?.scrollIntoView({ block: "start", behavior: still ? "instant" : "smooth" });
    }
    if (still) return decide();
    setStep(1);
    setMood("think");
    timers.current = [setTimeout(() => setStep(2), STEP), setTimeout(decide, STEP * 2.4)];
  }

  const honest = sent === billTotal;

  return (
    <div className="grid items-stretch gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <form
        onSubmit={send}
        noValidate
        className="flex flex-col rounded-xl bg-[#ffd23f] p-6 text-navy [--ring:var(--color-navy)] md:p-8"
      >
        <h2 className="text-lg font-semibold">On the customer&apos;s phone</h2>
        <ul className="mt-5 space-y-2 text-xl">
          {bill.map(({ name, quantity, price }) => (
            <li key={name} className="flex justify-between gap-4">
              <span>
                {quantity} {name}
              </span>
              <span className="tabular-nums">{ringgit(quantity * price)}</span>
            </li>
          ))}
        </ul>
        <label
          htmlFor="cheat-total"
          className="mt-6 border-t-2 border-dashed border-navy/40 pt-5 text-lg font-semibold"
        >
          Total to send<span className="sr-only">, in ringgit</span>
        </label>
        <div className="mt-2 flex items-center gap-3 text-[clamp(44px,5.4vw,68px)] leading-none font-semibold">
          <span aria-hidden="true">RM</span>
          <input
            id="cheat-total"
            type="text"
            inputMode="decimal"
            autoComplete="off"
            maxLength={10}
            value={typed}
            onChange={(event) => setTyped(event.target.value)}
            aria-describedby="cheat-hint"
            aria-invalid={unreadable}
            className="w-full min-w-0 rounded-md bg-white px-3 pt-3 pb-1.5 tabular-nums"
          />
        </div>
        <p id="cheat-hint" className="mt-3 text-lg">
          {unreadable
            ? "That isn't a price. Type an amount like 1.00."
            : "Change it to 1.00 and see if you get away with it."}
        </p>
        <button
          type="submit"
          className="key mt-6 min-h-14 rounded-md bg-navy px-6 text-xl font-semibold text-white underline-offset-4 hover:underline"
        >
          Send order
        </button>
      </form>

      <div ref={server} className="flex scroll-mt-3 flex-col">
        <Character mood={mood} className="mr-5 size-28 self-end lg:hidden" />
        <div className="flex grow flex-col rounded-xl bg-navy p-6 text-white [--ring:white] md:p-8">
          <h2 className="text-lg font-semibold">On the server</h2>
          {step === 0 && <p className="mt-5 max-w-[24em] text-xl text-[#aab3d3]">Waiting for your order.</p>}
          {step >= 1 && sent !== null && (
            <dl className="mt-5 space-y-5 text-xl">
              <div className="answer flex items-baseline justify-between gap-4">
                <dt>The phone says</dt>
                <dd
                  className={`text-3xl font-semibold tabular-nums md:text-4xl ${step === 3 && !honest ? "line-through decoration-[3px]" : ""}`}
                >
                  RM{ringgit(sent)}
                </dd>
              </div>
              {step >= 2 && (
                <div className="answer border-t border-white/25 pt-5">
                  <div className="flex items-baseline justify-between gap-4">
                    <dt>My own prices say</dt>
                    <dd className="text-3xl font-semibold tabular-nums md:text-4xl">RM{ringgit(billTotal)}</dd>
                  </div>
                  <p className="mt-1 text-lg text-[#aab3d3]">
                    {bill.map(({ quantity, price }) => `${quantity} × ${ringgit(price)}`).join(" + ")}
                  </p>
                </div>
              )}
            </dl>
          )}
          <p
            role="status"
            className="mt-6 min-h-[4.2em] text-2xl leading-snug font-semibold text-balance md:text-3xl md:leading-snug"
          >
            {step === 3 && (
              <span className="answer block">
                {honest
                  ? "They match, so the order goes to the kitchen. Now try a cheaper one."
                  : "They don't match. The order never reaches the kitchen."}
              </span>
            )}
          </p>
          <p className="mt-auto pt-6 text-base text-[#aab3d3]">
            This is a copy of the check in MenuLokal, running in your browser. In the real app, the server does it.
          </p>
        </div>
      </div>
    </div>
  );
}
