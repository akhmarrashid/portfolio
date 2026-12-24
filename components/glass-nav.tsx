"use client";

import { type PointerEvent, useEffect, useLayoutEffect, useRef } from "react";
import { mainAnswers } from "@/lib/answers";
import { AppGlyph } from "./app-icon";
import { useRefraction } from "./refraction";

const DRAG = 8; // pixels before a press counts as a slide

/*
  The five answers as a glass bar. "top" sits in the header of a wide screen, "tabs" floats at the bottom of a phone.
  A lens marks the open answer. It glides to the next one, and on the tabs it can be slid there with a finger.
*/
export function GlassNav({ kind, open }: { kind: "top" | "tabs"; open: string }) {
  const bar = useRef<HTMLElement>(null);
  const lens = useRef<HTMLSpanElement>(null);
  const shown = useRef(false);
  const press = useRef<{ x: number; sliding: boolean } | null>(null);
  const tabs = kind === "tabs";
  useRefraction(bar);

  function moveLens(link: HTMLElement | null | undefined) {
    if (!lens.current) return;
    lens.current.dataset.shown = String(Boolean(link));
    if (!link) return;
    lens.current.style.translate = `${link.offsetLeft}px`;
    lens.current.style.width = `${link.offsetWidth}px`;
  }

  const current = () => bar.current?.querySelector<HTMLElement>("[aria-current]");

  useLayoutEffect(() => {
    const link = current();
    // The first time, it appears in place instead of sliding in from the edge.
    if (lens.current && !shown.current) {
      lens.current.style.transition = "none";
      moveLens(link);
      void lens.current.offsetWidth;
      lens.current.style.transition = "";
    } else {
      moveLens(link);
      if (link && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        // Like a drop of water, it stretches while it travels.
        lens.current?.animate([{ scale: "1" }, { scale: "1.14 1.1", offset: 0.35 }, { scale: "1" }], {
          duration: 480,
          easing: "ease-out",
        });
      }
    }
    shown.current = Boolean(link);
  }, [open]);

  // The names change width when the font arrives or the screen turns.
  useEffect(() => {
    if (!bar.current) return;
    const watch = new ResizeObserver(() => {
      if (!press.current?.sliding) moveLens(current());
    });
    watch.observe(bar.current);
    return () => watch.disconnect();
  }, []);

  // Scrolling down shrinks the tabs to give the page more room. Scrolling up brings the names back.
  useEffect(() => {
    if (!tabs) return;
    let last = window.scrollY;
    const onScroll = () => {
      const now = window.scrollY;
      if (Math.abs(now - last) < 6) return;
      const atEnd = now + window.innerHeight > document.documentElement.scrollHeight - 40;
      bar.current?.toggleAttribute("data-small", now > last && now > 80 && !atEnd);
      last = now;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [tabs]);

  function nearest(x: number) {
    const links = [...(bar.current?.querySelectorAll<HTMLAnchorElement>("a") ?? [])];
    const distance = (link: Element) => {
      const { left, width } = link.getBoundingClientRect();
      return Math.abs(left + width / 2 - x);
    };
    return links.reduce((best, link) => (distance(link) < distance(best) ? link : best));
  }

  function onPointerMove(event: PointerEvent<HTMLElement>) {
    if (!press.current || !bar.current || !lens.current) return;
    if (!press.current.sliding) {
      if (Math.abs(event.clientX - press.current.x) < DRAG) return;
      press.current.sliding = true;
      bar.current.setPointerCapture(event.pointerId);
      bar.current.dataset.sliding = "";
    }
    const width = lens.current.offsetWidth;
    const inside = event.clientX - bar.current.getBoundingClientRect().left - width / 2;
    lens.current.style.translate = `${Math.min(Math.max(inside, 4), bar.current.clientWidth - width - 4)}px`;
  }

  function endSlide(event: PointerEvent<HTMLElement>, choose: boolean) {
    const sliding = press.current?.sliding;
    press.current = null;
    if (!sliding || !bar.current) return;
    delete bar.current.dataset.sliding;
    const link = choose ? nearest(event.clientX) : current();
    moveLens(link);
    if (choose && link !== current()) link?.click();
  }

  return (
    <nav
      ref={bar}
      aria-label="Main"
      className={`glass ${tabs ? "tabs fixed inset-x-3 bottom-3 z-30 mx-auto flex max-w-[440px] touch-pan-y rounded-full p-1 select-none md:hidden" : "relative col-start-2 flex rounded-full p-1 select-none max-md:hidden"}`}
      onPointerDown={tabs ? (event) => (press.current = { x: event.clientX, sliding: false }) : undefined}
      onPointerMove={tabs ? onPointerMove : undefined}
      onPointerUp={tabs ? (event) => endSlide(event, true) : undefined}
      onPointerCancel={tabs ? (event) => endSlide(event, false) : undefined}
    >
      <span ref={lens} aria-hidden="true" className="lens" />
      {mainAnswers.map(({ id, name }) => (
        <a
          key={id}
          href={`#${id}`}
          draggable={false}
          aria-current={id === open ? "page" : undefined}
          className={
            tabs
              ? "tab relative flex min-w-0 flex-1 flex-col items-center justify-center rounded-full text-[11px] leading-none font-medium whitespace-nowrap"
              : "relative flex h-10 items-center rounded-full px-3.5 text-sm font-medium whitespace-nowrap lg:px-4"
          }
        >
          {tabs && <AppGlyph id={id} />}
          {tabs ? <span className="tab-name">{name}</span> : name}
        </a>
      ))}
    </nav>
  );
}
