"use client";

import { useRef, useState } from "react";
import { RollingAmount, type Direction } from "@/components/rolling-amount";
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
import { recordVisit } from "@/lib/visit";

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
  ready: { title: "Table 7 is ready.", next: "That was a small copy of MenuLokal." },
};

export function OrderDemo({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<Cart>(startingCart);
  const [soldOut, setSoldOut] = useState(false);
  const [triedToSend, setTriedToSend] = useState(false);
  const [rolls, setRolls] = useState<Direction>(null);
  const [cartNews, setCartNews] = useState("");
  const [order, setOrder] = useState<{ status: Status; lines: Line[] } | null>(null);
  const [orderNumber, setOrderNumber] = useState(0);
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
    setRolls(by > 0 ? "up" : "down");
    setCartNews(`${name}: ${next[name]}. Total ${ringgit(cartTotal(next))}.`);
  }

  function isTooSoon() {
    return Date.now() - lastChange.current < 500;
  }

  function toggleSoldOut() {
    setTriedToSend(false);
    setSoldOut(!soldOut);
    // On a phone the menu is above, so bring back the part that shows what happens next.
    if (!soldOut && cart[LIMITED_DISH]) sendButton.current?.scrollIntoView({ block: "nearest" });
  }

  function send() {
    // Ready moves focus here, so a double press on "ready" must not send a new order.
    if (isTooSoon()) return;
    if (isRefused(cart, soldOut)) {
      setTriedToSend(true);
      return;
    }
    setTriedToSend(false);
    setCartNews("");
    lastChange.current = Date.now();
    const lines = cartLines(cart);
    setOrder({ status: "new", lines });
    recordVisit(() => ({ order: lines }));
    setOrderNumber((number) => number + 1);
    showOnBoard("new");
    requestAnimationFrame(() => {
      ticketButton.current?.focus({ preventScroll: true });
      // On a phone the kitchen is below the menu, so bring the new ticket into view.
      ticketSlot.current?.scrollIntoView({ block: "nearest" });
    });
  }

  function advance() {
    // "Start" and "ready" are the same button, so a double click must not skip the cooking.
    if (isTooSoon()) return;
    lastChange.current = Date.now();

    if (order?.status === "new") {
      setOrder({ ...order, status: "cooking" });
      showOnBoard("cooking");
      return;
    }
    if (order?.status !== "cooking") return;
    // The finished ticket stays on the rail until the next order takes its place.
    setOrder({ ...order, status: "ready" });
    setRolls(cartTotal(startingCart) > cartTotal(cart) ? "up" : "down");
    setCart(startingCart);
    showOnBoard("ready");
    requestAnimationFrame(() => sendButton.current?.focus({ preventScroll: true }));
  }

  const total = cartTotal(cart);
  const inKitchen = order !== null && order.status !== "ready";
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
          className={`board-text wrap grid grid-cols-[minmax(0,1fr)] gap-x-10 gap-y-5 pt-5 lg:grid-cols-[minmax(0,1fr)_380px] lg:pt-9 xl:grid-cols-[minmax(0,1fr)_430px] xl:gap-x-14 ${board.now === "idle" ? "text-white [--ring:white]" : "text-navy [--ring:var(--color-navy)]"}`}
        >
          <div className="lg:pb-12">{children}</div>

          <div className="flex flex-col justify-end gap-4">
            {/* Every message shares one space, so the card below never moves when the message changes. */}
            <div className="grid leading-snug">
              {(Object.keys(story) as Board[]).map((name) => (
                <div key={name} aria-hidden="true" className="invisible col-start-1 row-start-1">
                  <Message board={name} />
                </div>
              ))}
              <div role="status" className="col-start-1 row-start-1">
                <Message board={board.now} />
              </div>
            </div>
            <div className="rounded-t-md bg-white px-5 pt-4 pb-5 text-navy [--ring:var(--color-navy)] md:px-6">
              <div className="flex items-end justify-between gap-4 border-b-[3px] border-navy pb-2">
                <h2 className="sign text-[40px]">Meja 7</h2>
                <p className="text-base leading-tight text-[#4a5374]">What the customer sees</p>
              </div>
              <noscript>
                <p className="pt-3 leading-snug">The demos on this page need JavaScript. Everything else works without it.</p>
              </noscript>
              <ul>
                {menu.map((dish) => {
                  const quantity = cart[dish.name] ?? 0;
                  const gone = soldOut && dish.name === LIMITED_DISH;
                  return (
                    <li
                      key={dish.name}
                      className={`grid min-h-14 grid-cols-[1fr_auto] items-center gap-3 border-b border-[#cdd4ea] ${refused && gone ? "outline-3 outline-offset-2 outline-navy" : ""}`}
                    >
                      <span className="leading-tight">
                        <span className={`block w-fit font-semibold ${gone ? "strike" : ""}`}>{dish.name}</span>
                        <span className="text-base text-[#4a5374] tabular-nums">
                          {gone ? "Habis (sold out)" : ringgit(dish.price)}
                        </span>
                      </span>
                      <span className="flex items-center">
                        <Step
                          label={`Remove one ${dish.name}`}
                          onClick={() => change(dish.name, -1)}
                          off={inKitchen || quantity === 0}
                        >
                          −
                        </Step>
                        <span className="w-10 text-center text-xl font-bold tabular-nums">{quantity}</span>
                        <Step
                          label={`Add one ${dish.name}`}
                          onClick={() => change(dish.name, 1)}
                          off={inKitchen || gone || quantity >= 99}
                        >
                          +
                        </Step>
                      </span>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
                <p className="leading-none">
                  <span className="text-base text-[#4a5374]">Jumlah (total)</span>
                  <span className="sign mt-1 block text-[38px] tabular-nums">
                    <RollingAmount text={ringgit(total)} direction={rolls} />
                  </span>
                </p>
                <button
                  ref={sendButton}
                  type="button"
                  onClick={send}
                  onKeyDown={ignoreHeldKey}
                  disabled={total === 0 || inKitchen}
                  className="key min-h-14 scroll-mt-80 rounded-sm bg-navy px-5 text-xl font-bold whitespace-nowrap text-white hover:bg-[#26315f] disabled:bg-[#dfe4f3] disabled:text-[#4a5374]"
                >
                  {inKitchen ? "Order sent" : order ? "Order again" : "Hantar Order"}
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
            <Ticket
              table={3}
              status="cooking"
              lines={[
                { name: "Soto Campur", quantity: 1 },
                { name: "Milo Ais", quantity: 1 },
              ]}
            />
          </div>
          <div className="overflow-hidden max-sm:hidden">
            <Ticket
              table={12}
              status="new"
              lines={[
                { name: "Soto Daging", quantity: 2 },
                { name: "Sirap Bandung", quantity: 2 },
              ]}
            />
          </div>
          {/* On a phone table 7 comes first, right under the menu that sent it. */}
          <div ref={ticketSlot} className="scroll-mb-4 overflow-hidden empty:hidden">
            {order && (
              <div key={orderNumber} className="ticket-prints">
                <Ticket table={7} status={order.status} lines={order.lines}>
                  <div className="flex min-h-16 items-start justify-between gap-4 px-4 pb-4">
                    {order.status === "ready" ? (
                      <>
                        <span className="stamp sign border-4 border-navy px-3 pt-2 pb-1 text-[26px]">Siap</span>
                        <a
                          href="#menulokal"
                          className="after-stamp py-2.5 font-bold underline underline-offset-4 hover:decoration-2"
                        >
                          About MenuLokal
                        </a>
                      </>
                    ) : (
                      <button
                        ref={ticketButton}
                        type="button"
                        onClick={advance}
                        onKeyDown={ignoreHeldKey}
                        className="key min-h-12 rounded-sm bg-navy px-4 font-bold whitespace-nowrap text-white hover:bg-[#26315f]"
                      >
                        {order.status === "new" ? "Mula Masak (start cooking)" : "Dah Siap (ready)"}
                      </button>
                    )}
                  </div>
                </Ticket>
              </div>
            )}
          </div>
          <div className="flex flex-col justify-between gap-5 pt-6 sm:col-span-2 lg:col-span-3 xl:col-span-1 xl:col-start-4 xl:row-start-1 xl:pl-8">
            <div>
              <p className="sign text-[34px]">What if it runs out?</p>
              <p className="mt-2 max-w-[30em] text-mist">
                {!soldOut
                  ? `Add a ${LIMITED_DISH} to the order. Then be the owner and mark it as sold out before you send.`
                  : cart[LIMITED_DISH]
                    ? "Now send the order and see what the kitchen says."
                    : `Now nobody can add a ${LIMITED_DISH}. Mark it as available to try again.`}
              </p>
            </div>
            <button
              type="button"
              aria-pressed={soldOut}
              onClick={toggleSoldOut}
              className="key min-h-12 self-start rounded-sm border-2 border-[#8c97c2] px-5 font-semibold hover:border-white"
            >
              {LIMITED_DISH}: {soldOut ? "Habis (sold out)" : "Ada (available)"}
            </button>
          </div>
        </div>
      </section>
    </>
  );
}

// Holding Enter would otherwise press the button again and again.
function ignoreHeldKey(event: React.KeyboardEvent) {
  if (event.repeat) event.preventDefault();
}

function Message({ board }: { board: Board }) {
  return (
    <>
      <strong className="block text-[1.375rem] font-extrabold lg:text-[1.625rem]">{story[board].title}</strong>
      {story[board].next}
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
      className="key size-11 rounded-sm border-2 border-[#6b75a0] text-2xl leading-none font-semibold hover:border-navy hover:bg-[#edf0fa] aria-disabled:cursor-not-allowed aria-disabled:border-[#cdd4ea] aria-disabled:bg-transparent aria-disabled:text-[#6b75a0]"
    >
      {children}
    </button>
  );
}

const ticketLook: Record<Status, { colour: string; label: string }> = {
  new: { colour: "bg-new", label: "Baru (new)" },
  cooking: { colour: "bg-cooking", label: "Sedang Masak (cooking)" },
  ready: { colour: "bg-ready", label: "Siap (ready)" },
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
      <header className={`flex min-h-15 items-end justify-between gap-3 px-4 pt-3 pb-2 ${look.colour}`}>
        <h3 className="sign text-[38px] whitespace-nowrap">Meja {table}</h3>
        <p className="pb-0.5 text-right text-[0.9375rem] leading-tight font-bold">{look.label}</p>
      </header>
      <ul className="px-4 py-2.5">
        {lines.map((line) => (
          <li key={line.name} className="flex gap-3">
            <b className="min-w-8 whitespace-nowrap tabular-nums">{line.quantity} x</b>
            {line.name}
          </li>
        ))}
      </ul>
      {children}
    </article>
  );
}
