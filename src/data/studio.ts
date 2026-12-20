/**
 * The studio's facts that are the same in every language: contact, prices,
 * colour themes, the live demo and (later) design previews per package.
 * All wording (English + Burmese) is in ./content.ts.
 */

export const studio = {
  name: "Crown & Seal Studio",
  wordmark: ["Crown", "Seal"] as const,
  subtitle: "Wedding invitation websites",
  url: "https://crownandsealstudio.com",
};

/**
 * Contact. The number is never printed on the page (owner's choice):
 * buttons only link to it.
 */
export const contact = {
  /** International format, digits only, for wa.me and tel: links. */
  phone: "60169456639",
};

/** WhatsApp chat link with a pre-filled first message. */
export function whatsappLink(message: string): string {
  return `https://wa.me/${contact.phone}?text=${encodeURIComponent(message)}`;
}
export const callLink = `tel:+${contact.phone}`;

/**
 * Link-preview pictures (public/og/og-<locale>.jpg, made by `npm run generate:og`).
 * Bump the version whenever they change, so WhatsApp/Facebook fetch the new one.
 */
export const OG_VERSION = 1;
export function ogImage(locale: "en" | "my", alt: string) {
  return { url: `/og/og-${locale}.jpg?v=${OG_VERSION}`, width: 1200, height: 630, alt };
}

/** The live demo couple (shared with their permission). */
export const demo = {
  url: "https://saw-naw-wedding.crownandsealstudio.com",
  host: "saw-naw-wedding.crownandsealstudio.com",
  couple: "Saw Nyi Nyi Htoo & Naw Kelister",
};

/** Languages an invitation can be written in (shown in their own script). */
export const languages = [
  { code: "my", label: "မြန်မာ" },
  { code: "en", label: "English" },
  { code: "zh", label: "中文" },
  { code: "ms", label: "Bahasa Melayu" },
] as const;
export type LanguageCode = (typeof languages)[number]["code"];

export type IconName =
  | "link" | "mail" | "globe" | "pencil" | "music" | "clock" | "pin"
  | "heart" | "photo" | "sparkle" | "list";

/** Icons for the "why" cards and the feature list, in the same order as their text in content.ts. */
export const reasonIcons: IconName[] = ["link", "mail", "globe", "pencil"];
export const featureIcons: IconName[] = ["mail", "music", "clock", "pin", "heart", "photo", "sparkle", "list"];

/** Colour themes — the same five presets as the wedding template (names are product names, not translated). */
export const themes = [
  { name: "Romantic Luxury", sky: "#6f5a7a", bloom: "#e7a5b1", dot: "#c9a063", swatches: ["#6f5a7a", "#e7a5b1", "#c9a063", "#f7e6dc"] },
  { name: "Earthy Elegance", sky: "#8495a3", bloom: "#c9785e", dot: "#4d6247", swatches: ["#8495a3", "#c9785e", "#4d6247", "#f3ebe0"] },
  { name: "Lavender Romance", sky: "#6f5a8f", bloom: "#a88bc9", dot: "#b9a1d5", swatches: ["#6f5a8f", "#a88bc9", "#b9a1d5", "#f4eff8"] },
  { name: "Sage Garden", sky: "#5f7559", bloom: "#8fa583", dot: "#829477", swatches: ["#5f7559", "#8fa583", "#829477", "#f2f3ec"] },
  { name: "Midnight Elegance", sky: "#243b5a", bloom: "#a9946a", dot: "#a9946a", swatches: ["#243b5a", "#a9946a", "#5b7393", "#f1f0ec"] },
];

export type PackageId = "essential" | "classic" | "signature" | "premium" | "royal";

/**
 * A finished design customers can preview inside a package.
 * Add one entry to a package's `designs` when a new template is ready
 * (the design cards section is switched on once packages have designs).
 */
export interface Design {
  name: string;
  /** Screenshot in /public/images/designs/, phone-shaped (9:19.5). */
  image: string;
  demoUrl: string;
}

/** Package names are brand names (same in every language); what's included is in content.ts. */
export interface Package {
  id: PackageId;
  name: string;
  price: number;
  /** "from RM …" for packages priced per project. */
  priceFrom?: boolean;
  popular?: boolean;
  /** Referral: what the couple saves and what the person who referred them earns (RM, package price only). */
  referral: { discount: number; reward: number };
  designs: Design[];
}

export const packages: Package[] = [
  { id: "essential", name: "Essential", price: 229, referral: { discount: 10, reward: 20 }, designs: [] },
  { id: "classic", name: "Classic", price: 399, referral: { discount: 20, reward: 30 }, designs: [] },
  {
    id: "signature",
    name: "Signature",
    price: 699,
    popular: true,
    referral: { discount: 40, reward: 50 },
    designs: [{ name: "Royal Envelope", image: "/images/demo/phone-opening.jpg", demoUrl: demo.url }],
  },
  { id: "premium", name: "Premium", price: 899, referral: { discount: 50, reward: 60 }, designs: [] },
  /** Made from scratch for one couple; shown as a wide card under the other four. */
  { id: "royal", name: "Royal", price: 1499, priceFrom: true, referral: { discount: 70, reward: 100 }, designs: [] },
];

/** "1,499" — prices are written the same way in every language. */
export function formatPrice(price: number): string {
  return price.toLocaleString("en-US");
}

/** Biggest referral amounts, for "save up to RM 70" / "earn up to RM 100". */
export const referralMax = {
  discount: Math.max(...packages.map((p) => p.referral.discount)),
  reward: Math.max(...packages.map((p) => p.referral.reward)),
};

/** Referral codes look like CS7KQ2 (no 0/O, 1/I/L to avoid mix-ups). */
export const REFERRAL_CODE = /^CS[A-HJKMNP-Z2-9]{4}$/;
export function referralLink(code: string, locale: "en" | "my"): string {
  return `${studio.url}${locale === "my" ? "/my" : "/"}?ref=${code}`;
}

export const sectionIds = { features: "features", demo: "demo", packages: "packages", how: "how", faq: "faq", contact: "contact" };
