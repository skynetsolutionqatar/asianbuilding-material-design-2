import { Placeholder } from "@/components/ui/Placeholder";
import { Photo } from "@/components/ui/Photo";
import type { categories } from "@/content/home";

/** White card with photo, group tag, title, description and "[ view range ]" link text. */
export function CategoryCard({ cat }: { cat: (typeof categories)[number] }) {
  return (
    <a
      href="#"
      className="group flex h-full flex-col overflow-hidden rounded-md border border-line bg-white text-ink no-underline transition-[border-color,box-shadow] duration-150 hover:border-brand hover:shadow-card"
    >
      {cat.image ? (
        <Photo
          src={cat.image}
          alt=""
          sizes="(min-width: 1200px) 280px, (min-width: 640px) 45vw, 100vw"
          className="h-[110px] sm:h-[180px]"
          imgClassName="transition-transform duration-700 ease-out-soft group-hover:scale-105"
        />
      ) : (
        <Placeholder caption={`[Photo — ${cat.photo}]`} className="h-[110px] max-sm:p-3! max-sm:text-micro! sm:h-[180px]" />
      )}
      {/* Phones show two compact cards per row: tag, title and link only. */}
      <div className="flex grow flex-col gap-1.5 px-3.5 pt-3.5 pb-4 sm:gap-2.5 sm:px-5 sm:pt-[22px] sm:pb-6">
        <span className="text-caption font-medium text-brand-text sm:text-label">{cat.group}</span>
        <h3 className="text-[17px] leading-[1.25] font-medium sm:text-heading">{cat.title}</h3>
        <p className="hidden text-body text-ink-muted sm:block">{cat.desc}</p>
        <span className="mt-auto pt-1.5 text-label font-medium uppercase transition-colors group-hover:text-brand-text sm:text-nav">
          [ view range ]
        </span>
      </div>
    </a>
  );
}
