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
import { ThemeButton } from "./theme-button";

const MoodContext = createContext<(mood: Mood | null) => void>(() => {});

// Lets a demo inside an answer change my expression. null gives the usual one back.
export const useMood = () => useContext(MoodContext);

const VISITED = "answerchange";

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

export function Ask({
  intro,
  tiles,
  sections,
}: {
  intro: ReactNode;
  tiles: ReactNode;
  sections: Record<string, ReactNode>;
}) {
  const open = useSyncExternalStore(subscribe, openAnswer, () => "");
  const [typed, setTyped] = useState("");
  const [asked, setAsked] = useState("");
  const [focused, setFocused] = useState(false);
  const [demoMood, setDemoMood] = useState<Mood | null>(null);
  const title = useRef<HTMLHeadingElement>(null);

  const answer = answers.find(({ id }) => id === open);
  const mood: Mood = demoMood ?? (focused && typed ? "listen" : (answer?.mood ?? "idle"));

  // The browser's Back button changes the answer without show(), so tidy up here too.
  useEffect(() => {
    const reset = () => setDemoMood(null);
    window.addEventListener("popstate", reset);
    return () => window.removeEventListener("popstate", reset);
  }, []);

  function show(id: string, question = "") {
    const change = () => {
      flushSync(() => {
        setTyped("");
        setAsked(question);
        setDemoMood(null);
        if (id !== openAnswer()) window.history.pushState(null, "", id ? `#${id}` : window.location.pathname);
        window.dispatchEvent(new Event(VISITED));
      });
      window.scrollTo({ top: 0, behavior: "instant" });
      title.current?.focus({ preventScroll: true });
    };
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (still || !("startViewTransition" in document)) change();
    else document.startViewTransition(change).ready.catch(() => {});
  }

  // Links to an answer are ordinary links. This only makes the change smooth.
  function follow(event: MouseEvent<HTMLDivElement>) {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    )
      return;
    const href = (event.target as Element).closest("a")?.getAttribute("href");
    if (!href?.startsWith("#")) return;
    const id = href.slice(1);
    if (id && !answers.some((answer) => answer.id === id)) return;
    event.preventDefault();
    show(id);
  }

  const box = (
    <QuestionBox
      typed={typed}
      setTyped={setTyped}
      setFocused={setFocused}
      above={open !== ""}
      onAsk={(id, question) => show(id, question)}
    />
  );

  return (
    <MoodContext value={setDemoMood}>
      <div onClick={follow} className="flex min-h-dvh flex-col">
        <header className="mx-auto flex min-h-18 w-full max-w-[1240px] items-center justify-between gap-x-4 px-5 md:px-8">
          <a href="#" className="py-2.5 text-lg font-semibold whitespace-nowrap underline-offset-[6px] hover:underline">
            Akhmar Rashid
          </a>
          <nav aria-label="Main" className="flex items-center gap-x-1">
            {open !== "" &&
              mainAnswers.map(({ id }) => (
                <a
                  key={id}
                  href={`#${id}`}
                  aria-current={id === open ? "page" : undefined}
                  className="rounded-sm px-3 py-2.5 font-medium underline-offset-[6px] hover:underline aria-[current]:underline aria-[current]:decoration-2 max-lg:hidden"
                >
                  {NAV[id]}
                </a>
              ))}
            <a href="/resume.pdf" className="rounded-sm px-3 py-2.5 font-medium underline-offset-[6px] hover:underline">
              Resume
            </a>
            <ThemeButton />
          </nav>
        </header>

        {open === "" ? (
          <main id="main" className="flex flex-1 flex-col items-center px-5 pb-8">
            {intro}
            <div className="counter relative mt-auto w-full max-w-[680px] pt-[min(20dvh,170px)] md:pt-[min(38dvh,330px)]">
              <Character
                mood={mood}
                className="me absolute top-0 left-1/2 size-[calc(min(20dvh,170px)+10px)] -translate-x-1/2 md:size-[calc(min(38dvh,330px)+14px)]"
              />
              {box}
            </div>
            <div className="mb-auto w-full">{tiles}</div>
          </main>
        ) : (
          <>
            <main id="main" className="mx-auto w-full max-w-[1240px] flex-1 px-5 pt-8 pb-20 md:px-8 md:pt-14">
              {/* I stand behind the first panel of the answer, so I never cover what someone is reading. */}
              <div className="flex items-end justify-between gap-4">
                <div className="pb-8 md:pb-12">
                  <h1
                    ref={title}
                    tabIndex={-1}
                    className="headline max-w-[16em] text-[clamp(34px,4.6vw,60px)] wrap-anywhere outline-none"
                  >
                    {asked && (open === NICE_TRY || open === NOT_WRITTEN) ? `“${asked}”` : answer?.question}
                  </h1>
                  {answer?.text && (
                    <div className="mt-4 max-w-[30em] text-lg leading-snug md:mt-5 md:text-2xl md:leading-snug">
                      <p>{answer.text}</p>
                      {answer.link && (
                        <a
                          href={answer.link.href}
                          className="key mt-8 inline-flex min-h-13 items-center rounded-md bg-blue px-6 text-lg font-semibold text-white underline-offset-4 hover:underline"
                        >
                          {answer.link.label}
                        </a>
                      )}
                    </div>
                  )}
                </div>
                <Character mood={mood} className={`me size-28 shrink-0 md:size-52 ${WITHOUT_ME[open] ?? ""}`} />
              </div>
              {Object.entries(sections).map(([id, section]) => (
                <div key={id} hidden={id !== open}>
                  {section}
                </div>
              ))}
              <NextQuestions open={open} />
            </main>
            <div className="pointer-events-none sticky bottom-0 z-20 px-5 pb-4 md:pb-6">
              <div className="counter relative mx-auto w-full max-w-[680px]">{box}</div>
            </div>
          </>
        )}
        {open === "" && (
          // Without JavaScript, and for search engines, the answers are simply listed under the box.
          <div className="answers-below mx-auto w-full max-w-[1240px] px-5 md:px-8">
            {mainAnswers.map(({ id, question }) => (
              <section key={id} id={id} className="py-16">
                <h2 className="headline mb-8 text-4xl">{question}</h2>
                {sections[id]}
              </section>
            ))}
          </div>
        )}
      </div>
    </MoodContext>
  );
}

