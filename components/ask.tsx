"use client";

import {
  createContext,
  type CSSProperties,
  type FormEvent,
  Fragment,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
  type ReactNode,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { flushSync } from "react-dom";
import { answers, ask, mainAnswers, type Mood, NICE_TRY, NOT_WRITTEN, suggest } from "@/lib/answers";
import { Character, loadFaces } from "./character";
import { GlassNav } from "./glass-nav";
import { NameButton } from "./name-button";
import { Icon } from "./icon";
import { ThemeButton } from "./theme-button";

const MoodContext = createContext<(mood: Mood | null) => void>(() => {});

// Lets a demo inside an answer change my expression. null gives the usual one back.
export const useMood = () => useContext(MoodContext);

// Sent when the open answer changes without the browser's Back or Forward button.
export const VISITED = "answerchange";

function subscribe(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  window.addEventListener("hashchange", onChange);
  window.addEventListener(VISITED, onChange);
  return () => {
    window.removeEventListener("popstate", onChange);
    window.removeEventListener("hashchange", onChange);
    window.removeEventListener(VISITED, onChange);
  };
}

// The open answer is the part of the address after #, so every answer can be linked to and Back works.
function openAnswer() {
  const id = window.location.hash.slice(1);
  return answers.some((answer) => answer.id === id) ? id : "";
}

function iconInView(id: string) {
  const icon = document.querySelector<HTMLElement>(`.app[href="#${id}"] .app-tile`);
  const { top = 0, bottom = 0 } = icon?.getBoundingClientRect() ?? {};
  return bottom > 0 && top < window.innerHeight ? icon : null;
}

// Marks the one element that grows or shrinks in the next change. Two at once would cancel it.
function grow(element: HTMLElement | null) {
  document.querySelectorAll("[data-grow]").forEach((marked) => marked.removeAttribute("data-grow"));
  element?.setAttribute("data-grow", "");
}

// A finger means a keyboard slides over the page, and the browser scrolls to make room for it.
const byTouch = () => window.matchMedia("(pointer: coarse)").matches;

export function Ask({
  intro,
  widgets,
  sections,
}: {
  intro: ReactNode;
  widgets: ReactNode;
  sections: Record<string, ReactNode>;
}) {
  const open = useSyncExternalStore(subscribe, openAnswer, () => "");
  const [typed, setTyped] = useState("");
  const [asked, setAsked] = useState("");
  const [demoMood, setDemoMood] = useState<Mood | null>(null);
  // On the first screen, the face I make for whatever is being pointed at.
  const [glance, setGlance] = useState<Mood | null>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const latest = useRef<ViewTransition>(null);

  const main = mainAnswers.find(({ id }) => id === open);
  const answer = answers.find(({ id }) => id === open);
  const mood: Mood = demoMood ?? answer?.mood ?? "smile";
  const greeting: Mood = typed.trim() ? "idea" : (glance ?? "hello");

  // Tabs, bookmarks and the history list show which answer is open.
  useEffect(() => {
    document.title = main
      ? `${main.name} | Akhmar Rashid`
      : answer
        ? `${answer.question} | Akhmar Rashid`
        : "Akhmar Rashid, full-stack developer in Johor";
  }, [main, answer]);

  // After the first screen has had its turn.
  useEffect(() => {
    const later = setTimeout(() => {
      loadFaces();
      document.documentElement.dataset.arrived = "";
    }, 1500);
    return () => clearTimeout(later);
  }, []);

  // The browser's Back button changes the answer without show(), so tidy up here too.
  useEffect(() => {
    const reset = () => {
      setDemoMood(null);
      requestAnimationFrame(() => title.current?.focus({ preventScroll: true }));
    };
    window.addEventListener("popstate", reset);
    return () => window.removeEventListener("popstate", reset);
  }, []);

  function show(id: string, question = "", keyboard = false) {
    const from = openAnswer();
    const change = () => {
      flushSync(() => {
        setTyped("");
        setAsked(question);
        setDemoMood(null);
        setGlance(null);
        if (id !== from) window.history.pushState(null, "", id ? `#${id}` : window.location.pathname);
        window.dispatchEvent(new Event(VISITED));
      });
      window.scrollTo({ top: 0, behavior: "instant" });
      title.current?.focus({ preventScroll: true });
    };
    // The entrance belongs to the first visit only.
    document.documentElement.dataset.arrived = "";
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // While a phone's keyboard closes, the page is already moving. A second movement would pile old and new on top of
    // each other, so the answer simply pops in.
    if (still || keyboard || !("startViewTransition" in document)) {
      change();
      return;
    }

    // An answer opens out of its icon, and closes back into it, like an app on an iPhone.
    const page = () => document.getElementById("main");
    const before = id === from ? null : id ? iconInView(id) : page();
    grow(before);
    const transition = document.startViewTransition(() => {
      grow(null);
      change();
      if (before) grow(id ? page() : iconInView(from));
    });
    latest.current = transition;
    transition.ready.catch(() => {});
    transition.finished.finally(() => {
      if (latest.current === transition) grow(null);
    });
  }

  // Links to an answer are ordinary links. This only makes the change smooth.
  function follow(event: MouseEvent<HTMLDivElement>) {
    if (event.defaultPrevented || event.button !== 0) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const href = (event.target as Element).closest("a")?.getAttribute("href");
    if (!href?.startsWith("#")) return;
    const id = href.slice(1);
    if (id && !answers.some((answer) => answer.id === id)) return;
    event.preventDefault();
    show(id);
  }

  // I look towards the mouse, and make a face for the icon under it. A finger has nothing to point with, so it's left out.
  function look(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== "mouse" || !("arrived" in document.documentElement.dataset)) return;
    const me = event.currentTarget.querySelector<HTMLElement>(".home-me");
    if (me) {
      const { left, top, width, height } = me.getBoundingClientRect();
      me.style.setProperty("--look-x", ((event.clientX - left - width / 2) / window.innerWidth).toFixed(3));
      me.style.setProperty("--look-y", ((event.clientY - top - height / 2) / window.innerHeight).toFixed(3));
    }
    const id = (event.target as Element).closest(".app")?.getAttribute("href")?.slice(1);
    setGlance(id ? (answers.find((answer) => answer.id === id)?.mood ?? "smile") : null);
  }

  function lookAhead(event: PointerEvent<HTMLElement>) {
    const me = event.currentTarget.querySelector<HTMLElement>(".home-me");
    me?.style.removeProperty("--look-x");
    me?.style.removeProperty("--look-y");
    setGlance(null);
  }

  const box = <QuestionBox typed={typed} setTyped={setTyped} onAsk={show} />;

  return (
    <MoodContext value={setDemoMood}>
      <div onClick={follow} className="flex min-h-dvh flex-col">
        {/* Three pieces of glass float above the page. Only they take presses, the gaps between them don't. */}
        <header className="bar pointer-events-none sticky top-0 z-30">
          <div className="relative mx-auto grid h-16 w-full max-w-[1064px] grid-cols-[auto_1fr_auto] items-center md:grid-cols-[1fr_auto_1fr] px-3 *:pointer-events-auto md:px-5">
            <NameButton open={open} />
            {/* The first screen has the icons, so the menu only appears once you leave it. */}
            {open !== "" && <GlassNav kind="top" open={open} />}
            <ThemeButton />
          </div>
        </header>
        {/* The same menu for a phone, at the bottom. */}
        {open !== "" && <GlassNav kind="tabs" open={open} />}

        {open === "" ? (
          // One column, read top to bottom: who (me and the headline), then what to do (ask, or pick).
          <main
            id="main"
            onPointerMove={look}
            onPointerLeave={lookAhead}
            className="home flex flex-1 flex-col items-center justify-center"
          >
            <Character mood={greeting} className="arrive-me me home-me" />
            {intro}
            <div className="counter home-ask">{box}</div>
            <div className="home-apps">{widgets}</div>
          </main>
        ) : (
          <>
            <main id="main" className="mx-auto w-full max-w-[1024px] flex-1 px-5 pt-8 pb-12 md:pt-12 md:pb-20">
              {main ? (
                <>
                  <header className="text-center">
                    <Character mood={mood} className="me mx-auto size-24 md:size-32" />
                    {/* The key replays the words for each answer. */}
                    <h1
                      key={main.id}
                      ref={title}
                      tabIndex={-1}
                      className="headline mt-3 text-[clamp(40px,7vw,80px)] outline-none"
                    >
                      {main.title.split(" ").map((word, index) => (
                        <Fragment key={index}>
                          {index > 0 && " "}
                          <span className="word" style={{ "--n": index } as CSSProperties}>
                            {word}
                          </span>
                        </Fragment>
                      ))}
                    </h1>
                    <p className="mx-auto mt-3 max-w-[30em] text-xl leading-snug text-balance text-muted md:mt-4 md:text-2xl md:leading-snug">
                      {main.text}
                    </p>
                  </header>
                  <div className="mt-9 md:mt-14">
                    {Object.entries(sections).map(([id, section]) => (
                      <div key={id} hidden={id !== open}>
                        {section}
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                <div className="mx-auto max-w-[600px] py-6 md:py-14">
                  <h1
                    ref={title}
                    tabIndex={-1}
                    className="pop ml-auto w-fit max-w-[85%] rounded-[24px] rounded-br-md bg-blue px-5 py-3 text-xl leading-snug font-normal wrap-anywhere text-white outline-none md:text-2xl md:leading-snug"
                  >
                    {asked && (open === NICE_TRY || open === NOT_WRITTEN) ? asked : answer?.question}
                  </h1>
                  <div className="mt-5 flex items-end gap-3">
                    <Character mood={mood} className="me size-16 shrink-0 md:size-20" />
                    <p
                      key={open}
                      className="pop reply relative rounded-[24px] rounded-bl-md bg-fill px-5 py-3 text-xl leading-snug md:text-2xl md:leading-snug"
                    >
                      <span aria-hidden="true" className="reply-dots">
                        <i />
                        <i />
                        <i />
                      </span>
                      <span className="reply-text">{answer?.text}</span>
                    </p>
                  </div>
                  {answer?.link && (
                    <a
                      href={answer.link.href}
                      className="key mt-7 ml-19 inline-flex min-h-11 items-center rounded-full bg-blue px-5.5 font-medium text-white md:ml-23"
                    >
                      {answer.link.label}
                    </a>
                  )}
                </div>
              )}
            </main>
            <div className="mx-auto w-full max-w-[1024px] px-5 pb-28 md:pb-16">
              <div className="counter mx-auto max-w-[600px]">{box}</div>
            </div>
          </>
        )}
        {open === "" && (
          // Without JavaScript, and for search engines, the answers are simply listed under the widgets.
          <div className="answers-below mx-auto w-full max-w-[1024px] px-5">
            {mainAnswers.map(({ id, title, text }) => (
              <section key={id} id={id} className="py-16">
                <h2 className="headline text-center text-5xl">{title}</h2>
                <p className="mx-auto mt-3 mb-10 max-w-[30em] text-center text-xl text-balance text-muted">{text}</p>
                {sections[id]}
              </section>
            ))}
          </div>
        )}
      </div>
    </MoodContext>
  );
}

function QuestionBox({
  typed,
  setTyped,
  onAsk,
}: {
  typed: string;
  setTyped: (text: string) => void;
  onAsk: (id: string, question: string, keyboard: boolean) => void;
}) {
  const [listOpen, setListOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const [space, setSpace] = useState<{ up: boolean; height: number } | null>(null);
  const input = useRef<HTMLInputElement>(null);
  const activeOption = useRef<HTMLLIElement>(null);
  const list = useId();
  const options = listOpen && space ? suggest(typed) : [];

  // The suggestions open where there is more room. On a phone that is only known once the keyboard is up and the page
  // has stopped moving, so they wait for that instead of opening on one side and jumping to the other.
  useEffect(() => {
    if (!listOpen) return;
    const measure = () => {
      if (!input.current) return;
      const box = input.current.getBoundingClientRect();
      const below = (window.visualViewport?.height ?? window.innerHeight) - box.bottom - 24;
      const bar = document.querySelector(".bar")?.getBoundingClientRect().bottom ?? 0;
      const above = box.top - Math.max(bar, 0) - 24;
      const up = below < 220 && above > below;
      setSpace({ up, height: Math.max(up ? above : below, 96) });
    };
    let settled: ReturnType<typeof setTimeout>;
    // An iPhone reports the keyboard first and scrolls the box above it up to 400 ms later. The scroll comes last.
    const moved = (event?: Event) => {
      clearTimeout(settled);
      settled = setTimeout(measure, !byTouch() ? 0 : event?.type === "scroll" ? 150 : 450);
    };
    moved();
    window.visualViewport?.addEventListener("resize", moved);
    window.addEventListener("scroll", moved, { passive: true });
    return () => {
      clearTimeout(settled);
      window.visualViewport?.removeEventListener("resize", moved);
      window.removeEventListener("scroll", moved);
      setSpace(null);
    };
  }, [listOpen]);

  useEffect(() => {
    activeOption.current?.scrollIntoView({ block: "nearest", behavior: "instant" });
  }, [active]);

  function choose(id: string) {
    setListOpen(false);
    setActive(-1);
    input.current?.blur();
    onAsk(id, typed.trim(), byTouch());
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    if (options[active]) choose(options[active].id);
    else if (typed.trim()) choose(ask(typed));
    else input.current?.focus();
  }

  function onKeyDown(event: KeyboardEvent) {
    if (event.key === "Escape") {
      setListOpen(false);
      setActive(-1);
    } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      setListOpen(true);
      const count = suggest(typed).length;
      const step = event.key === "ArrowDown" ? 1 : -1;
      // -1 is the box itself, so the arrows go through it and round again.
      if (count) setActive(((active + 1 + step + count + 1) % (count + 1)) - 1);
    }
  }

  return (
    <form onSubmit={submit} className="box relative z-20 w-full">
      <label htmlFor="question" className="sr-only">
        Ask me a question
      </label>
      <div className="glass relative flex items-center rounded-full py-1.5 pr-1.5 pl-6 max-[359px]:pl-4 focus-within:outline-3 focus-within:outline-offset-1 focus-within:outline-link">
        <input
          ref={input}
          id="question"
          type="text"
          role="combobox"
          aria-expanded={options.length > 0}
          aria-controls={list}
          aria-autocomplete="list"
          aria-activedescendant={options[active] ? `${list}-${options[active].id}` : undefined}
          autoComplete="off"
          // An iPhone's correction bubble would stay floating over the answer.
          autoCorrect="off"
          spellCheck={false}
          enterKeyHint="go"
          maxLength={120}
          placeholder="Ask about me or my work"
          value={typed}
          onFocus={() => setListOpen(true)}
          onBlur={() => {
            setListOpen(false);
            setActive(-1);
          }}
          onChange={(event) => {
            setTyped(event.target.value);
            setListOpen(true);
            setActive(-1);
          }}
          onKeyDown={onKeyDown}
          className="h-11 w-full min-w-0 bg-transparent text-[1.1875rem] max-[359px]:text-[1.0625rem] outline-none placeholder:text-muted"
        />
        <button
          type="submit"
          aria-label="Ask"
          // Grey until there is something to send, so it doesn't compete with the icon to start from.
          className={`key grid size-11 shrink-0 place-items-center rounded-full transition-colors ${typed.trim() ? "bg-blue text-white" : "bg-fill text-muted"}`}
        >
          <Icon name="up" className="size-5.5" />
        </button>
      </div>
      <ul
        id={list}
        role="listbox"
        aria-label="Questions I’ve answered"
        hidden={options.length === 0}
        style={{ maxHeight: space?.height }}
        className={`unfold absolute inset-x-0 z-30 overflow-y-auto overscroll-contain glass glass-thick rounded-[24px] p-2 ${space?.up ? "origin-bottom bottom-[calc(100%+10px)]" : "origin-top top-[calc(100%+10px)]"}`}
      >
        {options.map(({ id, question }, index) => (
          <li
            key={id}
            id={`${list}-${id}`}
            ref={index === active ? activeOption : undefined}
            role="option"
            aria-selected={index === active}
            // Keeps the box focused, so its blur doesn't close the list before the click lands. It has to be the mouse
            // event: stopping the pointer event does this on a computer, but not on an iPhone.
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => choose(id)}
            className="flex min-h-11 cursor-pointer items-center rounded-2xl px-4 hover:bg-lens aria-selected:bg-lens"
          >
            {question}
          </li>
        ))}
      </ul>
    </form>
  );
}
