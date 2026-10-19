import { DrawLine } from "@/components/motion/DrawLine";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { howToOrder } from "@/content/home";
import { cn } from "@/lib/cn";

/** Four numbered steps on a dashed orange line that draws in on scroll. */
export function HowToOrder() {
  const last = howToOrder.steps.length - 1;
  return (
    <section className="section-pad bg-surface-tint">
      <div className="wrap flex flex-col gap-12">
        <SectionHeader center eyebrow={howToOrder.eyebrow} title={howToOrder.title} />

        <div className="relative">
          <DrawLine
            duration={1.6}
            className="doth absolute top-[31px] right-[12%] left-[12%] hidden lg:block"
          />
          <Reveal
            as="ol"
            stagger={0.18}
            delay={0.2}
            className="relative grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-6 text-center"
          >
            {howToOrder.steps.map((s, i) => (
              <li key={s.title} className="flex flex-col items-center gap-3">
                <span
                  className={cn(
                    "grid size-16 place-items-center rounded-pill text-index font-medium",
                    i === last ? "bg-brand text-on-brand" : "bg-surface-deep text-brand",
                  )}
                >
                  {i + 1}
                </span>
                <h3 className="text-title font-medium">{s.title}</h3>
                <p className="max-w-[240px] text-body text-ink-muted">{s.text}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
