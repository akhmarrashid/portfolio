"use client";

import { type FormEvent, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { bill, billTotal, readAmount, ringgit } from "@/lib/bill";
import { VISITED } from "./ask";
import { Character } from "./character";
import { Icon } from "./icon";
import { Phone } from "./phone";
import { Roll } from "./roll";

const CHECKING = 900;
type Step = "ordering" | "checking" | "refused" | "accepted";

// The visitor changes the total on a customer's phone and places the order. The check refuses it.
export function CheatDemo() {
  const [typed, setTyped] = useState(ringgit(billTotal));
  const [step, setStep] = useState<Step>("ordering");
  const [unreadable, setUnreadable] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const field = useRef<HTMLInputElement>(null);
  const alert = useRef<HTMLDivElement>(null);
  const order = useRef<HTMLButtonElement>(null);
  const done = useRef<HTMLButtonElement>(null);

  const amount = readAmount(typed);
  const answered = step === "refused" || step === "accepted";
  const refused = step === "refused";

  // Leaving this answer puts the phone back as it was.
  useEffect(() => {
    const reset = () => {
      clearTimeout(timer.current);
      setStep("ordering");
    };
    window.addEventListener(VISITED, reset);
    window.addEventListener("popstate", reset);
    return () => {
      clearTimeout(timer.current);
      window.removeEventListener(VISITED, reset);
      window.removeEventListener("popstate", reset);
    };
  }, []);
  // Like any alert, it takes the focus, so a screen reader reads it out.
  useEffect(() => {
    if (!answered) return;
    done.current?.focus({ preventScroll: true });
    alert.current?.scrollIntoView({ block: "nearest" });
  }, [answered]);

  function change(text: string) {
    setTyped(text);
    setUnreadable(false);
  }

  function place(event: FormEvent) {
    event.preventDefault();
    if (step !== "ordering") return;
    setUnreadable(amount === null);
    if (amount === null) {
      field.current?.focus();
      field.current?.select();
      return;
    }
    setStep("checking");
    timer.current = setTimeout(() => {
      setStep(amount === billTotal ? "accepted" : "refused");
    }, CHECKING);
  }

  function again() {
    // The form can't take the focus until the alert is really gone.
    flushSync(() => setStep("ordering"));
    order.current?.focus({ preventScroll: true });
  }

  return (
    <div className="grid items-center gap-x-10 gap-y-12 overflow-clip rounded-tile bg-linear-to-b from-[#ffe9a8] to-[#ffd152] px-4 py-9 text-night [--ring:var(--color-night)] md:px-10 md:py-14 lg:grid-cols-2">
      <Phone className="mx-auto min-h-[620px] w-full max-w-[302px] drop-shadow-[0_24px_40px_rgb(0_0_0/0.2)]">
        <form onSubmit={place} noValidate inert={answered} className="flex flex-col px-4 pt-13 pb-8">
          <h2 className="text-center text-lg font-semibold">Table 7</h2>
          <ul className="mt-4 divide-y divide-[#e5e5ea] rounded-item bg-white px-4">
            {bill.map(({ name, quantity, price }) => (
              <li key={name} className="flex justify-between gap-4 py-3">
                <span>
                  {quantity} {name}
                </span>
                <span className="text-[#6e6e73] tabular-nums">{ringgit(quantity * price)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 rounded-item bg-white px-4 py-4 text-center">
            <label htmlFor="cheat-total" className="text-[15px] text-[#6e6e73]">
              Total (RM)
            </label>
            <input
              ref={field}
              id="cheat-total"
              type="text"
              inputMode="decimal"
              autoComplete="off"
              maxLength={10}
              value={typed}
              onChange={(event) => change(event.target.value)}
              aria-describedby="cheat-hint"
              aria-invalid={unreadable}
              className="mt-1 h-16 w-full rounded-item bg-[#f2f2f7] text-center text-[44px] leading-none font-semibold tracking-[-0.03em] tabular-nums"
            />
            <p id="cheat-hint" role="status" className="mt-2.5 text-[15px] leading-snug text-[#6e6e73]">
              {unreadable ? "Enter a price, like 1.00." : "Tap the total to change it."}
            </p>
            <button
              type="button"
              onClick={() => change("1.00")}
              className="key mt-3 min-h-11 rounded-full bg-[#e3effd] px-5 text-[15px] font-medium text-[#0058b0]"
            >
              Make It RM1.00
            </button>
          </div>
          <button
            ref={order}
            type="submit"
            className="key mt-auto flex min-h-13 shrink-0 items-center justify-center gap-2 rounded-full bg-blue font-semibold text-white"
          >
            {step === "checking" ? (
              <>
                <Icon name="spinner" className="spin size-5" />
                Checking
              </>
            ) : (
              "Place Order"
            )}
          </button>
        </form>

        {answered && (
          <div className="absolute inset-0 grid place-items-center bg-black/25 px-5">
            <div
              ref={alert}
              role="alertdialog"
              onKeyDown={(event) => {
                if (event.key === "Escape") again();
              }}
              aria-labelledby="cheat-result"
              aria-describedby="cheat-why"
              className="pop glass glass-thick relative w-full rounded-[34px] px-4 pt-5 pb-4 text-center"
            >
              <Character mood={refused ? "refuse" : "happy"} className="mx-auto size-24" />
              <h3 id="cheat-result" className="mt-2 text-xl font-semibold">
                {refused ? "Nice Try" : "Order Placed"}
              </h3>
              <p id="cheat-why" className="mt-1.5 text-[15px] leading-snug">
                {refused
                  ? `You sent RM${ringgit(amount ?? 0)}. The food costs RM${ringgit(billTotal)}. This order never reaches the kitchen.`
                  : `RM${ringgit(billTotal)} is the right price. Now try paying less.`}
              </p>
              <button
                ref={done}
                type="button"
                onClick={again}
                className="key mt-4 min-h-11 w-full rounded-full bg-blue font-semibold text-white"
              >
                {refused ? "Try Again" : "OK"}
              </button>
            </div>
          </div>
        )}
      </Phone>

      <div className="mx-auto max-w-[24em] px-2 lg:mx-0">
        <h2 className="headline text-4xl md:text-5xl">The server always checks the total.</h2>
        <dl className="mt-8 divide-y divide-night/20 text-xl">
          <div className="flex items-baseline justify-between gap-4 py-3.5">
            <dt>Your phone says</dt>
            <dd className={`font-semibold tabular-nums ${refused ? "struck" : ""}`}>
              {amount === null ? "?" : <Roll text={`RM${ringgit(amount)}`} />}
            </dd>
          </div>
          <div className="flex items-baseline justify-between gap-4 py-3.5">
            <dt>The menu says</dt>
            <dd className="font-semibold tabular-nums">RM{ringgit(billTotal)}</dd>
          </div>
        </dl>
        <noscript>
          <p className="mt-6 font-semibold">Turn on JavaScript to try this.</p>
        </noscript>
        <p className="mt-6">
          MenuLokal works out every total from its own menu prices. If yours doesn’t match, the order is refused.
        </p>
        <p className="mt-4 text-sm text-night/75">
          This demo runs the same check in your browser. In MenuLokal, it runs on the server.
        </p>
      </div>
    </div>
  );
}
