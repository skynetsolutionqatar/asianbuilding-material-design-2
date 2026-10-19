import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { ArrowUpRight } from "@/components/icons";
import { cn } from "@/lib/cn";

/*
 * V4 Home button set (design system v4: 50px tall, 12px 24px, 8px radius, 16/24 medium).
 * dark = primary on light grounds · orange = CTA on charcoal · white = on charcoal
 * line = outlined on light · line-white = outlined on charcoal
 */
export type ButtonVariant = "dark" | "orange" | "white" | "line" | "line-white";

const variants: Record<ButtonVariant, string> = {
  dark: "border-transparent bg-action text-on-action hover:bg-brand hover:text-on-brand",
  orange: "border-transparent bg-brand text-on-brand hover:bg-brand-strong",
  white: "border-transparent bg-white text-ink hover:bg-brand hover:text-on-brand",
  line: "bg-transparent text-ink border-ink hover:bg-ink hover:text-white",
  "line-white": "bg-transparent text-white border-white/60 hover:bg-white hover:text-ink",
};

type Common = {
  variant?: ButtonVariant;
  arrow?: boolean;
  className?: string;
  children: ReactNode;
};

type AsLink = Common & { href: string } & Omit<ComponentPropsWithoutRef<"a">, keyof Common | "href">;
type AsButton = Common & { href?: undefined } & Omit<ComponentPropsWithoutRef<"button">, keyof Common>;

export function buttonClasses(variant: ButtonVariant = "dark", className?: string) {
  return cn(
    "group/btn inline-flex h-[50px] shrink-0 items-center justify-center gap-2.5 whitespace-nowrap rounded-sm border px-6 py-3 text-nav font-medium no-underline",
    "transition-[background-color,color,border-color] duration-150",
    variants[variant],
    className,
  );
}

/** Small rounded button, sentence case, optional arrow. Renders a link when `href` is set. */
export function Button(props: AsLink | AsButton) {
  const { variant = "dark", arrow, className, children, ...rest } = props;
  const classes = buttonClasses(variant, className);
  const content = (
    <>
      {children}
      {arrow && (
        <ArrowUpRight className="transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
      )}
    </>
  );

  if (typeof rest.href === "string") {
    const { href, ...a } = rest as AsLink;
    if (/^(https?:|mailto:|tel:|#)/.test(href)) {
      return (
        <a href={href} className={classes} {...a}>
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} {...a}>
        {content}
      </Link>
    );
  }

  const { type = "button", ...b } = rest as AsButton;
  return (
    <button type={type} className={classes} {...b}>
      {content}
    </button>
  );
}
