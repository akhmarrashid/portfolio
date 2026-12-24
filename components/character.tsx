import Image, { type StaticImageData } from "next/image";
import type { Mood } from "@/lib/answers";
import hello from "@/images/memoji-hello.png";
import smile from "@/images/memoji-smile.png";
import thumbsUp from "@/images/memoji-thumbs-up.png";
import wink from "@/images/memoji-wink.png";

// My Memoji. Each mood shows one of the four pictures I made.
const faces: Record<Mood, StaticImageData> = {
  hello,
  smile,
  refuse: wink,
  happy: thumbsUp,
};

export function Character({ mood, className = "" }: { mood: Mood; className?: string }) {
  return (
    <span data-mood={mood} aria-hidden="true" className={`block ${className}`}>
      {/* The key makes a fresh picture for each mood, so a new face pops in. */}
      <Image
        key={mood}
        src={faces[mood]}
        alt=""
        sizes="260px"
        loading="eager"
        className="pop size-full object-contain object-bottom"
      />
    </span>
  );
}
