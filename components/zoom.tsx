"use client";

import Image, { type StaticImageData } from "next/image";
import { useRef, useState } from "react";

// A screenshot that opens full size. On a phone a wide one can be swiped sideways.
export function Zoom({
  src,
  alt,
  className = "",
  frame,
  children,
}: {
  src: StaticImageData;
  alt: string;
  className?: string;
  frame: string;
  children: React.ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [opened, setOpened] = useState(false);
  const wide = src.width > src.height;

  function open() {
    setOpened(true);
    dialog.current?.showModal();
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
        {/* On a phone screenshot the label hangs off the edge, so it never covers the app. */}
        <span
          aria-hidden="true"
          className={`absolute rounded-sm ${wide ? "right-3 bottom-3" : "bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2"} bg-navy px-3 py-1.5 text-base leading-tight font-bold text-white group-hover:underline`}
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
        <div className="max-h-[calc(100dvh-5rem)] max-w-[100vw] overflow-auto overscroll-contain md:max-w-[94vw]">
          {opened && (
            <Image
              src={src}
              alt={alt}
              sizes={wide ? "(max-width: 900px) 900px, 94vw" : "(max-width: 600px) 92vw, 480px"}
              className={
                wide
                  ? "h-auto w-[900px] max-w-none md:w-[min(94vw,1500px)]"
                  : "mx-auto h-[calc(100dvh-5rem)] w-auto object-contain"
              }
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
