import { StarIcon } from "@/components/icons";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { testimonials } from "@/content/home";
import { cn } from "@/lib/cn";

export function Testimonials() {
  return (
    <section className="section-pad">
      <div className="wrap flex flex-col gap-10">
        <SectionHeader
          eyebrow={testimonials.eyebrow}
          title={testimonials.title}
          aside={
            <div className="flex items-center gap-3.5">
              <span className="text-stat">{testimonials.rating}</span>
              <span className="flex flex-col">
                <span role="img" aria-label={`Rated ${testimonials.rating} out of 5`} className="flex gap-0.5 text-brand">
                  {Array.from({ length: 5 }, (_, i) => (
                    <StarIcon key={i} />
                  ))}
                </span>
                <span className="text-body text-ink-muted">{testimonials.reviews}</span>
              </span>
            </div>
          }
        />

        <Reveal stagger={0.12} className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-4">
          {testimonials.quotes.map((t, i) => (
            <figure
              key={i}
              className={cn(
                "m-0 flex flex-col justify-between gap-7 rounded-md p-8",
                t.dark ? "bg-surface-deep text-white" : "bg-surface-alt",
              )}
            >
              <blockquote className="m-0 text-lead">“{t.quote}”</blockquote>
              <figcaption className="flex flex-col">
                <span className="text-title font-medium">{t.name}</span>
                <span className={cn("text-body", t.dark ? "text-on-deep-muted" : "text-ink-muted")}>{t.role}</span>
              </figcaption>
            </figure>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
