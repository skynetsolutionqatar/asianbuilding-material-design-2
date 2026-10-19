"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, CloseIcon, MenuIcon } from "@/components/icons";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { nav } from "@/content/home";
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/cn";

/**
 * Sticky white header. Hides when scrolling down past the hero, returns on scroll up,
 * gains a shadow once the page has moved. Below `lg` the nav collapses into a drawer.
 */
export function Header() {
  const ref = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const st = ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate(self) {
          setScrolled(self.scroll() > 40);
        },
      });
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const hide = gsap.quickTo(el, "yPercent", { duration: 0.35, ease: "power2.out" });
        ScrollTrigger.create({
          start: 0,
          end: "max",
          onUpdate(self) {
            const down = self.direction === 1 && self.scroll() > 400;
            hide(down && !el.dataset.open ? -100 : 0);
          },
        });
      });
      return () => st.kill();
    },
    { scope: ref },
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      ref={ref}
      data-open={open || undefined}
      className={cn(
        "sticky top-0 z-50 border-b border-line bg-surface transition-shadow duration-300",
        scrolled && "shadow-card",
      )}
    >
      <div className="wrap flex items-center justify-between gap-x-8 gap-y-3.5 py-4">
        <a href="#" aria-label="Asian Building Materials — home" className="block shrink-0">
          <Logo height={46} priority />
        </a>

        <nav aria-label="Main" className="hidden gap-x-[30px] text-nav font-medium lg:flex">
          {nav.map((item) => (
            <a
              key={item.label}
              href={item.href}
              aria-current={item.current ? "page" : undefined}
              className={cn(
                "no-underline transition-colors hover:text-brand-text",
                item.current ? "text-brand-text" : "text-ink",
              )}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <span className="hidden sm:block">
            <Button href="#" arrow>
              Get a price quote
            </Button>
          </span>
          <button
            type="button"
            className="grid size-11 place-items-center rounded-sm border border-line text-ink lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      <div
        id="mobile-nav"
        hidden={!open}
        className="border-t border-line bg-surface lg:hidden"
      >
        <nav aria-label="Main" className="wrap flex flex-col py-3">
          {nav.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setOpen(false)}
              aria-current={item.current ? "page" : undefined}
              className={cn(
                "flex items-center justify-between border-b border-line py-3.5 text-title font-medium no-underline last:border-0",
                item.current ? "text-brand-text" : "text-ink",
              )}
            >
              {item.label}
              <ArrowUpRight />
            </a>
          ))}
          <span className="mt-3 sm:hidden">
            <Button href="#" arrow className="w-full" onClick={() => setOpen(false)}>
              Get a price quote
            </Button>
          </span>
        </nav>
      </div>
    </header>
  );
}
