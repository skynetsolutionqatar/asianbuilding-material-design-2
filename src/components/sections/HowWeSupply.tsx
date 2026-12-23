import { TowerMotif } from "@/components/icons";
import { Parallax } from "@/components/motion/Parallax";
import { Reveal } from "@/components/motion/Reveal";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Photo } from "@/components/ui/Photo";
import { howWeSupply } from "@/content/home";

/** The page's one orange band: three charcoal supply cards with diagonal-cut photos. */
export function HowWeSupply() {
  return (
    <section className="relative overflow-hidden bg-surface-brand text-on-brand">
      <Parallax amount={-18} className="pointer-events-none absolute -bottom-[110px] -left-[70px] h-[552px] w-[460px] opacity-[0.14]">
        <TowerMotif stroke="var(--color-on-brand)" className="size-full" />
      </Parallax>

      <div className="wrap relative flex flex-wrap items-center gap-12 py-20">
        <div className="flex flex-[1_1_340px] flex-col items-start gap-5">
          <Reveal mode="self">
            <Eyebrow tone="on-brand">{howWeSupply.eyebrow}</Eyebrow>
          </Reveal>
          <SplitHeading className="text-display-l">{howWeSupply.title}</SplitHeading>
          <Reveal className="flex flex-col items-start gap-5" delay={0.15}>
            <p className="text-body text-on-brand-muted">{howWeSupply.body}</p>
            <Button href={howWeSupply.cta.href} arrow>
              {howWeSupply.cta.label}
            </Button>
          </Reveal>
        </div>

        <Reveal
          as="ul"
          stagger={0.14}
          y={40}
          className="grid min-w-0 flex-[2_1_640px] grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-4"
        >
          {howWeSupply.cards.map((card, i) => (
            <li
              key={card.title}
              className="group flex flex-col gap-3.5 rounded-md bg-surface-deep px-[22px] pt-[33px] pb-[22px] text-white"
            >
              <div className="flex items-baseline justify-between">
                <h3 className="text-heading font-medium">{card.title}</h3>
                <span className="text-index font-medium text-brand">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <Photo
                src={card.image}
                alt={card.alt}
                sizes="(min-width: 1200px) 250px, (min-width: 640px) 45vw, 100vw"
                className="clip-diagonal h-[150px] rounded-[12px]"
                imgClassName="transition-transform duration-700 ease-out-soft group-hover:scale-105"
              />
              <p className="text-body text-on-deep-muted">{card.text}</p>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
