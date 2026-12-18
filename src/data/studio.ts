/**
 * Everything the studio page says lives here: contact, packages, prices,
 * features, colour themes, FAQ and (later) the design previews per package.
 * Change wording or prices in this file — the page components only lay it out.
 */

export const studio = {
  name: "Crown & Seal Studio",
  wordmark: ["Crown", "Seal"] as const,
  subtitle: "Wedding invitation websites",
  tagline: "Your love. Your story. Forever.",
  city: "Kuala Lumpur",
  url: "https://crownandsealstudio.com",
};

/**
 * Contact. The number is never printed on the page (owner's choice):
 * buttons say "WhatsApp us" / "Call us" and only link to it.
 */
export const contact = {
  /** International format, digits only, for wa.me and tel: links. */
  phone: "60169456639",
  defaultMessage: "Hi Crown & Seal Studio! I'd like to know more about your wedding invitation websites.",
};

/** WhatsApp chat link with a pre-filled first message. */
export function whatsappLink(message: string = contact.defaultMessage): string {
  return `https://wa.me/${contact.phone}?text=${encodeURIComponent(message)}`;
}
export const callLink = `tel:+${contact.phone}`;

/** The live demo couple (shared with their permission). */
export const demo = {
  url: "https://saw-naw-wedding.crownandsealstudio.com",
  host: "saw-naw-wedding.crownandsealstudio.com",
  couple: "Saw Nyi Nyi Htoo & Naw Kelister",
};

export const languages = [
  { code: "my", label: "မြန်မာ", english: "Burmese" },
  { code: "en", label: "English", english: "English" },
  { code: "zh", label: "中文", english: "Chinese" },
  { code: "ms", label: "Bahasa Melayu", english: "Malay" },
] as const;

export type IconName =
  | "link" | "mail" | "globe" | "pencil" | "music" | "clock" | "pin"
  | "heart" | "photo" | "sparkle" | "list";

export const reasons: { icon: IconName; title: string; text: string }[] = [
  { icon: "link", title: "One link for everyone", text: "Share it on WhatsApp, Viber or Messenger. Nothing to print or post." },
  { icon: "mail", title: "RSVP in one tap", text: "Guests reply online and you see who's coming — no chasing replies." },
  { icon: "globe", title: "Every family's language", text: "Burmese, English, Chinese and Malay — properly written, not machine-translated." },
  { icon: "pencil", title: "Change it anytime", text: "Time or venue changed? We update it — the link your guests have stays the same." },
];

export const features: { icon: IconName; title: string; text: string }[] = [
  { icon: "mail", title: "Envelope opening", text: "A wax-seal envelope that opens to your invitation" },
  { icon: "music", title: "Your music", text: "A song of your choice plays softly" },
  { icon: "clock", title: "Live countdown", text: "Days, hours and minutes to the big day" },
  { icon: "pin", title: "Venue map", text: "Google Maps directions in one tap" },
  { icon: "heart", title: "Our Story", text: "How you met, told in a photo timeline" },
  { icon: "photo", title: "Photo gallery", text: "Pre-wedding photos in albums" },
  { icon: "sparkle", title: "Dress code", text: "Colour palette so guests match your day" },
  { icon: "list", title: "Couple dashboard", text: "Guest list, photos and theme in your hands" },
];

/** Colour themes — the same five presets as the wedding template. */
export const themes = [
  { name: "Romantic Luxury", sky: "#6f5a7a", bloom: "#e7a5b1", dot: "#c9a063", swatches: ["#6f5a7a", "#e7a5b1", "#c9a063", "#f7e6dc"] },
  { name: "Earthy Elegance", sky: "#8495a3", bloom: "#c9785e", dot: "#4d6247", swatches: ["#8495a3", "#c9785e", "#4d6247", "#f3ebe0"] },
  { name: "Lavender Romance", sky: "#6f5a8f", bloom: "#a88bc9", dot: "#b9a1d5", swatches: ["#6f5a8f", "#a88bc9", "#b9a1d5", "#f4eff8"] },
  { name: "Sage Garden", sky: "#5f7559", bloom: "#8fa583", dot: "#829477", swatches: ["#5f7559", "#8fa583", "#829477", "#f2f3ec"] },
  { name: "Midnight Elegance", sky: "#243b5a", bloom: "#a9946a", dot: "#a9946a", swatches: ["#243b5a", "#a9946a", "#5b7393", "#f1f0ec"] },
];

