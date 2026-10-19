import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { Placeholder } from "@/components/ui/Placeholder";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { readyStock } from "@/content/home";
import { cn } from "@/lib/cn";

export function ReadyStock() {
  return (
    <section className="section-pad bg-surface-alt">
      <div className="wrap flex flex-col gap-10">
        <SectionHeader
          eyebrow={readyStock.eyebrow}
          title={readyStock.title}
          aside={<p className="max-w-[380px] text-body text-ink-muted">{readyStock.aside}</p>}
        />

        <Reveal as="ul" stagger={0.1} className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-4">
          {readyStock.items.map((item) => (
            <li
              key={item.name}
              className="group flex flex-col gap-3.5 rounded-md border border-line bg-white p-4 transition-[border-color,box-shadow] duration-150 hover:border-brand hover:shadow-card"
            >
              {item.image ? (
                <Photo
                  src={item.image}
                  alt={item.alt}
                  sizes="(min-width: 1200px) 270px, (min-width: 640px) 45vw, 100vw"
                  className="h-[200px] rounded-md"
                  imgClassName="transition-transform duration-700 ease-out-soft group-hover:scale-105"
                />
              ) : (
                <Placeholder
                  label={`Product photo placeholder: ${item.alt}`}
                  caption="[Product photo]"
                  className="h-[200px] rounded-md bg-placeholder-soft!"
                />
              )}
              <div className="flex items-center justify-between gap-2 text-label">
                <span className="text-ink-muted">[Brand]</span>
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 font-medium",
                    item.inStock ? "text-success" : "text-brand-text",
                  )}
                >
                  <i
                    aria-hidden
                    className={cn("block size-2 rounded-pill", item.inStock ? "bg-success" : "bg-brand")}
                  />
                  {item.inStock ? "In stock" : "Order in 3–5 days"}
                </span>
              </div>
              <h3 className="text-title font-medium">{item.name}</h3>
              <span className="text-body text-ink-muted">{item.spec}</span>
              <Button href="#" variant="line" className="mt-auto w-full">
                Request price<span className="sr-only">: {item.name}</span>
              </Button>
            </li>
          ))}
        </Reveal>

        <p className="text-label text-ink-muted">{readyStock.note}</p>
      </div>
    </section>
  );
}
