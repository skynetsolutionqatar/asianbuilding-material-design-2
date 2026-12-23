import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { brands } from "@/content/home";
import { asset } from "@/lib/asset";

/** Warm-grey strip of partner logos. Logos are muted and come up to full strength on hover. */
export function BrandsStrip() {
  return (
    <section aria-label={brands.title} className="bg-surface-alt">
      <div className="wrap flex flex-wrap items-center gap-x-12 gap-y-6 py-9">
        <h2 className="flex-[0_0_200px] text-title font-medium">{brands.title}</h2>
        <Reveal
          as="ul"
          stagger={0.06}
          y={16}
          className="grid flex-[1_1_640px] grid-cols-[repeat(auto-fit,minmax(130px,1fr))] gap-3"
        >
          {brands.items.map((b) => (
            <li key={b.name} className="group grid h-16 place-items-center rounded-[12px] bg-white px-3">
              {/* SVGs are served as-is; the image optimiser doesn't handle SVG. */}
              <Image
                src={asset(b.logo)}
                alt={b.name}
                width={220}
                height={60}
                unoptimized
                className="h-auto w-full max-w-[150px] opacity-75 transition-opacity duration-150 group-hover:opacity-100"
              />
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
