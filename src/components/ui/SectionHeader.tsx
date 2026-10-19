import type { ReactNode } from "react";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/cn";
import { Eyebrow } from "./Eyebrow";

/**
 * Section header used across V4 Home.
 * - default: eyebrow + headline left, optional `aside` (button or short paragraph) bottom-right.
 * - `center`: eyebrow + headline centred, no aside.
 */
export function SectionHeader({
  eyebrow,
  title,
  aside,
  center,
  className,
}: {
  eyebrow: string;
  title: ReactNode;
  aside?: ReactNode;
  center?: boolean;
  className?: string;
}) {
  if (center) {
    return (
      <div className={cn("flex flex-col items-center gap-5 text-center", className)}>
        <Reveal mode="self">
          <Eyebrow>{eyebrow}</Eyebrow>
        </Reveal>
        <SplitHeading className="text-display-l">{title}</SplitHeading>
      </div>
    );
  }
  return (
    <div className={cn("flex flex-wrap items-end justify-between gap-6", className)}>
      <div className="flex max-w-160 flex-col items-start gap-5">
        <Reveal mode="self">
          <Eyebrow>{eyebrow}</Eyebrow>
        </Reveal>
        <SplitHeading className="text-display-l">{title}</SplitHeading>
      </div>
      {aside && (
        <Reveal mode="self" delay={0.15}>
          {aside}
        </Reveal>
      )}
    </div>
  );
}
