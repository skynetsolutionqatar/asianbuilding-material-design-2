import { TowerMotif, CheckIcon } from "@/components/icons";
import { Reveal } from "@/components/motion/Reveal";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Photo } from "@/components/ui/Photo";
import { whoWeAre } from "@/content/home";

export function WhoWeAre() {
  return (
    <section className="section-pad">
      <div className="wrap flex flex-wrap items-center gap-14">
        <Reveal
          stagger={0.12}
          className="grid min-w-0 flex-[1_1_460px] grid-cols-2 gap-4"
        >
          <Photo
            src={whoWeAre.photos.team.src}
            alt={whoWeAre.photos.team.alt}
            sizes="(min-width: 1200px) 270px, 50vw"
            className="row-span-2 h-[340px] rounded-md sm:h-[440px]"
            // Tall crop of a wide photo: keep the staff at the counter in frame.
            imgClassName="object-[44%_center]"
          />
          <Photo
            src={whoWeAre.photos.showroom.src}
            alt={whoWeAre.photos.showroom.alt}
            sizes="(min-width: 1200px) 270px, 50vw"
            className="h-[162px] rounded-md sm:h-[212px]"
          />
          <div className="flex h-[162px] flex-col justify-between rounded-md bg-surface-deep p-5 text-white sm:h-[212px] sm:p-6">
            <TowerMotif stroke="var(--color-brand)" weight="bold" className="h-[54px] w-[45px] sm:h-[67px] sm:w-14" />
            <span className="flex flex-col">
              <span className="text-[34px] leading-[1.2] font-medium sm:text-[44px]">{whoWeAre.since.value}</span>
              <span className="text-label text-on-deep-muted sm:text-body">{whoWeAre.since.label}</span>
            </span>
          </div>
        </Reveal>

        <div className="flex min-w-0 flex-[1_1_480px] flex-col items-start gap-6">
          <Reveal mode="self">
            <Eyebrow>{whoWeAre.eyebrow}</Eyebrow>
          </Reveal>
          <SplitHeading className="text-display-l">{whoWeAre.title}</SplitHeading>
          <Reveal mode="self">
            <p className="text-body text-ink-muted">{whoWeAre.body}</p>
          </Reveal>
          <Reveal
            as="ul"
            stagger={0.08}
            className="grid w-full grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-x-6 gap-y-3.5"
          >
            {whoWeAre.points.map((p) => (
              <li key={p} className="flex items-start gap-3">
                <span className="grid size-[26px] shrink-0 place-items-center rounded-pill bg-surface-tint text-brand-text">
                  <CheckIcon />
                </span>
                <span className="text-body">{p}</span>
              </li>
            ))}
          </Reveal>
          <Reveal mode="self">
            <Button href={whoWeAre.cta.href} arrow>
              {whoWeAre.cta.label}
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
