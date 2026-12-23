import { Icon } from "@/components/icons";
import { Reveal } from "@/components/motion/Reveal";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Photo } from "@/components/ui/Photo";
import { whyAbm } from "@/content/home";

export function WhyAbm() {
  return (
    <section className="section-pad">
      <div className="wrap flex flex-wrap gap-x-16 gap-y-12">
        <div className="flex flex-[1_1_340px] flex-col items-start gap-5">
          <Reveal mode="self">
            <Eyebrow>{whyAbm.eyebrow}</Eyebrow>
          </Reveal>
          <SplitHeading className="text-display-l">{whyAbm.title}</SplitHeading>
          <Reveal mode="self" className="w-full" delay={0.1}>
            <p className="text-body text-ink-muted">{whyAbm.body}</p>
          </Reveal>
          <Reveal mode="self" className="w-full" delay={0.2}>
            <Photo
              src={whyAbm.photo.src}
              alt={whyAbm.photo.alt}
              sizes="(min-width: 1200px) 440px, 100vw"
              className="h-[260px] w-full rounded-md"
            />
          </Reveal>
        </div>

        <Reveal
          as="ul"
          stagger={0.1}
          className="grid min-w-0 flex-[1.3_1_520px] grid-cols-[repeat(auto-fit,minmax(240px,1fr))] content-start gap-4"
        >
          {whyAbm.features.map((f) => (
            <li key={f.title} className="group flex flex-col gap-3.5 rounded-md bg-surface-alt px-6 py-7">
              <span className="grid size-[52px] place-items-center rounded-panel bg-white text-brand transition-colors duration-200 group-hover:bg-brand group-hover:text-on-brand">
                <Icon name={f.icon} size={26} strokeWidth={1.6} />
              </span>
              <h3 className="text-title font-medium">{f.title}</h3>
              <p className="text-body text-ink-muted">{f.text}</p>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
