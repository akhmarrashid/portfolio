"use client";

import Image, { type StaticImageData } from "next/image";
import { useRef, useState } from "react";

// A screenshot that opens large. "screen" is a desktop app: on a phone it stays big and can be swiped around.
export function Zoom({
  kind,
  src,
  alt,
  className = "",
  frame,
  children,
}: {
  kind: "phone" | "screen";
  src: StaticImageData;
  alt: string;
  className?: string;
  frame: string;
  children: React.ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [opened, setOpened] = useState(false);
  const screen = kind === "screen";

  function open() {
    setOpened(true);
    dialog.current?.showModal();
    // Going back in the browser changes the page behind, so don't leave the picture on top of it.
    window.addEventListener("popstate", () => dialog.current?.close(), { once: true });
  }

  return (
    <>
      <button
        type="button"
        aria-label={`Enlarge: ${alt}`}
        onClick={open}
        className={`group relative block cursor-zoom-in text-left ${className}`}
      >
        <span className={`block overflow-hidden ${frame}`}>{children}</span>
        {/* A phone screenshot is full to the edge, so its label goes underneath. */}
        <span
          aria-hidden="true"
          className={`absolute rounded-sm ${screen ? "right-3 bottom-3" : "top-full left-0 mt-2"} bg-navy px-3 py-1.5 text-base leading-tight font-bold text-white group-hover:underline`}
        >
          Enlarge
        </span>
      </button>
      <dialog
        ref={dialog}
        aria-label={alt}
        // A tap anywhere closes it, the picture included.
        onClick={() => dialog.current?.close()}
        className="zoom m-auto max-h-none max-w-none cursor-zoom-out bg-transparent p-0 [--ring:white]"
      >
        <div
          role="group"
          aria-label={alt}
          // Focused first, so the arrow keys scroll the picture.
          tabIndex={0}
          autoFocus
          className="max-h-[calc(100dvh-5rem)] max-w-[100vw] overflow-auto overscroll-contain md:max-w-[94vw]"
        >
          {opened && (
            <Image
              src={src}
              alt={alt}
              sizes={screen ? "(max-width: 900px) 900px, 94vw" : "(max-width: 600px) 92vw, 480px"}
              className={screen ? "h-auto w-[900px] max-w-none md:w-[min(94vw,1500px)]" : "mx-auto h-auto w-[min(92vw,420px)]"}
            />
          )}
        </div>
        <button type="button" className="key mx-auto mt-3 block min-h-12 rounded-sm bg-white px-6 font-bold text-navy">
          Close
        </button>
      </dialog>
    </>
  );
}
