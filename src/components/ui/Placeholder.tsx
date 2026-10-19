import { cn } from "@/lib/cn";

/**
 * Striped stand-in for photography that hasn't been supplied yet.
 * `label` is read by screen readers; `caption` is the visible note for the client.
 */
export function Placeholder({
  label,
  caption,
  tone = "light",
  className,
  center,
}: {
  /** Omit for decorative placeholders (e.g. inside a labelled card link). */
  label?: string;
  caption?: string;
  tone?: "light" | "deep";
  className?: string;
  center?: boolean;
}) {
  return (
    <div
      role={label ? "img" : undefined}
      aria-label={label || undefined}
      aria-hidden={label ? undefined : true}
      className={cn(
        "flex overflow-hidden p-[18px] text-label",
        tone === "deep" ? "ph-deep" : "ph",
        center ? "items-center justify-center text-center" : "items-end",
        className,
      )}
    >
      {caption && <span aria-hidden>{caption}</span>}
    </div>
  );
}
