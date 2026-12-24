import { Icon } from "./icon";

// My name takes you home. Away from home it grows a back arrow, so that's clear before anyone taps it.
export function NameButton({ open }: { open: string }) {
  return (
    <a
      href="#"
      data-back={open !== "" || undefined}
      className="glass glass-key bar-name relative col-start-1 flex h-12 items-center justify-self-start rounded-full px-3 text-[15px] font-semibold whitespace-nowrap select-none"
    >
      <span aria-hidden="true" className="name-back">
        <Icon name="back" className="size-4.5" />
      </span>
      <span className="px-1">Akhmar Rashid</span>
    </a>
  );
}
