/*
 * All copy for the V4 Home page, taken from the Claude Design artboard "V4 · Home".
 * Bracketed values like [+974 XXXX XXXX] are placeholders the client must supply.
 * DUMMY NUMBERS: stats, founding year, rating, review count, hours and response times
 * are made-up example values. Confirm the real figures with the client before launch.
 * Internal pages are not built yet, so every internal link points to "#".
 */
import type { IconName } from "@/components/icons";

export const contact = {
  phone: "[+974 XXXX XXXX]",
  phoneHref: "tel:+97400000000",
  email: "[sales@yourdomain.qa]",
  emailHref: "#",
  whatsappHref: "#",
  address: "[Street], Industrial Area",
  city: "Doha, State of Qatar",
  hours: "Sat–Thu 7:00–19:00",
};

export const topStrip = `Showroom & warehouse · [Street], Industrial Area, Doha · ${contact.hours}`;

export const nav = [
  { label: "Home", href: "#", current: true },
  { label: "About us", href: "#" },
  { label: "Products", href: "#" },
  { label: "Cement & concrete", href: "#" },
  { label: "Contact us", href: "#" },
];

export const hero = {
  eyebrow: "Building materials trading · Qatar",
  title: "Building materials for every project in Qatar",
  lead: "We import, stock and supply genuine construction, finishing and MEP materials — wholesale for the trade, retail for everyone, from our Doha warehouse.",
  primary: { label: "Browse products", href: "#" },
  secondary: { label: "Request a price list", href: "#" },
  trust: [
    { icon: "shield", label: "Genuine brands" },
    { icon: "box", label: "Ready stock in Doha" },
    { icon: "truck", label: "Delivery across Qatar" },
  ] satisfies { icon: IconName; label: string }[],
  photo: { src: "/hero/hero1.jpg", alt: "ABM warehouse aisles with racked building materials" },
  stockStat: { value: "2,500+", label: "Products in stock today" },
};

export const brands = {
  title: "Brands we trade",
  // DUMMY LOGOS — fictional brands from the 01 design, for layout only (public/brands/).
  // Replace with the client's real partner logos (with permission) before launch.
  items: [
    { name: "Gulfcrete", logo: "/brands/gulfcrete.svg" },
    { name: "Ferroline", logo: "/brands/ferroline.svg" },
    { name: "Stonebridge", logo: "/brands/stonebridge.svg" },
    { name: "DuneCoat", logo: "/brands/dunecoat.svg" },
    { name: "Pipemax", logo: "/brands/pipemax.svg" },
    { name: "Voltaline", logo: "/brands/voltaline.svg" },
  ],
};

export const whoWeAre = {
  eyebrow: "Who we are",
  title: "A Qatar trading house for building materials",
  body: "Asian Building Materials Co. W.L.L imports and distributes construction, finishing and MEP materials across Qatar. We buy direct from manufacturers and authorised distributors, hold deep stock at our Industrial Area warehouse, and sell at fair trade prices to contractors, resellers and homeowners.",
  points: [
    "Genuine, traceable products",
    "Wholesale and retail pricing",
    "Import on request",
    "Trade accounts and credit",
  ],
  photos: {
    team: { src: "/about/1.jpg", alt: "ABM sales team serving a customer at the trade counter" },
    showroom: { src: "/about/2.jpg", alt: "Tile and stone showroom with large-format slab displays" },
  },
  since: { value: "2008", label: "Trading in Qatar since" },
  cta: { label: "More about us", href: "#" },
};

export const stats = [
  { value: "2,500", accent: "+", label: "Products in stock" },
  { value: "60", accent: "+", label: "Brands traded" },
  { value: "1,200", accent: "+", label: "Trade customers" },
  { value: "Same", accent: "-", tail: "day", label: "Dispatch in Doha" },
];

export const categoryTabs = ["All", "Structural", "Finishing", "MEP", "Site supplies"] as const;
export type CategoryGroup = Exclude<(typeof categoryTabs)[number], "All">;

export const categories: {
  group: CategoryGroup;
  title: string;
  desc: string;
  photo: string;
  image?: string;
}[] = [
  { group: "Structural", title: "Cement & concrete", desc: "OPC, SRC, white cement, adhesives, grout and admixtures.", photo: "cement bags", image: "/product/cement.jpg" },
  { group: "Structural", title: "Steel & metal", desc: "Rebar, mesh, binding wire, GI sheets, angles and channels.", photo: "rebar bundles", image: "/product/rebar.jpg" },
  { group: "Structural", title: "Blocks & pavers", desc: "Hollow, solid and thermal blocks, interlock and kerbs.", photo: "stacked blocks", image: "/product/stacked-blocks.jpg" },
  { group: "Finishing", title: "Tiles & flooring", desc: "Ceramic, porcelain, marble, skirting and trims.", photo: "tile display", image: "/product/tiles-display.jpg" },
  { group: "Finishing", title: "Paints & gypsum", desc: "Paints, primers, putty, boards and ceiling systems.", photo: "paint cans", image: "/product/paint-cans.jpg" },
  { group: "MEP", title: "Plumbing & sanitary", desc: "UPVC/PPR pipes, fittings, valves, tanks and sanitary ware.", photo: "pipes & fittings", image: "/product/pipes.jpg" },
  { group: "MEP", title: "Electrical", desc: "Cables, conduits, switches, sockets, DBs and lighting.", photo: "cable drums", image: "/product/cable-drums.jpg" },
  { group: "Site supplies", title: "Hardware, tools & safety", desc: "Fasteners, tools, PPE, signage and site consumables.", photo: "tools & PPE", image: "/product/tools.jpg" },
];