// Two answers show me themselves: a photo in About, and next to the server on a phone in the demo.
const WITHOUT_ME: Record<string, string> = { about: "hidden", cheat: "max-lg:hidden" };

const NAV: Record<string, string> = {
  work: "Work",
  cheat: "Cheat my app",
  security: "Security",
  about: "About",
  hire: "Contact",
};

function NextQuestions({ open }: { open: string }) {
  const index = mainAnswers.findIndex(({ id }) => id === open);
  const next = [1, 2].map((step) => mainAnswers[(index + step + mainAnswers.length) % mainAnswers.length]);
  return (
    <nav aria-label="More questions" className="mt-16 flex flex-wrap gap-3 md:mt-20">
      {next.map(({ id, question }) => (
        <a
          key={id}
          href={`#${id}`}
          className="key inline-flex min-h-12 items-center rounded-md bg-panel px-5 text-lg font-medium underline-offset-4 hover:underline"
        >
          {question}
        </a>
      ))}
    </nav>
  );
}

function QuestionBox({
  typed,
  setTyped,
  setFocused,
  above,
  onAsk,
}: {
  typed: string;
  setTyped: (text: string) => void;
  setFocused: (focused: boolean) => void;
  above: boolean;
  onAsk: (id: string, question: string) => void;
}) {
  const [listOpen, setListOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const input = useRef<HTMLInputElement>(null);
  const list = useId();
  const options = listOpen ? suggest(typed) : [];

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
    <form onSubmit={submit} className="box pointer-events-auto relative z-20">
      <label htmlFor="question" className="sr-only">
        Ask me a question
      </label>
      <div className="flex items-center gap-2 rounded-xl border border-line bg-box p-2 shadow-[0_10px_30px_-12px_rgb(14_22_56/0.28)] focus-within:border-ink">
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
          placeholder="Ask me anything"
          value={typed}
          onFocus={() => {
            setFocused(true);
            setListOpen(true);
          }}
          onBlur={() => {
            setFocused(false);
            setListOpen(false);
            setActive(-1);
          }}
          onChange={(event) => {
            setTyped(event.target.value);
            setListOpen(true);
            setActive(-1);
          }}
          onKeyDown={onKeyDown}
          className="min-h-12 w-full min-w-0 bg-transparent px-3 text-xl outline-none placeholder:text-muted md:px-4"
        />
        <button
          type="submit"
          className="key min-h-12 shrink-0 rounded-md bg-blue px-5 text-lg font-semibold text-white underline-offset-4 hover:underline"
        >
          Ask
        </button>
      </div>
      <ul
        id={list}
        role="listbox"
        aria-label="Questions I have answered"
        hidden={options.length === 0}
        className={`absolute inset-x-0 z-30 overflow-hidden rounded-xl border border-line bg-box p-2 shadow-[0_18px_40px_-14px_rgb(14_22_56/0.35)] ${above ? "bottom-[calc(100%+8px)]" : "top-[calc(100%+8px)]"}`}
      >
        {options.map(({ id, question }, index) => (
          <li
            key={id}
            id={`${list}-${id}`}
            role="option"
            aria-selected={index === active}
            // Keeps the box focused, so its blur doesn't close the list before the click lands.
            onPointerDown={(event) => event.preventDefault()}
            onClick={() => choose(id)}
            className="flex min-h-12 cursor-pointer items-center rounded-md px-3 text-lg hover:bg-panel aria-selected:bg-panel md:px-4"
          >
            {question}
          </li>
        ))}
      </ul>
    </form>
  );
}
