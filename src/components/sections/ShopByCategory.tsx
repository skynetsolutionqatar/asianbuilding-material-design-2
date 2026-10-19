"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { categories, categoryTabs } from "@/content/home";
import { Flip, gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/cn";
import { CategoryCard } from "./CategoryCard";

type Tab = (typeof categoryTabs)[number];

/** Category grid filtered by product group. Tabs follow the ARIA tabs pattern (arrow keys, Home/End). */
export function ShopByCategory() {
  const [tab, setTab] = useState<Tab>("All");
  const gridRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const flipState = useRef<Flip.FlipState | null>(null);

  useGSAP(
    () => {
      const state = flipState.current;
      if (!state || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      flipState.current = null;
      Flip.from(state, {
        duration: 0.6,
        ease: "power3.inOut",
        absolute: true,
        scale: true,
        onEnter: (els) => gsap.fromTo(els, { autoAlpha: 0, scale: 0.9 }, { autoAlpha: 1, scale: 1, duration: 0.5, delay: 0.15 }),
        onLeave: (els) => gsap.to(els, { autoAlpha: 0, scale: 0.9, duration: 0.35 }),
      });
    },
    { scope: gridRef, dependencies: [tab] },
  );

  // Record card positions before the filter changes; the effect above animates from them.
  function select(next: Tab) {
    if (next === tab) return;
    if (gridRef.current) flipState.current = Flip.getState(gridRef.current.querySelectorAll("[data-flip-id]"));
    setTab(next);
  }

  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    const i = categoryTabs.indexOf(tab);
    const last = categoryTabs.length - 1;
    const to =
      e.key === "ArrowRight" ? (i === last ? 0 : i + 1)
      : e.key === "ArrowLeft" ? (i === 0 ? last : i - 1)
      : e.key === "Home" ? 0
      : e.key === "End" ? last
      : null;
    if (to === null) return;
    e.preventDefault();
    select(categoryTabs[to]);
    tabRefs.current[to]?.focus();
  }

  return (
    <section className="section-pad">
      <div className="wrap flex flex-col gap-10">
        <SectionHeader
          eyebrow="Our products"
          title="Shop by category"
          aside={
            <Button href="#" variant="line">
              View all products
            </Button>
          }
        />

        <Reveal mode="self">
          <div role="tablist" aria-label="Product groups" className="flex flex-wrap gap-2" onKeyDown={onKeyDown}>
            {categoryTabs.map((t, i) => {
              const selected = t === tab;
              return (
                <button
                  key={t}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  id={`cat-tab-${i}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls="cat-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => select(t)}
                  className={cn(
                    "h-11 cursor-pointer rounded-pill border px-5 text-nav font-medium transition-colors duration-200",
                    selected
                      ? "border-ink bg-ink text-white"
                      : "border-tab-line bg-white text-ink hover:border-ink",
                  )}
                >
                  {t}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div
          id="cat-panel"
          role="tabpanel"
          aria-labelledby={`cat-tab-${categoryTabs.indexOf(tab)}`}
          ref={gridRef}
        >
          <Reveal
            stagger={0.07}
            className="grid grid-cols-2 gap-3 sm:grid-cols-[repeat(auto-fill,minmax(270px,1fr))] sm:gap-4"
          >
            {categories.map((c) => (
              <div
                key={c.title}
                data-flip-id={c.title}
                className={cn(tab !== "All" && c.group !== tab && "hidden")}
              >
                <CategoryCard cat={c} />
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
