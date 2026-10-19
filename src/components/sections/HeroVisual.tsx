"use client";

import { useRef } from "react";
import { Photo } from "@/components/ui/Photo";
import { hero, contact } from "@/content/home";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

/** Hero photo with the orange stock card and the "Showroom open" chip. */
export function HeroVisual() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
        tl.from("[data-hero-photo]", { clipPath: "inset(100% 0% 0% 0% round 16px)", duration: 1.3 }, 0.15)
          .from("[data-hero-img]", { scale: 1.18, duration: 1.8, ease: "power3.out" }, 0.15)
          .from("[data-hero-stat]", { y: 40, autoAlpha: 0, duration: 0.9 }, 0.8)
          .from("[data-hero-chip]", { y: -20, autoAlpha: 0, duration: 0.8 }, 0.95);

        // Slow drift as the hero scrolls away.
        gsap.to("[data-hero-img]", {
          yPercent: 4,
          ease: "none",
          scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom top", scrub: true },
        });
      });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className="relative min-w-0 flex-[1_1_520px] pb-10 pl-6 sm:pl-10">
      <div data-hero-photo className="overflow-hidden rounded-md" style={{ clipPath: "inset(0% 0% 0% 0% round 16px)" }}>
        <div data-hero-img>
          <Photo
            src={hero.photo.src}
            alt={hero.photo.alt}
            priority
            sizes="(min-width: 1200px) 560px, (min-width: 768px) 50vw, 100vw"
            className="h-[380px] sm:h-[480px] lg:h-[560px]"
            imgClassName="scale-110"
          />
        </div>
      </div>

      <div
        data-hero-stat
        className="absolute bottom-0 left-0 flex w-[220px] flex-col gap-1 rounded-md bg-brand p-6 text-on-brand shadow-[0_20px_40px_rgb(35_31_32/0.18)] sm:w-[260px]"
      >
        <span className="text-stat">{hero.stockStat.value}</span>
        <span className="text-body font-medium">{hero.stockStat.label}</span>
      </div>

      <div
        data-hero-chip
        className="absolute top-5 right-5 flex items-center gap-3 rounded-md bg-white px-[18px] py-3.5 shadow-[0_10px_30px_rgb(35_31_32/0.14)]"
      >
        <span aria-hidden className="block size-2.5 rounded-pill bg-brand" />
        <span className="flex flex-col leading-[1.3]">
          <span className="text-body font-medium">Showroom hours</span>
          <span className="text-label text-ink-muted">{contact.hours}</span>
        </span>
      </div>
    </div>
  );
}
