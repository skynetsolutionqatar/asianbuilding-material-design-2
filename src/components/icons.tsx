import type { SVGProps } from "react";

/* Line icons from the V4 Home artboard (1.5–1.75px stroke). Decorative by default. */

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function base({ size = 24, ...rest }: IconProps, viewBox = "0 0 24 24") {
  return {
    width: size,
    height: size,
    viewBox,
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.75,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
    focusable: false,
    ...rest,
  };
}

/* ---------- UI ---------- */

export function ArrowUpRight({ size = 16, ...p }: IconProps) {
  return (
    <svg {...base({ size, ...p }, "0 0 16 16")} strokeLinecap="square" strokeLinejoin="miter">
      <path d="M3 13L13 3M6 3h7v7" />
    </svg>
  );
}
export function ChevronDown({ size = 12, ...p }: IconProps) {
  return (
    <svg {...base({ size, ...p }, "0 0 16 16")} strokeWidth={1.8}>
      <path d="M3 6l5 5 5-5" />
    </svg>
  );
}
export function MenuIcon({ size = 22, ...p }: IconProps) {
  return (
    <svg {...base({ size, ...p })}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}
export function CloseIcon({ size = 22, ...p }: IconProps) {
  return (
    <svg {...base({ size, ...p })}>
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}
export function CheckIcon({ size = 14, ...p }: IconProps) {
  return (
    <svg {...base({ size, ...p }, "0 0 16 16")} strokeWidth={2}>
      <path d="M3.5 8.5l3 3 6-7" />
    </svg>
  );
}
export function StarIcon({ size = 16, ...p }: IconProps) {
  return (
    <svg {...base({ size, ...p })} fill="currentColor" stroke="none">
      <path d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17l-5.9 3.3 1.3-6.5-4.9-4.5 6.6-.8z" />
    </svg>
  );
}
export function WhatsAppIcon({ size = 16, ...p }: IconProps) {
  return (
    <svg {...base({ size, ...p })} strokeWidth={1.6}>
      <path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z" />
    </svg>
  );
}

/* ---------- Features (24 grid) ---------- */

export function ShieldIcon(p: IconProps) {
  return (
    <svg {...base(p)}>
      <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />
      <path d="M8.5 12l2.5 2.5 4.5-5" />
    </svg>
  );
}
export function BoxIcon(p: IconProps) {
  return (
    <svg {...base(p)}>
      <path d="M3 8l9-5 9 5v8l-9 5-9-5z" />
      <path d="M3 8l9 5 9-5M12 13v8" />
    </svg>
  );
}
export function TruckIcon(p: IconProps) {
  return (
    <svg {...base(p)}>
      <path d="M3 10h12v8H3zM15 13h4l3 3v2h-7z" />
      <circle cx="7" cy="19" r="1.8" />
      <circle cx="18" cy="19" r="1.8" />
    </svg>
  );
}
export function TagIcon(p: IconProps) {
  return (
    <svg {...base(p)}>
      <path d="M20 12l-8 8-9-9V3h8z" />
      <circle cx="7.5" cy="7.5" r="1.5" />
    </svg>
  );
}
export function CardIcon(p: IconProps) {
  return (
    <svg {...base(p)}>
      <path d="M3 7h18v12H3zM3 11h18M7 15h4" />
    </svg>
  );
}

export const icons = {
  shield: ShieldIcon,
  box: BoxIcon,
  truck: TruckIcon,
  tag: TagIcon,
  card: CardIcon,
} as const;

export type IconName = keyof typeof icons;

export function Icon({ name, ...p }: IconProps & { name: IconName }) {
  const C = icons[name];
  return <C {...p} />;
}

/* ---------- Brand motif ---------- */

/** The arch-and-bars mark from the logo, used large and faded. */
export function ArchMotif({
  stroke = "currentColor",
  weight = "regular",
  ...p
}: SVGProps<SVGSVGElement> & { weight?: "regular" | "bold" }) {
  const [arch, bars] = weight === "bold" ? [14, 10] : [12, 8];
  return (
    <svg viewBox="0 0 200 240" fill="none" aria-hidden focusable={false} {...p}>
      <path d="M20 240 V100 A80 80 0 0 1 180 100 V240" stroke={stroke} strokeWidth={arch} />
      <path d="M60 240V110M84 240V86M108 240V80M132 240V86M156 240V110" stroke={stroke} strokeWidth={bars} />
    </svg>
  );
}
