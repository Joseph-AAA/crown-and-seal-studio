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
export const OG_VERSION = 3;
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

/** One colour choice of a design: its name (a product name, not translated) and 4 colour dots. */
export interface DesignColour {
  name: string;
  swatches: string[];
}

/**
 * A finished design customers can preview inside a package.
 * Add one entry to a package's `designs` when a new template is ready: the
 * package card then gets a "View sample" link to /designs/<package>.
 */
export interface Design {
  id: string;
  /** Brand name, the same in every language. */
  name: string;
  /** The culture the design draws on, in each language, e.g. Lisu. */
  tradition?: { en: string; my: string };
  /** Optional line under the name: what this package adds, in each language. */
  includes?: { en: string; my: string };
  /** Screenshots in /public/images/designs/, phone-shaped (390×845): the cover, and inside after opening. */
  image: string;
  insideImage?: string;
  demoUrl: string;
  /** The demo couple is made up (not a real couple's invitation). */
  sample?: boolean;
  colours?: DesignColour[];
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

/** The three Lisu colour themes of the Woven Border design (as in the essential-invitation project). */
const lisuColours: DesignColour[] = [
  { name: "Wedding Blue", swatches: ["#9fb3e3", "#1b2033", "#c0262f", "#cdd1da"] },
  { name: "Festival Stripes", swatches: ["#e7dbc2", "#c8232c", "#f0b429", "#2e8b57"] },
  { name: "Red Headdress", swatches: ["#c41e2a", "#1a1315", "#fbf4ec", "#e8782a"] },
];

/** Shown on the Classic design cards: what Classic adds over Essential. */
const classicIncludes = {
  en: "Includes online RSVP, a private guest list, a photo gallery and 2 languages.",
  my: "အွန်လိုင်း RSVP၊ ကိုယ်ပိုင် ဧည့်သည်စာရင်း၊ ဓာတ်ပုံပြခန်းနှင့် ဘာသာစကား ၂ မျိုး ပါဝင်ပါသည်။",
};

export const packages: Package[] = [
  {
    id: "essential",
    name: "Essential",
    price: 229,
    referral: { discount: 10, reward: 20 },
    designs: [
      {
        id: "lisu-woven-border",
        name: "Lisu Woven Border",
        tradition: { en: "Lisu", my: "လီဆူ" },
        image: "/images/designs/essential-lisu-cover.jpg",
        insideImage: "/images/designs/essential-lisu-inside.jpg",
        demoUrl: "https://essential-lisu.crownandsealstudio.com",
        sample: true,
        colours: lisuColours,
      },
    ],
  },
  {
    id: "classic",
    name: "Classic",
    price: 399,
    referral: { discount: 20, reward: 30 },
    designs: [
      {
        id: "lisu-woven-border-couple",
        name: "Lisu Woven Border",
        tradition: { en: "Lisu · with the drawn couple", my: "လီဆူ · စုံတွဲ ပုံဆွဲပါဝင်" },
        includes: classicIncludes,
        image: "/images/designs/classic-lisu-cover.jpg",
        insideImage: "/images/designs/classic-lisu-inside-blossom.jpg",
        demoUrl: "https://classic-lisu.crownandsealstudio.com",
        sample: true,
        colours: lisuColours,
      },
      {
        id: "lisu-hkakabo-razi",
        name: "Hkakabo Razi",
        tradition: { en: "Lisu · painted Hkakabo Razi mountain", my: "လီဆူ · ခါကာဘိုရာဇီ တောင် ပန်းချီ" },
        includes: classicIncludes,
        image: "/images/designs/classic-putao-cover.jpg",
        insideImage: "/images/designs/classic-putao-inside.jpg",
        demoUrl: "https://classic-putao.crownandsealstudio.com",
        sample: true,
        colours: lisuColours,
      },
    ],
  },
  {
    id: "signature",
    name: "Signature",
    price: 699,
    popular: true,
    referral: { discount: 40, reward: 50 },
    /** The Signature sample: the Lisu design with opening doors, moving curtains, the couple's photo, menu pages and 4 languages. */
    designs: [
      {
        id: "lisu-woven-border-3d",
        name: "Lisu Woven Border",
        tradition: { en: "Lisu · opening doors and moving curtains", my: "လီဆူ · ပွင့်လာသော တံခါးနှင့် လှုပ်ရှားနေသော ခန်းဆီး" },
        image: "/images/designs/signature-lisu-cover-doors.jpg",
        insideImage: "/images/designs/signature-lisu-inside-hero.jpg",
        demoUrl: "https://signature-lisu.crownandsealstudio.com",
        sample: true,
        colours: lisuColours,
      },
    ],
  },
  {
    id: "premium",
    name: "Premium",
    price: 899,
    referral: { discount: 50, reward: 60 },
    designs: [
      {
        id: "lisu-woven-border-film",
        name: "Lisu Woven Border",
        tradition: { en: "Lisu · an evening of lights and a moving couple", my: "လီဆူ · ညမီးအလင်းရောင်နှင့် လှုပ်ရှားနေသော စုံတွဲ" },
        includes: {
          en: "Your photo becomes a short silent film in the arch, with story and photo previews on the home page. A couple dashboard can be added; ask us on WhatsApp.",
          my: "သင်တို့ဓာတ်ပုံကို အသံမပါသော ဗီဒီယိုတိုလေးအဖြစ် ဖန်တီးပေးပြီး ပင်မစာမျက်နှာတွင် ဇာတ်လမ်းနှင့် ဓာတ်ပုံ အကျဉ်း ပါဝင်ပါသည်။ Dashboard ထည့်လိုပါက WhatsApp မှ မေးမြန်းနိုင်ပါသည်။",
        },
        image: "/images/designs/premium-lisu-cover-night.jpg",
        insideImage: "/images/designs/premium-lisu-inside-night.jpg",
        demoUrl: "https://premium-lisu.crownandsealstudio.com",
        sample: true,
        colours: lisuColours,
      },
      /** Nyi & Kelister's real invitation (shared with their permission): a finished design with the couple's photos and dashboard. */
      {
        id: "royal-envelope",
        name: "Royal Envelope",
        includes: {
          en: "With your own dashboard: see your guest list, add your photos, and change the theme and language yourselves.",
          my: "ကိုယ်ပိုင် Dashboard ပါဝင်ပါသည် - ဧည့်သည်စာရင်းကြည့်ခြင်း၊ ဓာတ်ပုံတင်ခြင်း၊ အရောင်ပုံစံနှင့် ဘာသာစကား ပြောင်းခြင်းတို့ကို ကိုယ်တိုင် ပြုလုပ်နိုင်ပါသည်။",
        },
        image: "/images/demo/phone-opening.jpg",
        demoUrl: demo.url,
      },
    ],
  },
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

export const sectionIds = { features: "features", demo: "demo", packages: "packages", prewedding: "prewedding", how: "how", faq: "faq", contact: "contact" };

/** Pre-wedding photos: a separate service from the invitations. Names stay in English. */
export type PhotoPackId = "mini" | "story" | "album";
export const photoPacks: { id: PhotoPackId; name: string; photos: number; price: number; popular?: boolean }[] = [
  { id: "mini", name: "Mini", photos: 4, price: 79 },
  { id: "story", name: "Story", photos: 8, price: 129, popular: true },
  { id: "album", name: "Album", photos: 12, price: 179 },
];
/** Sample photos in public/images/prewedding, grouped into columns of the gallery wall (one portrait, or two landscapes). */
export const preweddingSamples: { src: string; key: string }[][] = [
  [{ src: "/images/prewedding/red-gown.webp", key: "redGown" }],
  [
    { src: "/images/prewedding/dance.webp", key: "dance" },
    { src: "/images/prewedding/courtyard.webp", key: "courtyard" },
  ],
  [
    { src: "/images/prewedding/sunset.webp", key: "sunset" },
    { src: "/images/prewedding/lakeside.webp", key: "lakeside" },
  ],
  [{ src: "/images/prewedding/twin-towers.webp", key: "twinTowers" }],
];
