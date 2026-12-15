"use client";

import { useRef, useState } from "react";
import {
  cartLines,
  cartTotal,
  isRefused,
  LIMITED_DISH,
  menu,
  ringgit,
  startingCart,
  type Cart,
  type Line,
  type Status,
} from "@/lib/order";

type Board = "idle" | "new" | "cooking" | "ready";

const boardColour: Record<Board, string> = {
  idle: "bg-idle",
  new: "bg-new",
  cooking: "bg-cooking",
  ready: "bg-ready",
};

const story: Record<Board, { title: string; next: string }> = {
  idle: { title: "Try it: you're at table 7.", next: "Send the order and watch the kitchen." },
  new: { title: "The kitchen has it.", next: "Now you're the cook. Press Mula Masak." },
  cooking: { title: "Table 7 is cooking.", next: "Press Dah Siap when it's ready." },
  ready: { title: "Table 7 is ready.", next: "That's how MenuLokal works. This is a small copy of it in your browser." },
};

export function OrderDemo({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<Cart>(startingCart);
  const [soldOut, setSoldOut] = useState(false);
  const [triedToSend, setTriedToSend] = useState(false);
  const [cartNews, setCartNews] = useState("");
  const [order, setOrder] = useState<{ status: Status; lines: Line[] } | null>(null);
  const [board, setBoard] = useState<{ now: Board; before: Board }>({ now: "idle", before: "idle" });
  const ticketButton = useRef<HTMLButtonElement>(null);
  const sendButton = useRef<HTMLButtonElement>(null);
  const ticketSlot = useRef<HTMLDivElement>(null);
  const lastChange = useRef(0);

  function showOnBoard(now: Board) {
    setBoard((current) => ({ now, before: current.now }));
    // The line under the header uses the same colour through CSS.
    document.documentElement.dataset.order = now;
  }

  function change(name: string, by: number) {
    const next = { ...cart, [name]: (cart[name] ?? 0) + by };
    setTriedToSend(false);
    setCart(next);
    setCartNews(`${name}: ${next[name]}. Total ${ringgit(cartTotal(next))}.`);
  }

  function send() {
    if (isRefused(cart, soldOut)) {
      setTriedToSend(true);
      return;
    }
    setTriedToSend(false);
    lastChange.current = Date.now();
    setOrder({ status: "new", lines: cartLines(cart) });
    showOnBoard("new");
    requestAnimationFrame(() => {
      ticketButton.current?.focus({ preventScroll: true });
      // On a phone the kitchen is below the menu, so bring the new ticket into view.
      ticketSlot.current?.scrollIntoView({ block: "nearest" });
    });
  }

  function advance() {
    // "Start" and "ready" are the same button, so a double click must not skip the cooking.
    if (Date.now() - lastChange.current < 500) return;
    lastChange.current = Date.now();

    if (order?.status === "new") {
      setOrder({ ...order, status: "cooking" });
      showOnBoard("cooking");
      return;
    }
    setOrder(null);
    setCart(startingCart);
    showOnBoard("ready");
    requestAnimationFrame(() => sendButton.current?.focus({ preventScroll: true }));
  }

  const total = cartTotal(cart);
  const refused = triedToSend && isRefused(cart, soldOut);

  return (
    <>
      <section
        id="top"
        aria-labelledby="intro-title"
        className={`relative isolate -mt-px overflow-hidden ${boardColour[board.before]}`}
      >
        <div key={board.now} className={`board-rise absolute inset-0 -z-10 ${boardColour[board.now]}`} />
        <div
          className={`wrap grid gap-x-10 gap-y-5 pt-5 lg:grid-cols-[minmax(0,1fr)_380px] lg:pt-9 xl:grid-cols-[minmax(0,1fr)_430px] xl:gap-x-14 ${board.now === "idle" ? "text-white [--ring:white]" : "text-navy [--ring:var(--color-navy)]"}`}
        >
          <div className="lg:pb-12">{children}</div>

          <div className="flex flex-col justify-end gap-4">
            <p role="status" className="leading-snug">
              <strong className="block text-[1.375rem] font-extrabold lg:text-[1.625rem]">{story[board.now].title}</strong>
              {story[board.now].next}
            </p>
            <div className="rounded-t-md bg-white px-5 pt-4 pb-5 text-navy [--ring:var(--color-navy)] md:px-6">
            <div className="flex items-end justify-between gap-4 border-b-[3px] border-navy pb-2">
              <h2 className="sign text-[40px]">Meja 7</h2>
              <p className="text-base leading-tight text-[#4a5374]">What the customer sees</p>
            </div>
            <ul>
              {menu.map((dish) => {
                const quantity = cart[dish.name] ?? 0;
                const gone = soldOut && dish.name === LIMITED_DISH;
                return (
                  <li
                    key={dish.name}
                    className="grid min-h-14 grid-cols-[1fr_auto] items-center gap-3 border-b border-[#cdd4ea]"
                  >
                    <span className="leading-tight">
                      <span className={`block font-semibold ${gone ? "line-through" : ""}`}>{dish.name}</span>
                      <span className="text-base text-[#4a5374] tabular-nums">
                        {gone ? "Habis (sold out)" : ringgit(dish.price)}
                      </span>
                    </span>
                    <span className="flex items-center">
                      <Step label={`Remove one ${dish.name}`} onClick={() => change(dish.name, -1)} off={order !== null || quantity === 0}>
                        −
                      </Step>
                      <span className="w-10 text-center text-xl font-bold tabular-nums">{quantity}</span>
                      <Step label={`Add one ${dish.name}`} onClick={() => change(dish.name, 1)} off={order !== null || gone || quantity >= 99}>
                        +
                      </Step>
                    </span>
                  </li>
                );
              })}
            </ul>
            <div className="mt-4 flex items-center justify-between gap-4">
              <p className="leading-none">
                <span className="text-base text-[#4a5374]">Jumlah (total)</span>
                <span className="sign mt-1 block text-[38px] tabular-nums">{ringgit(total)}</span>
              </p>
              <button
                ref={sendButton}
                type="button"
                onClick={send}
                disabled={total === 0 || order !== null}
                className="min-h-14 rounded-sm bg-navy px-5 text-xl font-bold whitespace-nowrap text-white hover:bg-[#26315f] active:translate-y-px disabled:bg-[#dfe4f3] disabled:text-[#4a5374]"
              >
                {order ? "Order sent" : "Hantar Order"}
              </button>
            </div>
            <p role="alert" className={refused ? "mt-3 leading-snug font-semibold" : "sr-only"}>
              {refused && `Order refused. ${LIMITED_DISH} is sold out, so remove it and send again.`}
              </p>
              <p role="status" className="sr-only">
                {cartNews}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section aria-label="The kitchen's screen" className="relative bg-night text-white [--ring:white]">
        <h2 className="sr-only">The kitchen</h2>
        {/* The rail the tickets hang from. */}
        <div className="relative z-10 h-3 bg-[#8c97c2]" />
        <div className="wrap grid items-start gap-5 pb-9 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-[repeat(3,minmax(0,280px))_1fr]">
          {/* Other tables are already waiting, so table 7 joins a real queue instead of an empty box. */}
          <div className="overflow-hidden max-sm:order-last">
            <Ticket table={3} status="cooking" lines={[{ name: "Soto Campur", quantity: 1 }, { name: "Milo Ais", quantity: 1 }]} />
          </div>
          <div className="overflow-hidden max-sm:hidden">
            <Ticket table={12} status="new" lines={[{ name: "Soto Daging", quantity: 2 }, { name: "Sirap Bandung", quantity: 2 }]} />
          </div>
          {/* On a phone table 7 comes first, right under the menu that sent it. */}
          <div ref={ticketSlot} className="scroll-mb-4 overflow-hidden empty:hidden">
            {order && (
              <div className="ticket-in">
                <Ticket table={7} status={order.status} lines={order.lines}>
                  <button
                    ref={ticketButton}
                    type="button"
                    onClick={advance}
                    className="mx-4 mb-4 min-h-12 rounded-sm bg-navy px-4 font-bold whitespace-nowrap text-white hover:bg-[#26315f] active:translate-y-px"
                  >
                    {order.status === "new" ? "Mula Masak (start cooking)" : "Dah Siap (ready)"}
                  </button>
                </Ticket>
              </div>
            )}
          </div>
          <div className="flex flex-col justify-between gap-5 pt-6 max-sm:order-last sm:col-span-2 lg:col-span-3 xl:col-span-1 xl:col-start-4 xl:row-start-1 xl:pl-8">
            <div>
              <p className="sign text-[34px]">What if it runs out?</p>
              <p className="mt-2 max-w-[30em] text-mist">
                Add a {LIMITED_DISH} to the order. Then be the owner and mark it as sold out before
                you send.
              </p>
            </div>
            <button
              type="button"
              aria-pressed={soldOut}
              onClick={() => setSoldOut((current) => !current)}
              className="min-h-12 self-start rounded-sm border-2 border-[#8c97c2] px-5 font-semibold hover:border-white active:translate-y-px"
            >
              {LIMITED_DISH}: {soldOut ? "Habis (sold out)" : "Ada (available)"}
            </button>
          </div>
        </div>
      </section>
    </>
  );
}

function Step({
  label,
  onClick,
  off,
  children,
}: {
  label: string;
  onClick: () => void;
  off: boolean;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      // Not "disabled": that would drop keyboard focus the moment a quantity reaches zero.
      aria-disabled={off}
      onClick={off ? undefined : onClick}
      className="size-11 rounded-sm border-2 border-[#6b75a0] text-2xl leading-none font-semibold hover:border-navy hover:bg-[#edf0fa] active:translate-y-px aria-disabled:cursor-not-allowed aria-disabled:border-[#cdd4ea] aria-disabled:bg-transparent aria-disabled:text-[#6b75a0]"
    >
      {children}
    </button>
  );
}

const ticketLook: Record<Status, { colour: string; label: string }> = {
  new: { colour: "bg-new", label: "Baru (new)" },
  cooking: { colour: "bg-cooking", label: "Sedang Masak (cooking)" },
};

function Ticket({
  table,
  status,
  lines,
  children,
}: {
  table: number;
  status: Status;
  lines: Line[];
  children?: React.ReactNode;
}) {
  const look = ticketLook[status];
  return (
    <article className="bg-white text-navy [--ring:var(--color-navy)]">
      <header className={`flex items-end justify-between gap-3 px-4 pt-3 pb-2 transition-colors ${look.colour}`}>
        <h3 className="sign text-[38px] whitespace-nowrap">Meja {table}</h3>
        <p className="pb-0.5 text-right text-[0.9375rem] leading-tight font-bold">{look.label}</p>
      </header>
      <ul className="px-4 py-2.5">
        {lines.map((line) => (
          <li key={line.name} className="flex gap-3">
            <b className="w-8 tabular-nums">{line.quantity} x</b>
            {line.name}
          </li>
        ))}
      </ul>
      {children}
    </article>
  );
}