export type PackageId = "essential" | "classic" | "signature" | "premium";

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

export interface Package {
  id: PackageId;
  name: string;
  summary: string;
  price: number;
  /** "from RM …" for packages priced per project. */
  priceFrom?: boolean;
  popular?: boolean;
  includes: string[];
  /** Shown faded, to make clear what the next package adds. */
  notIncluded?: string[];
  designs: Design[];
}

export const packages: Package[] = [
  {
    id: "essential",
    name: "Essential",
    summary: "A beautiful one-page invitation",
    price: 199,
    includes: [
      "Envelope opening & invitation",
      "Countdown, venue map & music",
      "RSVP by WhatsApp button",
      "1 language · 1 design",
      "1 round of changes",
      "Online for 3 months",
    ],
    notIncluded: ["Online RSVP form", "Gallery & Our Story"],
    designs: [],
  },
  {
    id: "classic",
    name: "Classic",
    summary: "One page with online RSVP",
    price: 399,
    includes: [
      "Everything in Essential",
      "Online RSVP form",
      "Guest list link for the couple",
      "Photo gallery on the page",
      "2 languages",
      "2 rounds of changes",
      "Online for 6 months",
    ],
    notIncluded: ["Our Story & separate pages"],
    designs: [],
  },
  {
    id: "signature",
    name: "Signature",
    summary: "The full invitation website",
    price: 699,
    popular: true,
    includes: [
      "Everything in Classic",
      "Opening page & menu bar",
      "Our Story, Gallery & RSVP pages",
      "Dress code section",
      "Up to 4 languages",
      "3 rounds of changes",
      "Online for 12 months",
    ],
    designs: [
      { name: "Royal Envelope", image: "/images/demo/phone-opening.jpg", demoUrl: demo.url },
    ],
  },
  {
    id: "premium",
    name: "Premium",
    summary: "Custom design + your own dashboard",
    price: 899,
    priceFrom: true,
    includes: [
      "Everything in Signature",
      "Couple dashboard",
      "Upload & arrange your own photos",
      "Change theme & language yourselves",
      "Custom design touches",
      "Changes until the wedding day",
      "Online for 12 months",
    ],
    designs: [],
  },
];

export const addOns = [
  { label: "Extra language", price: "RM 50" },
  { label: "Rush, 48 hours (ready-made design)", price: "RM 80" },
  { label: "Rush, 3–4 days (custom design)", price: "RM 150" },
  { label: "6 more months online", price: "RM 50" },
  { label: "Your own .com address", price: "RM 99/yr" },
];

export const launchOffer = "Launch offer — 20% off for our first 5 couples";
export const paymentNote = "50% deposit to start · balance before your link goes to guests · ready in 5–7 days";

export function packageMessage(p: Package): string {
  const price = `${p.priceFrom ? "from " : ""}RM ${p.price}`;
  return `Hi Crown & Seal Studio! I'm interested in the ${p.name} package (${price}).`;
}

export const steps = [
  { title: "Choose a package", text: "Message us on WhatsApp or send the form below." },
  { title: "Send your details", text: "Names, date, venue, photos and the words you'd like." },
  { title: "Preview & adjust", text: "We send you a private preview link and fine-tune it together." },
  { title: "Share your link", text: "Send it to your guests and watch the RSVPs arrive." },
];

export const faqs = [
  { q: "How long does it take?", a: "Usually 5–7 days after we receive your details. Need it sooner? Add rush: Essential, Classic and any ready-made design in 48 hours (RM 80); a custom design in 3–4 days (RM 150). Rush time starts once we have all your details and photos." },
  { q: "Do guests need to install anything?", a: "No. It's a normal link — it opens in any phone's browser." },
  { q: "Can we change details after sharing?", a: "Yes. We update the website and the link stays the same." },
  { q: "How do we pay?", a: "Bank transfer or e-wallet. 50% to start, the rest before you share the link." },
  { q: "Can you write it in Burmese?", a: "Yes — Burmese, English, Chinese and Malay, written carefully by people, not a translator app." },
  { q: "What happens after the wedding?", a: "Your site stays online for your package's period. Extend it anytime to keep the memories." },
];

export const nav = [
  { href: "#features", label: "Features" },
  { href: "#demo", label: "Live demo" },
  { href: "#packages", label: "Packages" },
  { href: "#how", label: "How it works" },
  { href: "#faq", label: "FAQ" },
];
