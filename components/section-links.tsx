"use client";

import { useEffect, useState } from "react";

// "Work" needs about 360px. It is in rem, so it also gives way when the visitor enlarges the text.
const LINKS = [
  { href: "#work", text: "Work", show: "max-[22.4rem]:hidden" },
  { href: "#background", text: "Background", show: "max-md:hidden" },
  { href: "/resume.pdf", text: "Resume", show: "max-md:hidden" },
  { href: "#contact", text: "Contact", show: "" },
];
const SECTIONS = LINKS.filter(({ href }) => href.startsWith("#")).map(({ href }) => href.slice(1));

// Underlines the part of the page the visitor is in.
export function SectionLinks({ className }: { className: string }) {
  const [current, setCurrent] = useState<string | null>(null);

  useEffect(() => {
    const inView = new Set<string>();
    // A thin band a third of the way down the screen decides which section counts as current.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) inView.add(entry.target.id);
          else inView.delete(entry.target.id);
        }
        setCurrent(SECTIONS.find((id) => inView.has(id)) ?? null);
      },
      { rootMargin: "-33% 0px -66% 0px" },
    );
    for (const id of SECTIONS) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, []);

  return LINKS.map(({ href, text, show }) => (
    <a
      key={href}
      href={href}
      aria-current={href === `#${current}` ? "location" : undefined}
      className={`${className} aria-[current]:underline aria-[current]:decoration-[3px] ${show}`}
    >
      {text}
    </a>
  ));
}
