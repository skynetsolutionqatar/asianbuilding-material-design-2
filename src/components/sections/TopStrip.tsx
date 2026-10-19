import { contact, topStrip } from "@/content/home";

/** Charcoal bar above the header: address, hours, phone, email, Arabic switch. */
export function TopStrip() {
  return (
    <div className="bg-surface-deep text-label text-on-deep-muted">
      <div className="wrap flex flex-wrap justify-between gap-x-6 gap-y-1.5 py-2">
        {/* Address is repeated in the footer; hidden on phones to keep this bar to one line. */}
        <span className="hidden self-center md:block">{topStrip}</span>
        <span className="flex w-full justify-between gap-5 md:w-auto [&_a]:inline-flex [&_a]:min-h-6 [&_a]:items-center [&_a]:whitespace-nowrap [&_a]:text-white [&_a]:no-underline [&_a:hover]:text-brand-text-inverse">
          <a href={contact.phoneHref}>{contact.phone}</a>
          <a href={contact.emailHref}>{contact.email}</a>
          <a href="#" lang="ar" className="font-arabic">
            العربية
          </a>
        </span>
      </div>
    </div>
  );
}