export const readyStock = {
  eyebrow: "Ready stock",
  title: "Fast-moving items, in stock now",
  aside: "Collect today from our warehouse or get it delivered to site. Ask for trade prices on bulk quantities.",
  note: "Product names and specs are examples — replace with ABM's real fast-moving lines.",
  items: [
    { name: "OPC Cement, 50 kg bag", spec: "Type I · ASTM C150 · pallet of 40", inStock: true, image: "/product/cement.jpg", alt: "Cement bags" },
    { name: "Deformed rebar, 16 mm", spec: "Grade 60 · 12 m lengths · per tonne", inStock: true, image: "/product/rebar.jpg", alt: "Rebar bundles" },
    { name: "Porcelain tile, 60 × 60 cm", spec: "Matt grey · R10 · box of 4 (1.44 m²)", inStock: true, image: "/product/tiles-display.jpg", alt: "Porcelain tile slabs on showroom display racks" },
    { name: "UPVC drainage pipe, 110 mm", spec: "Class B · 6 m length · BS EN 1401", inStock: false, image: "/product/pipes.jpg", alt: "UPVC pipes and fittings" },
  ] as { name: string; spec: string; inStock: boolean; image?: string; alt: string }[],
};

export const howWeSupply = {
  eyebrow: "How we supply",
  title: "Wholesale, retail and project supply",
  body: "A truckload for a tower or a few bags for a repair — priced fairly and ready when you need it.",
  cta: { label: "Talk to sales", href: "#" },
  cards: [
    { title: "Wholesale & bulk", text: "Trade rates by the pallet or truckload for contractors and resellers.", image: "/supply/1.jpg", alt: "Pallets on a trailer" },
    { title: "Project supply", text: "Priced BOQs, fixed project rates and scheduled deliveries to site.", image: "/supply/2.jpg", alt: "Delivery at a construction site" },
    { title: "Import on request", text: "Brands or specs we don't stock, sourced and shipped for you.", image: "/supply/3.jpg", alt: "Shipping containers at port" },
  ],
};

export const whyAbm = {
  eyebrow: "Why ABM",
  title: "A trading partner you can rely on",
  body: "Contractors, resellers and homeowners come back for the same reasons: genuine stock, fair prices and straight answers.",
  photo: { src: "/hero/hero2.jpg", alt: "Forklift loading materials in the ABM warehouse" },
  features: [
    { icon: "shield", title: "Genuine, certified products", text: "Bought from manufacturers and authorised distributors, with data sheets and test certificates." },
    { icon: "tag", title: "Competitive trade pricing", text: "Direct sourcing and volume buying keep our wholesale rates sharp." },
    { icon: "box", title: "Ready stock in Doha", text: "Thousands of items held locally — no waiting on shipments for everyday materials." },
    { icon: "card", title: "Trade accounts & credit", text: "Credit terms for registered companies, with monthly statements." },
  ] satisfies { icon: IconName; title: string; text: string }[],
};

export const howToOrder = {
  eyebrow: "How to order",
  title: "From your list to your site",
  steps: [
    { title: "Send your list", text: "By form, email or WhatsApp — a photo of a handwritten list is fine." },
    { title: "Get your quote", text: "Itemised prices and stock status within 4 working hours." },
    { title: "Confirm & pay", text: "Cash, card, transfer — or on account for trade customers." },
    { title: "Collect or receive", text: "Pick up from the warehouse or get it delivered to site." },
  ],
};

export const testimonials = {
  eyebrow: "Customer reviews",
  title: "What our customers say",
  rating: "4.8",
  reviews: "320 Google reviews",
  quotes: [
    { quote: "[Customer review — one or two sentences about stock availability or pricing.]", name: "[Name]", role: "[Role, Company]" },
    { quote: "[Customer review — one or two sentences about delivery or service.]", name: "[Name]", role: "[Role, Company]", dark: true },
    { quote: "[Customer review — one or two sentences about trade account or quotes.]", name: "[Name]", role: "[Role, Company]" },
  ],
};

export const faq = {
  eyebrow: "FAQs",
  title: "Common questions about buying from us",
  body: "Answers on pricing, stock, brands, delivery and trade accounts.",
  cta: { label: "Contact sales", href: "#" },
  items: [
    { q: "Do you sell wholesale and retail?", a: "Both. Trade pricing on bulk orders for contractors and resellers; smaller quantities for walk-in customers at the showroom." },
    { q: "Are your products genuine and certified?", a: "Yes — bought from manufacturers and authorised distributors, with data sheets and certificates for approvals." },
    { q: "Can you import a brand you don't stock?", a: "Often, yes. Send the brand, spec and quantity and we'll confirm price and lead time." },
    { q: "Do you deliver across Qatar?", a: "Yes — same day within Doha for orders confirmed before 12:00, scheduled runs to outer areas." },
    { q: "How do I open a trade account?", a: "Registered companies apply with a CR copy and trade references; ask sales for the form." },
  ],
};

export const cta = {
  title: "Ready to price your",
  accent: "next project?",
  body: "Send your material list or BOQ and get an itemised quote with stock status and delivery date.",
  primary: { label: "Get a quote", href: "#" },
  secondary: { label: "WhatsApp us", href: contact.whatsappHref },
};

export const footer = {
  about: "Importers, wholesalers and retailers of construction, finishing and MEP materials in Qatar.",
  arabicName: "مواد البناء الآسيوية",
  columns: [
    { title: "Quick links", links: ["Home", "About us", "Products", "Contact us"] },
    { title: "Products", links: ["Cement & concrete", "Steel & metal", "Tiles & finishing", "Plumbing & electrical"] },
  ],
  legal: "© 2026 Asian Building Materials Co. W.L.L. All rights reserved. CR No. [XXXXX]",
  socials: ["Facebook", "Instagram", "LinkedIn"],
};
