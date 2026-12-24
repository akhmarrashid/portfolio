"use client";

import { useEffect, useRef, useState } from "react";

export function CopyEmail({ email }: { email: string }) {
  const [result, setResult] = useState<"copied" | "failed" | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(email);
      setResult("copied");
    } catch {
      setResult("failed");
    }
    timer.current = setTimeout(() => setResult(null), 2500);
  }

  return (
    <>
      <button
        type="button"
        onClick={copy}
        className="key min-h-12 min-w-40 max-w-full rounded-md bg-[#e4e9f6] px-5 text-lg text-navy font-semibold underline-offset-4 hover:underline"
      >
        {result === "copied" ? "Copied" : result === "failed" ? "Couldn't copy" : "Copy email"}
      </button>
      <span role="status" className="sr-only">
        {result === "copied" && "Email address copied."}
        {result === "failed" && "Couldn't copy. The address is in the link before this button."}
      </span>
    </>
  );
}
