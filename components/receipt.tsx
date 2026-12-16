"use client";

import { useEffect, useRef, useState } from "react";
import { linesTotal, priceOf, ringgit } from "@/lib/order";
import { useVisit } from "@/lib/visit";

// The bill for table 7. It lists what the visitor tried, and stays away if they tried nothing.
export function Receipt() {
  const { order, races, pots } = useVisit();
  const slot = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);
  const triedSomething = order !== null || races > 0 || pots !== null;

  useEffect(() => {
    if (!triedSomething || !slot.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setSeen(true);
        observer.disconnect();
      },
      { threshold: 0.2 },
    );
    observer.observe(slot.current);
    return () => observer.disconnect();
  }, [triedSomething]);

  if (!triedSomething) return null;

  return (
    <div ref={slot} className="w-full max-w-[320px] self-start overflow-hidden border-t-8 border-[#8c97c2]">
      <section
        aria-labelledby="receipt-title"
        className={`bg-white px-5 pt-4 pb-5 text-base text-navy ${seen ? "prints" : "waits-to-print"}`}
      >
        <h3 id="receipt-title" className="sign border-b-[3px] border-navy pb-2 text-[34px]">
          Resit, Meja 7
        </h3>
        {order && (
          <>
            <ul className="pt-3">
              {order.map((line) => (
                <li key={line.name} className="flex justify-between gap-3 tabular-nums">
                  <span>
                    {line.quantity} x {line.name}
                  </span>
                  <span>{ringgit(priceOf(line))}</span>
                </li>
              ))}
            </ul>
            <p className="mt-2 flex justify-between gap-3 border-t border-navy pt-2 font-bold tabular-nums">
              <span>Jumlah (total)</span>
              <span>{ringgit(linesTotal(order))}</span>
            </p>
          </>
        )}
        {(races > 0 || pots !== null) && (
          <ul className={`space-y-1 ${order ? "mt-3 border-t border-navy pt-3" : "pt-3"}`}>
            {races > 0 && (
              <li>
                {races} booking {races === 1 ? "race" : "races"}, no double bookings
              </li>
            )}
            {pots !== null && <li>RM1,000 split into {pots} pots, no sen lost</li>}
          </ul>
        )}
        <p className="mt-4 border-t-[3px] border-navy pt-3 font-bold">
          Nothing to pay. Terima kasih (thank you) for trying things out.
        </p>
      </section>
    </div>
  );
}
