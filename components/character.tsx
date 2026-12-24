import Image, { type StaticImageData } from "next/image";
import type { Mood } from "@/lib/answers";
import fist from "@/images/memoji-fist.png";
import heart from "@/images/memoji-heart.png";
import hello from "@/images/memoji-hello.png";
import idea from "@/images/memoji-idea.png";
import laptop from "@/images/memoji-laptop.png";
import smile from "@/images/memoji-smile.png";
import thumbsUp from "@/images/memoji-thumbs-up.png";
import wave from "@/images/memoji-wave.png";
import wink from "@/images/memoji-wink.png";

// My Memoji. Each mood shows one of the pictures I made.
const faces: Record<Mood, StaticImageData> = {
  hello,
  smile,
  refuse: wink,
  happy: thumbsUp,
  laptop,
  fist,
  wave,
  heart,
  idea,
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
