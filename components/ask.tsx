"use client";

import {
  createContext,
  type FormEvent,
  type KeyboardEvent,
  type MouseEvent,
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
import { Character } from "./character";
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
  const title = useRef<HTMLHeadingElement>(null);
  const latest = useRef<ViewTransition>(null);

  const main = mainAnswers.find(({ id }) => id === open);
  const answer = answers.find(({ id }) => id === open);
  const mood: Mood = demoMood ?? answer?.mood ?? "smile";

  // Tabs, bookmarks and the history list show which answer is open.
  useEffect(() => {
    document.title = main
      ? `${main.name} | Akhmar Rashid`
      : answer
        ? `${answer.question} | Akhmar Rashid`
        : "Akhmar Rashid, full-stack developer in Johor";
  }, [main, answer]);

  // The browser's Back button changes the answer without show(), so tidy up here too.
  useEffect(() => {
    const reset = () => {
      setDemoMood(null);
      requestAnimationFrame(() => title.current?.focus({ preventScroll: true }));
    };
    window.addEventListener("popstate", reset);
    return () => window.removeEventListener("popstate", reset);
  }, []);

  function show(id: string, question = "") {
    const from = openAnswer();
    const change = () => {
      flushSync(() => {
        setTyped("");
        setAsked(question);
        setDemoMood(null);
        if (id !== from) window.history.pushState(null, "", id ? `#${id}` : window.location.pathname);
        window.dispatchEvent(new Event(VISITED));
      });
      window.scrollTo({ top: 0, behavior: "instant" });
      title.current?.focus({ preventScroll: true });
    };
    // The entrance belongs to the first visit only.
    document.documentElement.dataset.arrived = "";
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (still || !("startViewTransition" in document)) {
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

  const box = <QuestionBox typed={typed} setTyped={setTyped} onAsk={show} />;

  return (
    <MoodContext value={setDemoMood}>
      <div onClick={follow} className="flex min-h-dvh flex-col">
        <header className="bar glass sticky top-0 z-30">
          <div className="mx-auto flex h-12 w-full max-w-[1024px] items-center justify-between px-5 text-sm">
            <a href="#" className="-mx-2 flex h-11 items-center px-2 font-semibold whitespace-nowrap">
              Akhmar Rashid
            </a>
            <nav aria-label="Main" className="flex items-center gap-x-3">
              {mainAnswers.map(({ id, name }) => (
                <a
                  key={id}
                  href={`#${id}`}
                  aria-current={id === open ? "page" : undefined}
                  className="flex h-11 items-center px-2 text-ink/80 transition-colors hover:text-ink aria-[current]:font-semibold aria-[current]:text-ink max-md:hidden"
                >
                  {name}
                </a>
              ))}
              <a
                href="/resume.pdf"
                className="flex h-11 items-center px-2 text-ink/80 transition-colors hover:text-ink"
              >
                Resume
              </a>
              <ThemeButton />
            </nav>
          </div>
        </header>

        {open === "" ? (
          <main id="main" className="flex flex-1 flex-col items-center justify-center px-5 pt-5 pb-8 md:pt-6 md:pb-10">
            {intro}
            <div className="counter mt-3 flex w-full max-w-[600px] flex-col items-center md:mt-5">
              {/* I lean on the question box, so the picture's cut edge is never seen. */}
              <Character
                mood="hello"
                className="arrive-me me -mb-1 aspect-[391/369] h-[min(19dvh,150px)] md:h-[min(27dvh,250px)]"
              />
              {box}
            </div>
            <div className="mt-6 w-full md:mt-8">{widgets}</div>
          </main>
        ) : (
          <>
            <main id="main" className="mx-auto w-full max-w-[1024px] flex-1 px-5 pt-8 pb-12 md:pt-12 md:pb-20">
              {main ? (
                <>
                  <header className="text-center">
                    <Character mood={mood} className="me mx-auto size-24 md:size-32" />
                    <h1 ref={title} tabIndex={-1} className="headline mt-3 text-[clamp(40px,7vw,80px)] outline-none">
                      {main.title}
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
                    <p className="pop rounded-[24px] rounded-bl-md bg-fill px-5 py-3 text-xl leading-snug md:text-2xl md:leading-snug">
                      {answer?.text}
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
            <div className="mx-auto w-full max-w-[1024px] px-5 pb-12 md:pb-16">
              <div className="counter mx-auto max-w-[600px]">{box}</div>
              {/* On a wide screen the bar already has these five. */}
              <div className={`mt-8 md:mt-10 ${main ? "md:hidden" : ""}`}>{widgets}</div>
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
  onAsk: (id: string, question: string) => void;
}) {
  const [listOpen, setListOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const [space, setSpace] = useState({ up: false, height: 320 });
  const input = useRef<HTMLInputElement>(null);
  const activeOption = useRef<HTMLLIElement>(null);
  const list = useId();
  const options = listOpen ? suggest(typed) : [];

  // The suggestions open where there is more room, which on a phone depends on its keyboard.
  useEffect(() => {
    if (!listOpen) return;
    const measure = () => {
      if (!input.current) return;
      const box = input.current.getBoundingClientRect();
      const below = (window.visualViewport?.height ?? window.innerHeight) - box.bottom - 24;
      const above = box.top - 48 - 24;
      const up = below < 220 && above > below;
      setSpace({ up, height: Math.max(up ? above : below, 96) });
    };
    measure();
    window.visualViewport?.addEventListener("resize", measure);
    window.addEventListener("scroll", measure, { passive: true });
    return () => {
      window.visualViewport?.removeEventListener("resize", measure);
      window.removeEventListener("scroll", measure);
    };
  }, [listOpen]);

  useEffect(() => {
    activeOption.current?.scrollIntoView({ block: "nearest", behavior: "instant" });
  }, [active]);

  function choose(id: string) {
    setListOpen(false);
    setActive(-1);
    input.current?.blur();
    onAsk(id, typed.trim());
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
      <div className="flex items-center rounded-full border border-line/70 py-1.5 pr-1.5 pl-6 shadow-[0_8px_30px_rgb(0_0_0/0.1)] focus-within:outline-3 focus-within:outline-offset-1 focus-within:outline-link bg-tile">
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
          className="h-11 w-full min-w-0 bg-transparent text-[1.1875rem] outline-none placeholder:text-muted"
        />
        <button
          type="submit"
          aria-label="Ask"
          className="key grid size-11 shrink-0 place-items-center rounded-full bg-blue text-white"
        >
          <Icon name="up" className="size-5.5" />
        </button>
      </div>
      <ul
        id={list}
        role="listbox"
        aria-label="Questions I’ve answered"
        hidden={options.length === 0}
        style={{ maxHeight: space.height }}
        className={`unfold absolute inset-x-0 z-30 overflow-y-auto overscroll-contain rounded-[24px] border border-line/70 bg-tile p-2 shadow-[0_16px_48px_rgb(0_0_0/0.18)] ${space.up ? "origin-bottom bottom-[calc(100%+10px)]" : "origin-top top-[calc(100%+10px)]"}`}
      >
        {options.map(({ id, question }, index) => (
          <li
            key={id}
            id={`${list}-${id}`}
            ref={index === active ? activeOption : undefined}
            role="option"
            aria-selected={index === active}
            // Keeps the box focused, so its blur doesn't close the list before the click lands.
            onPointerDown={(event) => event.preventDefault()}
            onClick={() => choose(id)}
            className="flex min-h-11 cursor-pointer items-center rounded-2xl px-4 hover:bg-fill aria-selected:bg-fill"
          >
            {question}
          </li>
        ))}
      </ul>
    </form>
  );
}
