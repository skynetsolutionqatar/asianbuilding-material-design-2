import { Icon } from "@/components/icons";
import { Reveal } from "@/components/motion/Reveal";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { hero } from "@/content/home";
import { HeroVisual } from "./HeroVisual";

export function Hero() {
  return (
    <section className="bg-surface">
      <div className="wrap flex flex-wrap items-center gap-14 pt-12 pb-20 sm:pt-16">
        <div className="flex min-w-0 flex-[1_1_500px] flex-col items-start gap-6">
          <Reveal mode="self">
            <Eyebrow>{hero.eyebrow}</Eyebrow>
          </Reveal>
          <SplitHeading as="h1" className="text-display-hero" delay={0.1}>
            {hero.title}
          </SplitHeading>
          <Reveal className="flex w-full flex-col items-start gap-6" delay={0.35}>
            <p className="max-w-[520px] text-lead text-ink-muted">{hero.lead}</p>
            <div className="flex flex-wrap gap-3">
              <Button href={hero.primary.href} arrow>
                {hero.primary.label}
              </Button>
              <Button href={hero.secondary.href} variant="line">
                {hero.secondary.label}
              </Button>
            </div>
          </Reveal>
          <Reveal
            as="ul"
            delay={0.6}
            className="mt-2 flex w-full flex-wrap gap-x-8 gap-y-4 border-t border-line pt-6"
          >
            {hero.trust.map((t) => (
              <li key={t.label} className="flex items-center gap-2.5 text-body font-medium">
                <Icon name={t.icon} size={22} className="text-brand" />
                {t.label}
              </li>
            ))}
          </Reveal>
        </div>
        <HeroVisual />
      </div>
    </section>
  );
}
