"use client";

import { useState } from "react";
import { CopyEmail } from "./copy-email";

// A message the visitor writes here and sends from their own email app. This site never sees it.
export function Letter({ email }: { email: string }) {
  const [text, setText] = useState("Hi Akhmar,\n\nI need ");
  const href = `mailto:${email}?subject=${encodeURIComponent("From your website")}&body=${encodeURIComponent(text)}`;

  return (
    <div className="rounded-xl bg-blue p-3 [--ring:white] md:p-5">
      <div className="rounded-lg bg-white p-5 text-navy [--ring:var(--color-navy)] md:p-9">
        <p className="border-b border-[#c9d0e6] pb-4 text-lg wrap-anywhere md:text-xl">
          <span className="text-[#4a5374]">To </span>
          <a href={`mailto:${email}`} className="font-semibold underline underline-offset-4 hover:decoration-2">
            {email}
          </a>
        </p>
        <label htmlFor="letter" className="sr-only">
          Your message
        </label>
        <textarea
          id="letter"
          rows={5}
          maxLength={1500}
          value={text}
          onChange={(event) => setText(event.target.value)}
          className="mt-3 block w-full resize-y rounded-md bg-white py-2 text-xl leading-relaxed md:text-2xl md:leading-relaxed"
        />
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <a
            href={href}
            className="key inline-flex min-h-13 items-center rounded-md bg-blue px-6 text-lg font-semibold text-white underline-offset-4 hover:underline"
          >
            Open it in my email app
          </a>
          <CopyEmail email={email} />
        </div>
        <p className="mt-4 text-base text-[#4a5374]">
          You send it from your own email. This page doesn&apos;t keep a copy.
        </p>
      </div>
    </div>
  );
}
