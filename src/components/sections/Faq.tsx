import { Reveal } from "@/components/motion/Reveal";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { faq } from "@/content/home";
import { FaqItem } from "./FaqItem";

export function Faq() {
  return (
    <section className="section-pad pt-0!">
      <div className="wrap flex flex-wrap gap-x-16 gap-y-12">
        <div className="flex flex-[1_1_340px] flex-col items-start gap-5">
          <Reveal mode="self">
            <Eyebrow>{faq.eyebrow}</Eyebrow>
          </Reveal>
          <SplitHeading className="text-display-l">{faq.title}</SplitHeading>
          <Reveal className="flex flex-col items-start gap-5" delay={0.1}>
            <p className="text-body text-ink-muted">{faq.body}</p>
            <Button href={faq.cta.href}>{faq.cta.label}</Button>
          </Reveal>
        </div>
        <Reveal stagger={0.08} className="flex min-w-0 flex-[1.4_1_540px] flex-col gap-3">
          {faq.items.map((item, i) => (
            <FaqItem key={item.q} q={item.q} a={item.a} defaultOpen={i === 0} />
          ))}
        </Reveal>
      </div>
    </section>
  );
}
