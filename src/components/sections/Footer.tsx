import { Reveal } from "@/components/motion/Reveal";
import { Logo } from "@/components/ui/Logo";
import { contact, footer } from "@/content/home";

const link = "text-on-deep-muted no-underline transition-colors hover:text-brand-text-inverse";

export function Footer() {
  return (
    <footer className="bg-surface-deep text-on-deep-muted">
      <div className="wrap flex flex-col gap-14 pt-[72px] pb-7">
        <Reveal stagger={0.08} className="flex flex-wrap gap-10">
          <div className="flex flex-[1.4_1_280px] flex-col gap-[18px]">
            <Logo variant="white" height={56} className="self-start" />
            <p className="max-w-[320px] text-body">{footer.about}</p>
            <span lang="ar" dir="rtl" className="self-start font-arabic text-white">
              {footer.arabicName}
            </span>
          </div>
          {footer.columns.map((col) => (
            <nav key={col.title} aria-label={col.title} className="flex flex-[1_1_160px] flex-col gap-3">
              <h3 className="mb-1.5 text-accordion font-semibold text-white">{col.title}</h3>
              {col.links.map((l) => (
                <a key={l} href="#" className={link}>
                  {l}
                </a>
              ))}
            </nav>
          ))}
          <div className="flex flex-[1_1_220px] flex-col gap-3">
            <h3 className="mb-1.5 text-accordion font-semibold text-white">Contact info</h3>
            <a href={contact.phoneHref} className={link}>
              {contact.phone}
            </a>
            <a href={contact.emailHref} className={link}>
              {contact.email}
            </a>
            <address className="text-white not-italic">
              {contact.address}
              <br />
              {contact.city}
            </address>
          </div>
        </Reveal>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line-deep pt-6 text-label text-on-deep-subtle">
          <span>{footer.legal}</span>
          <span className="flex gap-5">
            {footer.socials.map((s) => (
              <a key={s} href="#" className={`${link} inline-flex min-h-11 items-center`}>
                {s}
              </a>
            ))}
          </span>
        </div>
      </div>
    </footer>
  );
}
