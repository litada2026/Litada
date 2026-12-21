import Image from "next/image";

import { cn } from "@/lib/utils";

import mascot from "./mascot.webp";

/** The chat assistant's face: a round crop of the LITADA mascot. */
export function Mascot({ className, priority }: { className?: string; priority?: boolean }) {
  return (
    <Image
      src={mascot}
      alt=""
      aria-hidden
      sizes="64px"
      priority={priority}
      className={cn("shrink-0 rounded-full object-cover", className)}
    />
  );
}
