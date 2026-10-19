"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { enterTrigger, gsap, MOTION_OK, SplitText, useGSAP } from "@/lib/gsap";

/**
 * Headline whose lines rise out of a mask when it scrolls into view (once).
 * Re-splits on resize and after fonts load; screen readers get the plain text.
 */
export function SplitHeading({
  as: Tag = "h2",
  className,
  children,
  delay = 0,
  start = "top 85%",
}: {
  as?: ElementType;
  className?: string;
  children: ReactNode;
  delay?: number;
  start?: string;
}) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        let played = false;
        const split = SplitText.create(el, {
          type: "lines",
          mask: "lines",
          autoSplit: true,
          onSplit(self) {
            // After the first play, a re-split (resize) just shows the text.
            if (played) return;
            return gsap.from(self.lines, {
              yPercent: 110,
              duration: 0.9,
              delay,
              ease: "power4.out",
              stagger: 0.09,
              scrollTrigger: enterTrigger(el, start),
              onComplete: () => {
                played = true;
              },
            });
          },
        });
        return () => split.revert();
      });
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
