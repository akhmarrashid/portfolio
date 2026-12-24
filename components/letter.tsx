"use client";

import { useState } from "react";
import { CopyEmail } from "./copy-email";

// A message the visitor writes here and sends from their own email app. This site never sees it.
export function Letter({ email }: { email: string }) {
  const [text, setText] = useState("");
  const href = `mailto:${email}?subject=${encodeURIComponent("Hello from your website")}&body=${encodeURIComponent(text)}`;

  return (
    <div className="mx-auto max-w-[640px] rounded-tile bg-tile p-5 has-[textarea:focus-visible]:outline-3 has-[textarea:focus-visible]:outline-link md:p-8">
      <p className="flex flex-wrap items-baseline gap-x-2 border-b border-line pb-4 wrap-anywhere">
        <span className="text-muted">To:</span>
        <a href={`mailto:${email}`} className="text-link hover:underline">
          {email}
        </a>
      </p>
      <label htmlFor="letter" className="sr-only">
        Your message
      </label>
      <textarea
        id="letter"
        rows={6}
        maxLength={1500}
        placeholder="Hi Akhmar, I have an idea."
        value={text}
        onChange={(event) => setText(event.target.value)}
        className="mt-4 block w-full resize-none bg-transparent text-xl leading-normal outline-none placeholder:text-muted"
      />
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <a
          href={href}
          className="key inline-flex min-h-11 items-center rounded-full bg-blue px-5.5 font-medium text-white"
        >
          Continue in Email
        </a>
        <CopyEmail email={email} />
      </div>
      <p className="mt-5 text-sm text-muted">Your message opens in your own email app. Nothing is saved here.</p>
    </div>
  );
}
