import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export type EyebrowTone = "default" | "on-brand" | "inverse";

/* v4 spec: 30px tall, 1px outline, 61px radius, 2px 16px padding, 10px dot, 16/24 medium. */
const tones: Record<EyebrowTone, { pill: string; dot: string }> = {
  default: { pill: "border-ink text-ink", dot: "bg-brand" },
  /** On the orange band: charcoal outline and dot. */
  "on-brand": { pill: "border-on-brand text-on-brand", dot: "bg-on-brand" },
  inverse: { pill: "border-on-deep-muted text-on-deep", dot: "bg-brand" },
};

/** Section label: outlined pill with an orange dot, sentence case. */
export function Eyebrow({
  tone = "default",
  className,
  children,
}: {
  tone?: EyebrowTone;
  className?: string;
  children: ReactNode;
}) {
  const t = tones[tone];
  return (
    <span
      className={cn(
        "inline-flex h-[30px] items-center gap-2.5 rounded-eyebrow border px-4 py-0.5 text-nav font-medium whitespace-nowrap",
        t.pill,
        className,
      )}
    >
      <i aria-hidden className={cn("block size-2.5 shrink-0 rounded-pill", t.dot)} />
      {children}
    </span>
  );
}
