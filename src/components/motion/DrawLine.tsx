"use client";

import { useRef } from "react";
import { enterTrigger, gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/cn";

/** A decorative rule that draws itself in (left→right or top→bottom) on scroll. */
export function DrawLine({
  className,
  axis = "x",
  delay = 0,
  duration = 1.2,
}: {
  className?: string;
  axis?: "x" | "y";
  delay?: number;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from(el, {
          [axis === "x" ? "scaleX" : "scaleY"]: 0,
          transformOrigin: axis === "x" ? "left center" : "center top",
          duration,
          delay,
          ease: "power2.inOut",
          clearProps: "transform",
          scrollTrigger: enterTrigger(el, "top 90%"),
        });
      });
    },
    { scope: ref },
  );

  return <span ref={ref} aria-hidden className={cn(className)} />;
}
