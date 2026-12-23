import { TowerMotif, WhatsAppIcon } from "@/components/icons";
import { Parallax } from "@/components/motion/Parallax";
import { Reveal } from "@/components/motion/Reveal";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Button } from "@/components/ui/Button";
import { cta } from "@/content/home";

/** Charcoal call-to-action panel before the footer. */
export function CtaCard() {
  return (
    <section className="pb-20">
      <div className="wrap">
        <Reveal
          mode="self"
          y={48}
          className="relative flex flex-wrap items-center justify-between gap-8 overflow-hidden rounded-lg bg-surface-deep p-8 text-white sm:p-14"
        >
          {/* Sits behind the headline, clear of the small body text; hidden on phones where they stack. */}
          <Parallax amount={30} className="pointer-events-none absolute -bottom-24 -left-10 hidden h-[288px] w-[240px] opacity-20 sm:block">
            <TowerMotif stroke="var(--color-brand)" className="size-full" />
          </Parallax>
          <SplitHeading className="relative flex-[1_1_420px] text-display-m">
            {cta.title} <span className="text-brand">{cta.accent}</span>
          </SplitHeading>
          <div className="relative flex flex-[0_1_360px] flex-col items-start gap-[18px]">
            <p className="text-body text-on-deep-muted">{cta.body}</p>
            <div className="flex flex-wrap gap-2.5">
              <Button href={cta.primary.href} variant="orange" arrow>
                {cta.primary.label}
              </Button>
              <Button href={cta.secondary.href} variant="line-white">
                <WhatsAppIcon />
                {cta.secondary.label}
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
