"use client";

// Runs while the browser reads the HTML, before anything is painted.
// The type changes in the browser because React warns about live script tags there.
export function InlineScript({ code }: { code: string }) {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: code }}
    />
  );
}
