import Image, { type StaticImageData } from "next/image";
import type { Mood } from "@/lib/answers";
import portrait from "@/images/akhmar.png";

// My Memoji goes here, one picture per mood: save each as images/memoji-<mood>.png, import it and add it below.
// A mood without its own picture uses "idle". While "idle" is missing too, my photo stands in.
const faces: Partial<Record<Mood, StaticImageData>> = {};

export function Character({ mood, className = "" }: { mood: Mood; className?: string }) {
  const face = faces[mood] ?? faces.idle;
  return (
    <div data-mood={mood} aria-hidden="true" className={`overflow-hidden ${className}`}>
      {face ? (
        <Image src={face} alt="" sizes="356px" loading="eager" className="size-full object-contain object-bottom" />
      ) : (
        // The photo has a white background. Multiply tints it, so the tile stays light in both themes.
        <div className="flex h-full items-end justify-center">
          <div className="w-[86%] rounded-t-xl bg-[#d5def6] pt-[5%]">
            <Image src={portrait} alt="" sizes="356px" loading="eager" className="h-auto w-full mix-blend-multiply" />
          </div>
        </div>
      )}
    </div>
  );
}
