/**
 * Everything the studio page says, in English (/) and Burmese (/my).
 * Both languages must have the same shape (TypeScript checks this).
 * Brand names (Crown & Seal Studio, package names, theme names) stay in English.
 * `{name}`-style placeholders are filled in by `fill()`.
 */
import type { LanguageCode, PackageId, PhotoPackId } from "./studio";

export type Locale = "en" | "my";
export const locales: Locale[] = ["en", "my"];
export const localePath: Record<Locale, string> = { en: "/", my: "/my" };
export const referPath: Record<Locale, string> = { en: "/refer", my: "/my/refer" };
/** The design cards page of one package: /designs/essential, /my/designs/essential. */
export function designsPath(locale: Locale, pkg: PackageId): string {
  return `${locale === "my" ? "/my" : ""}/designs/${pkg}`;
}

/** Replaces {key} placeholders. */
export function fill(text: string, values: Record<string, string | number>): string {
  return text.replace(/\{(\w+)\}/g, (m, k: string) => (k in values ? String(values[k]) : m));
}

interface Item {
  title: string;
  text: string;
}

export interface Content {
  meta: { title: string; description: string };
  /** Label of the link that switches to the other language. */
  switchTo: string;
  nav: { features: string; demo: string; packages: string; prewedding: string; how: string; faq: string };
  whatsappUs: string;
  callUs: string;
  backToTop: string;
  hero: {
    script: string;
    /** Headline = before + <em>em</em> + after */
    titleBefore: string;
    titleEm: string;
    titleAfter: string;
    text: string;
    viewDemo: string;
    languagesLabel: string;
    rsvpTitle: string;
    rsvpText: string;
    langTitle: string;
    langText: string;
    altOpening: string;
    altRsvp: string;
  };
  reasons: { eyebrow: string; title: string; items: Item[] };
  features: { eyebrow: string; title: string; items: Item[] };
  demo: { eyebrow: string; title: string; text: string; open: string; scanQr: string; qrHint: string; qrAlt: string; frameLabel: string; frameAlt: string };
  themes: { eyebrow: string; title: string; text: string };
  packages: {
    eyebrow: string;
    title: string;
    launchOffer: string;
    mostPopular: string;
    /** "from RM 899": text before / after the price */
    fromBefore: string;
    fromAfter: string;
    choose: string;
    /** Link under "Choose" on packages that have designs to preview. */
    viewSample: string;
    notIncluded: string;
    items: Record<PackageId, { summary: string; includes: string[]; notIncluded?: string[] }>;
    /** Royal card: label above the name, and its limits/extras line. */
    royalBadge: string;
    royalScope: string;
    /** Royal card: mood board → design → finished site, shown with Nyi & Kelister's real pictures. */
    royalProcess: { title: string; steps: { title: string; text: string }[]; seeFinished: string; example: string };
    addOns: { label: string; price: string }[];
    paymentNote: string;
    preferForm: string;
    sendEnquiry: string;
  };
  /** Pre-wedding photos, a separate service ({n}, {name}, {price} are filled in). */
  prewedding: {
    eyebrow: string;
    title: string;
    text: string;
    note: string;
    galleryLabel: string;
    alts: Record<string, string>;
    steps: Item[];
    packsTitle: string;
    /** How long the photos take, under the packs title. */
    delivery: string;
    photos: string;
    packs: Record<PhotoPackId, string[]>;
    allPacks: string;
    order: string;
    message: string;
  };
  how: { eyebrow: string; title: string; steps: Item[] };
  faq: { eyebrow: string; title: string; items: { q: string; a: string }[] };
  contact: { eyebrow: string; title: string; text: string; whatsappText: string; callText: string };
  form: {
    title: string;
    names: string;
    namesPlaceholder: string;
    date: string;
    package: string;
    notSure: string;
    languages: string;
    phone: string;
    message: string;
    optional: string;
    messagePlaceholder: string;
    send: string;
    sending: string;
    thanksTitle: string;
    thanksText: string;
    alsoWhatsapp: string;
    failed: string;
    sendOnWhatsapp: string;
    errors: { names: string; phone: string; weddingDate: string };
    /** Used to write the WhatsApp message from the form. */
    summary: { intro: string; names: string; date: string; package: string; languages: string; message: string; referral: string };
    languageNames: Record<LanguageCode, string>;
    referral: string;
    /** Shown when the visitor came from a ?ref= link: "{code}". */
    referralBanner: string;
    close: string;
  };
  footer: { tagline: string; city: string; refer: string };
  refer: Refer;
  designs: Designs;
  messages: { general: string; package: string; design: string };
}

/** The /designs/<package> page ({package}, {price}, {design} are filled in). */
interface Designs {
  meta: { title: string; description: string };
  backHome: string;
  eyebrow: string;
  title: string;
  intro: string;
  colours: string;
  viewLive: string;
  choose: string;
  sampleNote: string;
  altCover: string;
  altInside: string;
  compare: string;
}

/** The /refer page ({max}, {code}, {name}, {link} are filled in). */
interface Refer {
  meta: { title: string; description: string };
  backHome: string;
  eyebrow: string;
  title: string;
  intro: string;
  steps: { title: string; text: string }[];
  tableTitle: string;
  colPackage: string;
  colDiscount: string;
  colReward: string;
  terms: string[];
  form: {
    title: string;
    name: string;
    namePlaceholder: string;
    phone: string;
    phoneHint: string;
    submit: string;
    working: string;
    errors: { name: string; phone: string };
    failed: string;
    privacy: string;
  };
  result: {
    newTitle: string;
    existingTitle: string;
    text: string;
    download: string;
    share: string;
    shareWhatsapp: string;
    copyLink: string;
    copied: string;
    another: string;
  };
  card: { gift: string; useCode: string; save: string; from: string; scan: string };
  shareMessage: string;
  packagesNote: string;
  /** Thin bar at the very top of the studio page: long (tablet/desktop) and short (phones). */
  topBar: string;
  topBarShort: string;
}

const en: Content = {
  meta: {
    title: "Digital Wedding Invitations Malaysia · Crown & Seal Studio",
    description:
      "Wedding invitation websites from RM 229, made in Kuala Lumpur. Your story, venue map and online RSVP in one link, in Burmese, English, Chinese and Malay.",
  },
  switchTo: "မြန်မာ",
  nav: { features: "Features", demo: "Live demo", packages: "Packages", prewedding: "Pre-wedding", how: "How it works", faq: "FAQ" },
  whatsappUs: "WhatsApp us",
  callUs: "Call us",
  backToTop: "Crown & Seal Studio — back to top",
  hero: {
    script: "Your love. Your story.",
    titleBefore: "Wedding invitations that ",
    titleEm: "open like a letter",
    titleAfter: "",
    text: "A beautiful wedding website your guests open with one tap — the envelope, your story, the venue map and RSVP, in the languages your families speak.",
    viewDemo: "View live demo",
    languagesLabel: "Your invitation in",
    rsvpTitle: "Online RSVP",
    rsvpText: "Replies arrive instantly",
    langTitle: "4 languages",
    langText: "Guests choose theirs",
    altOpening: "Opening page of a real Crown & Seal invitation, with the wax-seal envelope",
    altRsvp: "RSVP page of a real Crown & Seal invitation",
  },
  reasons: {
    eyebrow: "Why a wedding website",
    title: "More than a card on WhatsApp",
    items: [
      { title: "One link for everyone", text: "Share it on WhatsApp, Viber or Messenger. Nothing to print or post." },
      { title: "RSVP in one tap", text: "Guests reply online and you see who's coming — no chasing replies." },
      { title: "Every family's language", text: "Burmese, English, Chinese and Malay — properly written, not machine-translated." },
      { title: "Change it anytime", text: "Time or venue changed? We update it — the link your guests have stays the same." },
    ],
  },
  features: {
    eyebrow: "Everything included",
    title: "Made for your wedding day",
    items: [
      { title: "Envelope opening", text: "A wax-seal envelope that opens to your invitation" },
      { title: "Your music", text: "A song of your choice plays softly" },
      { title: "Live countdown", text: "Days, hours and minutes to the big day" },
      { title: "Venue map", text: "Google Maps directions in one tap" },
      { title: "Our Story", text: "How you met, told in a photo timeline" },
      { title: "Photo gallery", text: "Pre-wedding photos in albums" },
      { title: "Dress code", text: "Colour palette so guests match your day" },
      { title: "Couple dashboard", text: "Guest list, photos and theme in your hands (Royal Envelope design)" },
    ],
  },
  demo: {
    eyebrow: "Live demo",
    title: "See a real invitation",
    text: "A real wedding in Kuala Lumpur, shared with the couple's kind permission. Open it on your phone, tap the seal, switch languages — exactly what your guests will see.",
    open: "Open the demo",
    scanQr: "Scan QR on your phone",
    qrHint: "Point your phone camera here to open the invitation.",
    qrAlt: "QR code for the live demo invitation",
    frameLabel: "Open the live demo invitation",
    frameAlt: "The live demo invitation on a computer screen",
  },
  themes: {
    eyebrow: "Choose your colours",
    title: "Five designs to start from",
    text: "Each matched to the invitation's artwork — or we tailor the colours to your wedding palette.",
  },
  packages: {
    eyebrow: "Packages",
    title: "Simple, one-time prices",
    launchOffer: "Launch offer — 20% off for our first 5 couples",
    mostPopular: "Most popular",
    fromBefore: "from",
    fromAfter: "",
    choose: "Choose {name}",
    viewSample: "View sample",
    notIncluded: "Not included:",
    items: {
      essential: {
        summary: "A beautiful one-page invitation",
        includes: ["Envelope opening & invitation", "Countdown, venue map & music", "RSVP by WhatsApp button", "1 language · 1 design", "1 round of changes", "Online for 3 months"],
        notIncluded: ["Online RSVP form", "Gallery & Our Story"],
      },
      classic: {
        summary: "One page with online RSVP",
        includes: ["Everything in Essential", "Online RSVP form", "Guest list link for the couple", "Photo gallery on the page", "2 languages", "2 rounds of changes", "Online for 6 months"],
        notIncluded: ["Our Story & separate pages"],
      },
      signature: {
        summary: "The full invitation website",
        includes: ["Everything in Classic", "Opening page & menu bar", "Our Story, Gallery & RSVP pages", "Dress code section", "Up to 4 languages", "3 rounds of changes", "Online for 12 months"],
      },
      premium: {
        summary: "Our richest designs, with your own photos",
        includes: ["Everything in Signature", "Lisu design: your photo comes alive, a moving couple in the arch", "Royal Envelope design: your own dashboard for guests, photos & theme", "Our Story & photo previews on the home page", "Changes until the wedding day", "Online for 12 months"],
      },
      royal: {
        summary: "Designed from scratch, just for the two of you",
        includes: ["Everything in Premium", "Couple dashboard & moving couple, if you'd like them", "Your own artwork, envelope & wax seal", "Your own layout & opening animation", "2 design ideas to choose from", "Up to 6 pages · up to 4 languages", "2 rounds of design changes", "Your own .com address for 1 year", "Online for 24 months"],
      },
    },
    royalBadge: "Made just for you",
    royalScope: "Ready in 2–3 weeks · no rush option · extra page RM 150 · extra feature from RM 200 · extra design round RM 100",
    royalProcess: {
      title: "How we make a Royal invitation",
      steps: [
        { title: "Your style", text: "We start from your colours, flowers and the feeling you love." },
        { title: "The design", text: "We plan every page and the opening, just for the two of you." },
        { title: "Your invitation", text: "Built, tested on every phone, and ready to share." },
      ],
      seeFinished: "See the finished site ↗",
      example: "Shown: how we made Nyi & Kelister's invitation",
    },
    addOns: [
      { label: "Extra language", price: "RM 50" },
      { label: "Rush, 48 hours", price: "RM 80" },
      { label: "6 more months online", price: "RM 50" },
      { label: "Your own .com address", price: "RM 99/yr" },
    ],
    paymentNote: "50% deposit to start · balance before your link goes to guests · ready in 5–7 days",
    preferForm: "Prefer a form?",
    sendEnquiry: "Send an enquiry ↓",
  },
  prewedding: {
    eyebrow: "New · Pre-wedding photos",
    title: "Pre-wedding photos, without the photoshoot",
    text: "Send us a few clear photos of you both. We create beautiful pre-wedding portraits: by a lake, in the city, in traditional dress or a white gown, for a fraction of a photographer's price.",
    note: "Digitally created from your own photos. No photographer, no travel, no shoot day.",
    galleryLabel: "Sample photos",
    alts: {
      redGown: "Sample: the bride in a deep red gown and the groom in navy by a lake",
      dance: "Sample: the couple in Lisu dress dancing under a big tree",
      courtyard: "Sample: the couple in a suit and a white gown in a sunlit courtyard",
      sunset: "Sample: the couple embracing by a lake at sunset",
      lakeside: "Sample: the couple in Lisu dress on a lakeside promenade at sunset",
      twinTowers: "Sample: the couple in Lisu dress in front of the Petronas Twin Towers at dusk",
    },
    steps: [
      { title: "Send your photos", text: "A few clear photos of each of you: your face, and one full length." },
      { title: "Choose your style", text: "Traditional dress or gown and suit; a lake, the city or a garden." },
      { title: "Receive your photos", text: "High-resolution photos, ready for your invitation, prints and social media." },
    ],
    packsTitle: "Choose a pack",
    delivery: "Usually ready 1–2 days after we receive your original photos. When we have many orders it can take longer; we'll tell you when you order.",
    photos: "{n} photos",
    packs: {
      mini: ["A sweet set for your invitation"],
      story: ["Enough for a full invitation gallery"],
      album: ["A background or outfit theme of your choice"],
    },
    allPacks: "Every pack: high-resolution files for print and social media.",
    order: "Order on WhatsApp",
    message: "Hi Crown & Seal Studio! I'm interested in pre-wedding photos: the {name} pack ({n} photos, {price}).",
  },
  how: {
    eyebrow: "How it works",
    title: "From hello to “we're sharing it!”",
    steps: [
      { title: "Choose a package", text: "Message us on WhatsApp or send the form below." },
      { title: "Send your details", text: "Names, date, venue, photos and the words you'd like." },
      { title: "Preview & adjust", text: "We send you a private preview link and fine-tune it together." },
      { title: "Share your link", text: "Send it to your guests and watch the RSVPs arrive." },
    ],
  },
  faq: {
    eyebrow: "Questions",
    title: "Good to know",
    items: [
      { q: "How long does it take?", a: "Usually 5–7 days after we receive your details. Need it sooner? Add rush: ready in 48 hours (RM 80). Rush time starts once we have all your details and photos. Royal designs can't be rushed." },
      { q: "What's the difference between Premium and Royal?", a: "Premium uses one of our finished designs — like Nyi & Kelister's — with your photos, words and colours. Royal is designed from scratch: your own artwork, envelope, seal and layout. We show you 2 design ideas, you pick one, and we refine it in up to 2 rounds. It includes up to 6 pages and 4 languages, your own .com for a year, and stays online for 24 months. Ready in 2–3 weeks." },
      { q: "Do guests need to install anything?", a: "No. It's a normal link — it opens in any phone's browser." },
      { q: "Can we change details after sharing?", a: "Yes. We update the website and the link stays the same." },
      { q: "How do we pay?", a: "Bank transfer or e-wallet. 50% to start, the rest before you share the link." },
      { q: "Can you write it in Burmese?", a: "Yes — Burmese, English, Chinese and Malay, written carefully by people, not a translator app." },
      { q: "What happens after the wedding?", a: "Your site stays online for your package's period. Extend it anytime to keep the memories." },
    ],
  },
  contact: {
    eyebrow: "Contact",
    title: "Let's create your invitation",
    text: "Tell us about your day — we usually reply within a few hours.",
    whatsappText: "Fastest reply · opens a chat",
    callText: "Tap to call",
  },
  form: {
    title: "Send an enquiry",
    names: "Your names",
    namesPlaceholder: "e.g. Aung & May",
    date: "Wedding date",
    package: "Package",
    notSure: "Not sure yet",
    languages: "Languages",
    phone: "WhatsApp number",
    message: "Message",
    optional: "(optional)",
    messagePlaceholder: "Anything you'd like us to know…",
    send: "Send enquiry",
    sending: "Sending…",
    thanksTitle: "Thank you!",
    thanksText: "We've received your enquiry and will message you on WhatsApp, usually within a few hours.",
    alsoWhatsapp: "Also message us on WhatsApp",
    failed: "Sorry, the form couldn't be sent just now. Please send the same details on WhatsApp — they're already filled in for you.",
    sendOnWhatsapp: "Send on WhatsApp",
    errors: {
      names: "Please write your names.",
      phone: "Please enter a phone number we can WhatsApp, e.g. 012-345 6789.",
      weddingDate: "Please pick a date.",
    },
    summary: {
      intro: "Hi Crown & Seal Studio! I'd like to make a wedding invitation.",
      names: "Names",
      date: "Wedding date",
      package: "Package",
      languages: "Languages",
      message: "Message",
      referral: "Referral code",
    },
    languageNames: { my: "Burmese", en: "English", zh: "Chinese", ms: "Malay" },
    referral: "Referral code",
    referralBanner: "Referral code {code} will be added to your enquiry. Mention it when you book.",
    close: "Close",
  },
  footer: { tagline: "Your love. Your story. Forever.", city: "Kuala Lumpur", refer: "Refer a couple & earn" },
  refer: {
    meta: {
      title: "Refer a couple · Crown & Seal Studio",
      description: "Know a couple getting married? Give them up to RM {maxDiscount} off their wedding invitation website, and earn up to RM {maxReward} when they book.",
    },
    backHome: "← Back to Crown & Seal Studio",
    eyebrow: "Refer & earn",
    title: "Know a couple getting married?",
    intro: "Share your code. They save up to RM {maxDiscount} on their wedding invitation website, and you earn up to RM {maxReward} as our thank-you when they book.",
    steps: [
      { title: "Get your code", text: "Enter your name and phone number below. It takes a few seconds." },
      { title: "Share it", text: "Send your card or link to couples who are planning their wedding." },
      { title: "They save, you earn", text: "When they book with your code and pay in full, we send you your reward." },
    ],
    tableTitle: "How much",
    colPackage: "Package",
    colDiscount: "Couple saves",
    colReward: "You earn",
    terms: [
      "Amounts are on the package price; add-ons aren't included.",
      "The couple tells us your code when they book. We check every code.",
      "We send your reward after the couple has paid in full, by bank transfer or e-wallet. We'll contact you on the phone number you give here.",
      "For our first 5 couples: choose either the 20% launch offer or the referral discount, not both. Either way, the person who referred them still earns their reward.",
    ],
    form: {
      title: "Get your referral code",
      name: "Your name",
      namePlaceholder: "e.g. Aung Aung",
      phone: "Your phone number",
      phoneHint: "We'll contact you on this number to send your reward.",
      submit: "Generate referral code",
      working: "Creating your code…",
      errors: { name: "Please enter your name.", phone: "Please enter a valid phone number, e.g. 012-345 6789." },
      failed: "Sorry, we couldn't create your code just now. Please try again in a minute, or WhatsApp us.",
      privacy: "We keep only your name and phone number, to manage referrals and send your reward. We never share them. To have them removed, WhatsApp us.",
    },
    result: {
      newTitle: "Your referral code is ready",
      existingTitle: "Welcome back! Here's your code",
      text: "Save your card, or share it with couples you know.",
      download: "Download card",
      share: "Share card",
      shareWhatsapp: "Share on WhatsApp",
      copyLink: "Copy link",
      copied: "Copied ✓",
      another: "Make a code for someone else",
    },
    card: {
      gift: "A gift for your wedding",
      useCode: "Use my referral code",
      save: "Save up to RM {maxDiscount} on your wedding invitation website",
      from: "from {name}",
      scan: "Scan or visit",
    },
    shareMessage: "Planning your wedding? 💌 Crown & Seal Studio makes beautiful wedding invitation websites. Use my code {code} to save up to RM {maxDiscount}: {link}",
    packagesNote: "Know a couple getting married? Refer them and earn up to RM {maxReward} →",
    topBar: "Know a couple getting married? Refer & earn up to RM {maxReward}",
    topBarShort: "Refer a couple & earn up to RM {maxReward}",
  },
  designs: {
    meta: {
      title: "{package} Wedding Invitation Designs · Crown & Seal Studio",
      description: "Wedding invitation designs in the {package} package (RM {price}). Open a live sample, try the colours, then choose yours on WhatsApp.",
    },
    backHome: "← Back to Crown & Seal Studio",
    eyebrow: "{package} package · RM {price}",
    title: "Choose your design",
    intro: "Open the live sample on your phone and try the colours. The design stays the same; we put in your names, date, venue and words.",
    colours: "Colours",
    viewLive: "View live sample",
    choose: "Choose this design",
    sampleNote: "Sample couple: the names and details are made up.",
    altCover: "{design}: the envelope cover",
    altInside: "{design}: inside the invitation",
    compare: "Compare all packages",
  },
  messages: {
    general: "Hi Crown & Seal Studio! I'd like to know more about your wedding invitation websites.",
    package: "Hi Crown & Seal Studio! I'm interested in the {name} package ({price}).",
    design: "Hi Crown & Seal Studio! I'd like the {name} package ({price}) with the {design} design.",
  },
};

const my: Content = {
  meta: {
    title: "မင်္ဂလာဖိတ်စာ ဝက်ဘ်ဆိုက် · Crown & Seal Studio",
    description:
      "စာအိတ်ဖွင့်သလို ပွင့်လာမယ့် မင်္ဂလာဖိတ်စာ ဝက်ဘ်ဆိုက် — ချစ်ခြင်းဇာတ်လမ်း၊ ခန်းမမြေပုံနဲ့ အွန်လိုင်း RSVP ကို မြန်မာ၊ အင်္ဂလိပ်၊ တရုတ်နဲ့ မလေး ဘာသာဖြင့်။ RM 229 မှ စတင်ပါတယ်။",
  },
  switchTo: "English",
  nav: { features: "ပါဝင်သည်များ", demo: "နမူနာ", packages: "ပက်ကေ့ချ်များ", prewedding: "Pre-wedding", how: "လုပ်ဆောင်ပုံ", faq: "မေးခွန်းများ" },
  whatsappUs: "WhatsApp ပို့ရန်",
  callUs: "ဖုန်းခေါ်ရန်",
  backToTop: "Crown & Seal Studio — အပေါ်ဆုံးသို့",
  hero: {
    script: "Your love. Your story.",
    titleBefore: "",
    titleEm: "စာအိတ်ဖွင့်သလို",
    titleAfter: " ပွင့်လာမယ့် မင်္ဂလာဖိတ်စာ",
    text: "ဧည့်သည်တွေ တစ်ချက်နှိပ်ရုံနဲ့ ဖွင့်ကြည့်နိုင်တဲ့ လှပတဲ့ မင်္ဂလာဝက်ဘ်ဆိုက် — စာအိတ်၊ သင်တို့ရဲ့ ချစ်ခြင်းဇာတ်လမ်း၊ ခန်းမမြေပုံနဲ့ RSVP ကို မိသားစုတွေ ပြောတဲ့ ဘာသာစကားနဲ့ပါ။",
    viewDemo: "နမူနာ ကြည့်ရန်",
    languagesLabel: "ဖိတ်စာ ရေးပေးနိုင်သော ဘာသာ",
    rsvpTitle: "အွန်လိုင်း RSVP",
    rsvpText: "အကြောင်းပြန်ချက် ချက်ချင်းရောက်",
    langTitle: "ဘာသာစကား 4 မျိုး",
    langText: "ဧည့်သည်များ စိတ်ကြိုက်ရွေး",
    altOpening: "Crown & Seal ဖိတ်စာ အစစ်၏ အဖွင့်စာမျက်နှာ၊ တံဆိပ်ခတ်ထားသော စာအိတ်နှင့်",
    altRsvp: "Crown & Seal ဖိတ်စာ အစစ်၏ RSVP စာမျက်နှာ",
  },
  reasons: {
    eyebrow: "ဘာကြောင့် မင်္ဂလာဝက်ဘ်ဆိုက်လဲ",
    title: "WhatsApp ပေါ်က ကတ်ပြားတစ်ချပ်ထက် ပိုပါတယ်",
    items: [
      { title: "လင့်ခ်တစ်ခုတည်းနဲ့ အားလုံးဆီ", text: "WhatsApp၊ Viber ဒါမှမဟုတ် Messenger ကနေ ပို့လိုက်ရုံပါပဲ။ ပုံနှိပ်စရာ၊ စာတိုက်ကပို့စရာ မလိုပါ။" },
      { title: "တစ်ချက်နှိပ်ရုံနဲ့ RSVP", text: "ဧည့်သည်တွေ အွန်လိုင်းကနေ အကြောင်းပြန်ပြီး ဘယ်သူတွေ လာမလဲ ချက်ချင်းသိရပါတယ် — တစ်ယောက်ချင်း လိုက်မေးစရာ မလိုတော့ပါ။" },
      { title: "မိသားစုတိုင်းရဲ့ ဘာသာစကား", text: "မြန်မာ၊ အင်္ဂလိပ်၊ တရုတ်နဲ့ မလေး — စက်နဲ့ ဘာသာပြန်တာမဟုတ်ဘဲ သေချာ ရေးသားပေးပါတယ်။" },
      { title: "ဘယ်အချိန်မဆို ပြင်နိုင်", text: "အချိန် ဒါမှမဟုတ် နေရာ ပြောင်းသွားလား? ကျွန်ုပ်တို့ ပြင်ပေးပါမယ် — ဧည့်သည်တွေဆီ ပို့ထားတဲ့ လင့်ခ်ကတော့ မပြောင်းပါဘူး။" },
    ],
  },
  features: {
    eyebrow: "အားလုံး ပါဝင်ပြီးသား",
    title: "သင်တို့ရဲ့ မင်္ဂလာနေ့အတွက် ဖန်တီးထားတာပါ",
    items: [
      { title: "စာအိတ်ဖွင့်ခြင်း", text: "တံဆိပ်ခတ်ထားတဲ့ စာအိတ်လေး ဖွင့်လိုက်တာနဲ့ ဖိတ်စာ ပေါ်လာပါမယ်" },
      { title: "သင်တို့ရဲ့ သီချင်း", text: "ကြိုက်နှစ်သက်တဲ့ သီချင်းလေး ညင်ညင်သာသာ ဖွင့်ပေးထားမယ်" },
      { title: "ရက်ရေတွက်ခြင်း", text: "မင်္ဂလာနေ့အထိ ကျန်တဲ့ ရက်၊ နာရီ၊ မိနစ်" },
      { title: "ခန်းမ မြေပုံ", text: "Google Maps လမ်းညွှန်ကို တစ်ချက်နှိပ်ရုံ" },
      { title: "ချစ်ခြင်းဇာတ်လမ်း", text: "ဘယ်လို ဆုံတွေ့ခဲ့ကြလဲဆိုတာ ဓာတ်ပုံတွေနဲ့ ပြောပြ" },
      { title: "ဓာတ်ပုံပြခန်း", text: "Pre-wedding ဓာတ်ပုံတွေကို အယ်လ်ဘမ်လိုက်" },
      { title: "ဝတ်စားဆင်ယင်မှု", text: "ဧည့်သည်တွေ အရောင်ညှိဝတ်နိုင်ဖို့ အရောင်စုံ" },
      { title: "Couple Dashboard", text: "ဧည့်သည်စာရင်း၊ ဓာတ်ပုံနဲ့ အရောင်ပုံစံကို ကိုယ်တိုင် စီမံ (Royal Envelope ဒီဇိုင်း)" },
    ],
  },
  demo: {
    eyebrow: "နမူနာ အစစ်",
    title: "ဖိတ်စာ အစစ်ကို ကြည့်ပါ",
    text: "ကွာလာလမ်ပူမှာ ကျင်းပမယ့် မင်္ဂလာပွဲ အစစ်ပါ — သတို့သား၊ သတို့သမီးရဲ့ ခွင့်ပြုချက်နဲ့ မျှဝေထားတာပါ။ ဖုန်းနဲ့ဖွင့်ပြီး တံဆိပ်ကို နှိပ်ကြည့်၊ ဘာသာစကား ပြောင်းကြည့်ပါ — ဧည့်သည်တွေ မြင်ရမယ့်အတိုင်း အတိအကျပါပဲ။",
    open: "နမူနာ ဖွင့်ရန်",
    scanQr: "ဖုန်းနဲ့ QR စကင်ဖတ်ရန်",
    qrHint: "ဖိတ်စာကို ဖွင့်ဖို့ ဖုန်းကင်မရာနဲ့ ဒီကို ချိန်ပါ။",
    qrAlt: "နမူနာ ဖိတ်စာအတွက် QR ကုဒ်",
    frameLabel: "နမူနာ ဖိတ်စာကို ဖွင့်ရန်",
    frameAlt: "ကွန်ပျူတာ မျက်နှာပြင်ပေါ်ရှိ နမူနာ ဖိတ်စာ",
  },
  themes: {
    eyebrow: "အရောင် ရွေးပါ",
    title: "စတင်ရွေးချယ်နိုင်တဲ့ ဒီဇိုင်း 5 မျိုး",
    text: "တစ်ခုချင်းစီကို ဖိတ်စာရဲ့ ပန်းချီနဲ့ လိုက်ဖက်အောင် ညှိထားပါတယ် — ဒါမှမဟုတ် သင်တို့ မင်္ဂလာပွဲရဲ့ အရောင်နဲ့ ကိုက်အောင် ပြင်ပေးပါမယ်။",
  },
  packages: {
    eyebrow: "ပက်ကေ့ချ်များ",
    title: "ရိုးရှင်းပြီး တစ်ကြိမ်တည်း ပေးရတဲ့ ဈေးနှုန်း",
    launchOffer: "စတင်ဖွင့်လှစ်ခြင်း အထူးလျှော့ဈေး — ပထမဆုံး စုံတွဲ 5 တွဲအတွက် 20% လျှော့",
    mostPopular: "လူကြိုက်အများဆုံး",
    fromBefore: "",
    fromAfter: "မှ စတင်၍",
    choose: "{name} ရွေးမည်",
    viewSample: "နမူနာ ကြည့်ရန်",
    notIncluded: "မပါဝင်ပါ:",
    items: {
      essential: {
        summary: "လှပတဲ့ တစ်မျက်နှာတည်း ဖိတ်စာ",
        includes: ["စာအိတ်ဖွင့်ခြင်းနှင့် ဖိတ်စာ", "ရက်ရေတွက်ခြင်း၊ ခန်းမမြေပုံနှင့် သီချင်း", "WhatsApp ခလုတ်ဖြင့် RSVP", "ဘာသာ 1 မျိုး · ဒီဇိုင်း 1 မျိုး", "ပြင်ဆင်ချက် 1 ကြိမ်", "အွန်လိုင်းပေါ်တွင် 3 လ"],
        notIncluded: ["အွန်လိုင်း RSVP ဖောင်", "ဓာတ်ပုံပြခန်းနှင့် ချစ်ခြင်းဇာတ်လမ်း"],
      },
      classic: {
        summary: "အွန်လိုင်း RSVP ပါဝင်တဲ့ တစ်မျက်နှာ ဖိတ်စာ",
        includes: ["Essential ပါ အားလုံး", "အွန်လိုင်း RSVP ဖောင်", "စုံတွဲအတွက် ဧည့်သည်စာရင်း လင့်ခ်", "စာမျက်နှာပေါ်တွင် ဓာတ်ပုံပြခန်း", "ဘာသာစကား 2 မျိုး", "ပြင်ဆင်ချက် 2 ကြိမ်", "အွန်လိုင်းပေါ်တွင် 6 လ"],
        notIncluded: ["ချစ်ခြင်းဇာတ်လမ်းနှင့် သီးခြားစာမျက်နှာများ"],
      },
      signature: {
        summary: "ဖိတ်စာ ဝက်ဘ်ဆိုက် အပြည့်အစုံ",
        includes: ["Classic ပါ အားလုံး", "အဖွင့်စာမျက်နှာနှင့် မီနူးဘား", "ချစ်ခြင်းဇာတ်လမ်း၊ ဓာတ်ပုံပြခန်းနှင့် RSVP စာမျက်နှာများ", "ဝတ်စားဆင်ယင်မှု အပိုင်း", "ဘာသာစကား 4 မျိုးအထိ", "ပြင်ဆင်ချက် 3 ကြိမ်", "အွန်လိုင်းပေါ်တွင် 12 လ"],
      },
      premium: {
        summary: "ကိုယ်ပိုင်ဓာတ်ပုံများဖြင့် အလှဆုံး ဒီဇိုင်းများ",
        includes: ["Signature ပါ အားလုံး", "လီဆူ ဒီဇိုင်း - သင်တို့ဓာတ်ပုံကို လှုပ်ရှားသက်ဝင်အောင် ဖန်တီးပေးခြင်း", "Royal Envelope ဒီဇိုင်း - ဧည့်သည်စာရင်း၊ ဓာတ်ပုံနှင့် အရောင်ပုံစံအတွက် ကိုယ်ပိုင် Dashboard", "ပင်မစာမျက်နှာတွင် ချစ်ခြင်းဇာတ်လမ်းနှင့် ဓာတ်ပုံ အကျဉ်း", "မင်္ဂလာနေ့အထိ ပြင်ဆင်နိုင်", "အွန်လိုင်းပေါ်တွင် 12 လ"],
      },
      royal: {
        summary: "သင်တို့နှစ်ဦးအတွက်သာ အစကနေ ဒီဇိုင်းဆွဲပေးခြင်း",
        includes: ["Premium ပါ အားလုံး", "Dashboard နှင့် လှုပ်ရှားနေသော စုံတွဲ (နှစ်သက်ပါက)", "ကိုယ်ပိုင် ပန်းချီ၊ စာအိတ်နှင့် တံဆိပ်", "ကိုယ်ပိုင် အပြင်အဆင်နှင့် အဖွင့် animation", "ရွေးချယ်ရန် ဒီဇိုင်း အိုင်ဒီယာ 2 မျိုး", "စာမျက်နှာ 6 ခုအထိ · ဘာသာစကား 4 မျိုးအထိ", "ဒီဇိုင်း ပြင်ဆင်ချက် 2 ကြိမ်", "ကိုယ်ပိုင် .com လိပ်စာ 1 နှစ်", "အွန်လိုင်းပေါ်တွင် 24 လ"],
      },
    },
    royalBadge: "သင့်အတွက်သာ ဖန်တီးထားသည်",
    royalScope: "2–3 ပတ်အတွင်း အဆင်သင့် · အမြန်ဝန်ဆောင်မှု မရပါ · စာမျက်နှာ အပို RM 150 · လုပ်ဆောင်ချက် အပို RM 200 မှ စတင်၍ · ဒီဇိုင်းပြင်ဆင်ချက် အပို RM 100",
    royalProcess: {
      title: "Royal ဖိတ်စာကို ဖန်တီးပုံ",
      steps: [
        { title: "သင့်စတိုင်", text: "သင်နှစ်သက်တဲ့ အရောင်၊ ပန်းနဲ့ ခံစားချက်ကနေ စတင်ပါတယ်။" },
        { title: "ဒီဇိုင်း", text: "စာမျက်နှာတိုင်းနဲ့ အဖွင့်ကို သင်တို့နှစ်ဦးအတွက်သာ စီစဉ်ဆွဲပါတယ်။" },
        { title: "သင့်ဖိတ်စာ", text: "တည်ဆောက်ပြီး ဖုန်းတိုင်းမှာ စမ်းသပ်ကာ မျှဝေဖို့ အဆင်သင့်။" },
      ],
      seeFinished: "ပြီးဆုံးသွားတဲ့ ဆိုက်ကို ကြည့်ရန် ↗",
      example: "ဥပမာ — Nyi & Kelister ၏ ဖိတ်စာကို ဖန်တီးခဲ့ပုံ",
    },
    addOns: [
      { label: "ဘာသာစကား အပို", price: "RM 50" },
      { label: "အမြန် 48 နာရီ", price: "RM 80" },
      { label: "အွန်လိုင်း 6 လ ထပ်တိုး", price: "RM 50" },
      { label: "ကိုယ်ပိုင် .com လိပ်စာ", price: "RM 99/နှစ်" },
    ],
    paymentNote: "စတင်ရန် 50% စရံ · ဧည့်သည်များဆီ လင့်ခ်မပို့မီ ကျန်ငွေ · 5–7 ရက်အတွင်း အဆင်သင့်",
    preferForm: "ဖောင်နဲ့ ပို့ချင်ပါသလား?",
    sendEnquiry: "စုံစမ်းမေးမြန်းရန် ↓",
  },
  prewedding: {
    eyebrow: "အသစ် · Pre-wedding ဓာတ်ပုံ",
    title: "ဓာတ်ပုံရိုက်စရာ မလိုတဲ့ Pre-wedding ဓာတ်ပုံများ",
    text: "သင်တို့နှစ်ယောက်ရဲ့ ကြည်လင်တဲ့ ဓာတ်ပုံ အနည်းငယ် ပို့ပေးပါ။ ကန်ဘေး၊ မြို့ပြ၊ ရိုးရာဝတ်စုံ ဒါမှမဟုတ် ဂါဝန်ဖြူနဲ့ လှပတဲ့ Pre-wedding ဓာတ်ပုံတွေကို ဓာတ်ပုံဆရာ ဈေးနှုန်းထက် အများကြီး သက်သာစွာ ဖန်တီးပေးပါမယ်။",
    note: "သင်တို့ရဲ့ ကိုယ်ပိုင်ဓာတ်ပုံများမှ ဒီဂျစ်တယ်နည်းဖြင့် ဖန်တီးထားပါသည်။ ဓာတ်ပုံဆရာ၊ ခရီးသွားခြင်း၊ ရိုက်ကူးရက် မလိုပါ။",
    galleryLabel: "နမူနာ ဓာတ်ပုံများ",
    alts: {
      redGown: "နမူနာ: ကန်ဘေးတွင် အနီရောင်ဂါဝန်ဝတ် သတို့သမီးနှင့် သတို့သား",
      dance: "နမူနာ: သစ်ပင်ကြီးအောက်တွင် လီဆူ ရိုးရာဝတ်စုံဖြင့် ကခုန်နေသော စုံတွဲ",
      courtyard: "နမူနာ: နေရောင်ထိုးသော ခြံဝင်းထဲတွင် ဝတ်စုံနှင့် ဂါဝန်ဖြူဝတ် စုံတွဲ",
      sunset: "နမူနာ: နေဝင်ချိန် ကန်ဘေးတွင် ဖက်ထားသော စုံတွဲ",
      lakeside: "နမူနာ: နေဝင်ချိန် ကန်ဘေးလမ်းပေါ်တွင် လီဆူ ရိုးရာဝတ်စုံဖြင့် စုံတွဲ",
      twinTowers: "နမူနာ: ညနေခင်း ပီထရိုနာစ် မျှော်စင်အမွှာရှေ့တွင် လီဆူ ရိုးရာဝတ်စုံဖြင့် စုံတွဲ",
    },
    steps: [
      { title: "ဓာတ်ပုံ ပို့ပါ", text: "တစ်ယောက်ချင်းစီရဲ့ မျက်နှာပေါ်တဲ့ပုံနဲ့ တစ်ကိုယ်လုံးပေါ်တဲ့ပုံ အနည်းငယ်။" },
      { title: "စတိုင် ရွေးပါ", text: "ရိုးရာဝတ်စုံ ဒါမှမဟုတ် ဂါဝန်နဲ့ ဝတ်စုံ၊ ကန်ဘေး၊ မြို့ပြ ဒါမှမဟုတ် ဥယျာဉ်။" },
      { title: "ဓာတ်ပုံ လက်ခံပါ", text: "ဖိတ်စာ၊ ပုံနှိပ်ခြင်းနဲ့ ဆိုရှယ်မီဒီယာအတွက် အသင့်ဖြစ်တဲ့ ကြည်လင်ပြတ်သားသော ဓာတ်ပုံများ။" },
    ],
    packsTitle: "ပက်ကေ့ချ် ရွေးပါ",
    delivery: "ကာယကံရှင်ရဲ့ မူရင်းဓာတ်ပုံတွေ ရပြီးနောက် ပုံမှန်အားဖြင့် 1–2 ရက်အတွင်း အဆင်သင့်ဖြစ်ပါတယ်။ အော်ဒါများတဲ့အချိန်မှာ ပိုကြာနိုင်လို့ မှာယူတဲ့အခါ ကြိုပြောပေးပါမယ်။",
    photos: "ဓာတ်ပုံ {n} ပုံ",
    packs: {
      mini: ["ဖိတ်စာအတွက် ချစ်စရာ ဓာတ်ပုံအစုလေး"],
      story: ["ဖိတ်စာ ဓာတ်ပုံပြခန်း အပြည့်အတွက် လုံလောက်"],
      album: ["သင်ကြိုက်တဲ့ နောက်ခံ ဒါမှမဟုတ် ဝတ်စုံ ပုံစံ တစ်မျိုး"],
    },
    allPacks: "ပက်ကေ့ချ်တိုင်း: ပုံနှိပ်ခြင်းနဲ့ ဆိုရှယ်မီဒီယာအတွက် ကြည်လင်ပြတ်သားသော ဖိုင်များ။",
    order: "WhatsApp မှ မှာယူရန်",
    message: "မင်္ဂလာပါ Crown & Seal Studio! Pre-wedding ဓာတ်ပုံ {name} ပက်ကေ့ချ် (ဓာတ်ပုံ {n} ပုံ၊ {price}) ကို စိတ်ဝင်စားပါတယ်။",
  },
  how: {
    eyebrow: "လုပ်ဆောင်ပုံ",
    title: "“မင်္ဂလာပါ” ကနေ “ပို့လိုက်ပြီ!” အထိ",
    steps: [
      { title: "ပက်ကေ့ချ် ရွေးပါ", text: "WhatsApp ပို့ပါ ဒါမှမဟုတ် အောက်က ဖောင်ကို ဖြည့်ပါ။" },
      { title: "အချက်အလက် ပို့ပါ", text: "နာမည်၊ ရက်စွဲ၊ ခန်းမ၊ ဓာတ်ပုံနဲ့ ထည့်ချင်တဲ့ စာသားများ။" },
      { title: "ကြည့်ပြီး ပြင်ဆင်ပါ", text: "သီးသန့် နမူနာလင့်ခ် ပို့ပေးပြီး အတူတူ ချိန်ညှိပါမယ်။" },
      { title: "လင့်ခ် မျှဝေပါ", text: "ဧည့်သည်တွေဆီ ပို့ပြီး RSVP တွေ ဝင်လာတာကို ကြည့်ပါ။" },
    ],
  },
  faq: {
    eyebrow: "မေးခွန်းများ",
    title: "သိထားသင့်တာလေးတွေ",
    items: [
      { q: "ဘယ်လောက်ကြာမလဲ?", a: "အချက်အလက်တွေ ရပြီးနောက် ပုံမှန်အားဖြင့် 5–7 ရက်ပါ။ ပိုမြန်ချင်ရင် အမြန်ဝန်ဆောင်မှု ထည့်ပါ — 48 နာရီအတွင်း အဆင်သင့် (RM 80)။ အချက်အလက်နဲ့ ဓာတ်ပုံ အားလုံးရပြီးမှ အချိန် စတွက်ပါတယ်။ Royal ဒီဇိုင်းကိုတော့ အမြန် မလုပ်ပေးနိုင်ပါ။" },
      { q: "Premium နဲ့ Royal ဘာကွာလဲ?", a: "Premium က Nyi & Kelister လို ကျွန်ုပ်တို့ရဲ့ အသင့်ဒီဇိုင်းကို သင့်ဓာတ်ပုံ၊ စာသားနဲ့ အရောင်တွေနဲ့ ပြင်ပေးတာပါ။ Royal ကတော့ အစကနေ ဒီဇိုင်းဆွဲပေးတာပါ — ကိုယ်ပိုင် ပန်းချီ၊ စာအိတ်၊ တံဆိပ်နဲ့ အပြင်အဆင်။ ဒီဇိုင်း အိုင်ဒီယာ 2 မျိုး ပြပေးပြီး တစ်ခုရွေးကာ 2 ကြိမ်အထိ ပြင်ဆင်ပေးပါတယ်။ စာမျက်နှာ 6 ခု၊ ဘာသာစကား 4 မျိုးအထိ၊ ကိုယ်ပိုင် .com 1 နှစ် ပါဝင်ပြီး 24 လ အွန်လိုင်းပေါ်မှာ ရှိနေပါမယ်။ 2–3 ပတ်အတွင်း အဆင်သင့်ဖြစ်ပါတယ်။" },
      { q: "ဧည့်သည်တွေ ဘာမှ install လုပ်ရမလား?", a: "မလိုပါဘူး။ ရိုးရိုး လင့်ခ်တစ်ခုပါ — ဘယ်ဖုန်းရဲ့ browser မှာမဆို ပွင့်ပါတယ်။" },
      { q: "မျှဝေပြီးမှ အချက်အလက် ပြင်လို့ရလား?", a: "ရပါတယ်။ ဝက်ဘ်ဆိုက်ကို ပြင်ပေးပြီး လင့်ခ်ကတော့ အတူတူပဲ ရှိနေပါမယ်။" },
      { q: "ဘယ်လို ငွေပေးချေရမလဲ?", a: "ဘဏ်လွှဲ ဒါမှမဟုတ် e-wallet နဲ့ပါ။ စတင်ဖို့ 50%၊ ကျန်ငွေကို လင့်ခ် မမျှဝေခင် ပေးချေပါ။" },
      { q: "မြန်မာလို ရေးပေးနိုင်လား?", a: "ရပါတယ် — မြန်မာ၊ အင်္ဂလိပ်၊ တရုတ်နဲ့ မလေး ဘာသာတွေကို ဘာသာပြန် app မသုံးဘဲ လူကိုယ်တိုင် သေချာ ရေးပေးပါတယ်။" },
      { q: "မင်္ဂလာပွဲ ပြီးရင်ကော?", a: "သင့်ပက်ကေ့ချ်ရဲ့ သတ်မှတ်ကာလအတွင်း ဝက်ဘ်ဆိုက် ဆက်ရှိနေပါမယ်။ အမှတ်တရအဖြစ် ဆက်ထားချင်ရင် ဘယ်အချိန်မဆို သက်တမ်းတိုးနိုင်ပါတယ်။" },
    ],
  },
  contact: {
    eyebrow: "ဆက်သွယ်ရန်",
    title: "သင်တို့ရဲ့ ဖိတ်စာကို အတူ ဖန်တီးကြရအောင်",
    text: "သင်တို့ရဲ့ မင်္ဂလာနေ့အကြောင်း ပြောပြပါ — များသောအားဖြင့် နာရီအနည်းငယ်အတွင်း ပြန်ကြားပါတယ်။",
    whatsappText: "အမြန်ဆုံး ပြန်ကြားပါတယ် · chat ပွင့်ပါမယ်",
    callText: "နှိပ်ပြီး ခေါ်ပါ",
  },
  form: {
    title: "စုံစမ်းမေးမြန်းရန်",
    names: "သင်တို့၏ အမည်",
    namesPlaceholder: "ဥပမာ - အောင် & မေ",
    date: "မင်္ဂလာနေ့",
    package: "ပက်ကေ့ချ်",
    notSure: "မသေချာသေးပါ",
    languages: "ဘာသာစကား",
    phone: "WhatsApp ဖုန်းနံပါတ်",
    message: "မက်ဆေ့ချ်",
    optional: "(မဖြစ်မနေ မဟုတ်ပါ)",
    messagePlaceholder: "သိစေချင်တာ ဘာမဆို ရေးပါ…",
    send: "ပို့မည်",
    sending: "ပို့နေသည်…",
    thanksTitle: "ကျေးဇူးတင်ပါတယ်!",
    thanksText: "စုံစမ်းချက် ရောက်ရှိပါပြီ။ များသောအားဖြင့် နာရီအနည်းငယ်အတွင်း WhatsApp ကနေ ပြန်ဆက်သွယ်ပါမယ်။",
    alsoWhatsapp: "WhatsApp နဲ့လည်း ပို့ရန်",
    failed: "ဝမ်းနည်းပါတယ်၊ ဖောင်ကို ယခု ပို့လို့ မရပါ။ အချက်အလက်တွေ ဖြည့်ပြီးသားမို့ WhatsApp ကနေ ပို့ပေးပါ။",
    sendOnWhatsapp: "WhatsApp မှ ပို့ရန်",
    errors: {
      names: "အမည် ရေးပေးပါ။",
      phone: "WhatsApp ဆက်သွယ်လို့ရတဲ့ ဖုန်းနံပါတ် ထည့်ပေးပါ၊ ဥပမာ 012-345 6789။",
      weddingDate: "ရက်စွဲ ရွေးပေးပါ။",
    },
    summary: {
      intro: "မင်္ဂလာပါ Crown & Seal Studio! မင်္ဂလာဖိတ်စာ လုပ်ချင်ပါတယ်။",
      names: "အမည်",
      date: "မင်္ဂလာနေ့",
      package: "ပက်ကေ့ချ်",
      languages: "ဘာသာစကား",
      message: "မက်ဆေ့ချ်",
      referral: "မိတ်ဆက်ကုဒ်",
    },
    languageNames: { my: "မြန်မာ", en: "အင်္ဂလိပ်", zh: "တရုတ်", ms: "မလေး" },
    referral: "မိတ်ဆက်ကုဒ်",
    referralBanner: "မိတ်ဆက်ကုဒ် {code} ကို သင့်စုံစမ်းမှုမှာ ထည့်ပေးပါမယ်။ မှာယူတဲ့အခါ ပြောပြပါ။",
    close: "ပိတ်ရန်",
  },
  footer: { tagline: "သင်တို့၏ အချစ်။ သင်တို့၏ ဇာတ်လမ်း။ ထာဝရ။", city: "ကွာလာလမ်ပူ", refer: "မိတ်ဆက်ပြီး ဆုလာဘ်ယူပါ" },
  refer: {
    meta: {
      title: "စုံတွဲ မိတ်ဆက်ပေးပါ · Crown & Seal Studio",
      description: "လက်ထပ်မယ့် စုံတွဲ သိပါသလား? သူတို့ရဲ့ မင်္ဂလာဖိတ်စာ ဝက်ဘ်ဆိုက်မှာ RM {maxDiscount} အထိ သက်သာစေပြီး သူတို့ မှာယူတဲ့အခါ သင် RM {maxReward} အထိ ရယူပါ။",
    },
    backHome: "← Crown & Seal Studio သို့ ပြန်သွားရန်",
    eyebrow: "မိတ်ဆက်ပြီး ဆုလာဘ်ယူပါ",
    title: "လက်ထပ်မယ့် စုံတွဲ သိပါသလား?",
    intro: "သင့်ကုဒ်ကို မျှဝေလိုက်ပါ။ သူတို့က မင်္ဂလာဖိတ်စာ ဝက်ဘ်ဆိုက်မှာ RM {maxDiscount} အထိ သက်သာပြီး၊ သူတို့ မှာယူတဲ့အခါ သင်လည်း ကျေးဇူးတင်လက်ဆောင် RM {maxReward} အထိ ရရှိပါမယ်။",
    steps: [
      { title: "ကုဒ် ရယူပါ", text: "အောက်မှာ နာမည်နဲ့ ဖုန်းနံပါတ် ဖြည့်လိုက်ပါ။ စက္ကန့်ပိုင်းပဲ ကြာပါတယ်။" },
      { title: "မျှဝေပါ", text: "မင်္ဂလာပွဲ စီစဉ်နေတဲ့ စုံတွဲတွေဆီ ကတ် ဒါမှမဟုတ် လင့်ခ် ပို့ပေးပါ။" },
      { title: "သူတို့ သက်သာ၊ သင် ရရှိ", text: "သင့်ကုဒ်နဲ့ မှာယူပြီး ငွေအပြည့် ပေးချေတဲ့အခါ သင့်ဆုလာဘ်ကို ပို့ပေးပါမယ်။" },
    ],
    tableTitle: "ဘယ်လောက် ရမလဲ",
    colPackage: "ပက်ကေ့ချ်",
    colDiscount: "စုံတွဲ သက်သာငွေ",
    colReward: "သင် ရရှိငွေ",
    terms: [
      "ပက်ကေ့ချ် ဈေးနှုန်းအတွက်သာ ဖြစ်ပြီး အပိုဝန်ဆောင်မှုများ မပါဝင်ပါ။",
      "စုံတွဲက မှာယူတဲ့အခါ သင့်ကုဒ်ကို ပြောပြရပါမယ်။ ကုဒ်တိုင်းကို စစ်ဆေးပါတယ်။",
      "စုံတွဲက ငွေအပြည့် ပေးချေပြီးမှ ဘဏ်လွှဲ ဒါမှမဟုတ် e-wallet နဲ့ ဆုလာဘ် ပို့ပေးပါမယ်။ ဒီမှာ ပေးထားတဲ့ ဖုန်းနံပါတ်နဲ့ ဆက်သွယ်ပါမယ်။",
      "ပထမဆုံး စုံတွဲ 5 တွဲအတွက် — 20% အထူးလျှော့ဈေး ဒါမှမဟုတ် မိတ်ဆက် လျှော့ဈေး နှစ်ခုထဲက တစ်ခုကိုသာ ရွေးနိုင်ပါတယ်။ ဘယ်ဟာ ရွေးရွေး မိတ်ဆက်ပေးသူကတော့ ဆုလာဘ် ရရှိပါမယ်။",
    ],
    form: {
      title: "သင့်ကုဒ် ရယူရန်",
      name: "သင့်နာမည်",
      namePlaceholder: "ဥပမာ — အောင်အောင်",
      phone: "သင့်ဖုန်းနံပါတ်",
      phoneHint: "ဆုလာဘ် ပို့ဖို့ ဒီနံပါတ်နဲ့ ဆက်သွယ်ပါမယ်။",
      submit: "ကုဒ် ထုတ်ယူမည်",
      working: "ကုဒ် ပြုလုပ်နေသည်…",
      errors: { name: "နာမည် ထည့်ပေးပါ။", phone: "ဖုန်းနံပါတ် မှန်မှန် ထည့်ပေးပါ၊ ဥပမာ 012-345 6789။" },
      failed: "တောင်းပန်ပါတယ်၊ ကုဒ် မထုတ်ပေးနိုင်သေးပါ။ ခဏနေ ထပ်စမ်းကြည့်ပါ ဒါမှမဟုတ် WhatsApp ပို့ပါ။",
      privacy: "မိတ်ဆက်မှုများ စီမံဖို့နဲ့ ဆုလာဘ် ပို့ဖို့အတွက်သာ နာမည်နဲ့ ဖုန်းနံပါတ်ကို သိမ်းထားပါတယ်။ ဘယ်သူ့ကိုမှ မမျှဝေပါ။ ဖျက်စေချင်ရင် WhatsApp ပို့ပါ။",
    },
    result: {
      newTitle: "သင့်ကုဒ် အဆင်သင့်ပါ",
      existingTitle: "ပြန်လည် ကြိုဆိုပါတယ်! ဒါက သင့်ကုဒ်ပါ",
      text: "ကတ်ကို သိမ်းထားပါ ဒါမှမဟုတ် သိတဲ့ စုံတွဲတွေဆီ မျှဝေပါ။",
      download: "ကတ် ဒေါင်းလုဒ်",
      share: "ကတ် မျှဝေရန်",
      shareWhatsapp: "WhatsApp မှာ မျှဝေရန်",
      copyLink: "လင့်ခ် ကူးယူရန်",
      copied: "ကူးယူပြီး ✓",
      another: "တခြားသူအတွက် ကုဒ် ထုတ်ရန်",
    },
    card: {
      gift: "သင့်မင်္ဂလာပွဲအတွက် လက်ဆောင်",
      useCode: "ကျွန်ုပ်၏ မိတ်ဆက်ကုဒ်ကို သုံးပါ",
      save: "မင်္ဂလာဖိတ်စာ ဝက်ဘ်ဆိုက်မှာ RM {maxDiscount} အထိ သက်သာ",
      from: "{name} ထံမှ",
      scan: "Scan ဖတ်ပါ ဒါမှမဟုတ် ဝင်ကြည့်ပါ",
    },
    shareMessage: "မင်္ဂလာပွဲ စီစဉ်နေပါသလား? 💌 Crown & Seal Studio က လှပတဲ့ မင်္ဂလာဖိတ်စာ ဝက်ဘ်ဆိုက်တွေ ဖန်တီးပေးပါတယ်။ ကျွန်ုပ်ရဲ့ ကုဒ် {code} ကို သုံးပြီး RM {maxDiscount} အထိ သက်သာလိုက်ပါ — {link}",
    packagesNote: "လက်ထပ်မယ့် စုံတွဲ သိပါသလား? မိတ်ဆက်ပေးပြီး RM {maxReward} အထိ ရယူပါ →",
    topBar: "လက်ထပ်မယ့် စုံတွဲ သိပါသလား? မိတ်ဆက်ပြီး RM {maxReward} အထိ ရယူပါ",
    topBarShort: "စုံတွဲ မိတ်ဆက်ပြီး RM {maxReward} အထိ ရယူပါ",
  },
  designs: {
    meta: {
      title: "{package} မင်္ဂလာဖိတ်စာ ဒီဇိုင်းများ · Crown & Seal Studio",
      description: "{package} ပက်ကေ့ချ် (RM {price}) ရဲ့ မင်္ဂလာဖိတ်စာ ဒီဇိုင်းများ။ နမူနာကို ဖွင့်ကြည့်ပြီး အရောင်တွေ စမ်းကြည့်ပါ၊ ပြီးရင် WhatsApp မှာ ရွေးချယ်ပါ။",
    },
    backHome: "← Crown & Seal Studio သို့ ပြန်သွားရန်",
    eyebrow: "{package} ပက်ကေ့ချ် · RM {price}",
    title: "သင့်ဒီဇိုင်းကို ရွေးပါ",
    intro: "နမူနာကို ဖုန်းမှာ ဖွင့်ပြီး အရောင်တွေ စမ်းကြည့်ပါ။ ဒီဇိုင်းက ဒီအတိုင်းပဲဖြစ်ပြီး သင့်နာမည်၊ ရက်စွဲ၊ နေရာနဲ့ စကားလုံးတွေကို ထည့်ပေးပါမယ်။",
    colours: "အရောင်များ",
    viewLive: "နမူနာ ဖွင့်ကြည့်ရန်",
    choose: "ဒီဒီဇိုင်း ရွေးမည်",
    sampleNote: "နမူနာ စုံတွဲပါ — နာမည်နဲ့ အသေးစိတ်တွေက စိတ်ကူးယဉ်ပါ။",
    altCover: "{design}: စာအိတ် မျက်နှာဖုံး",
    altInside: "{design}: ဖိတ်စာ အတွင်းပိုင်း",
    compare: "ပက်ကေ့ချ် အားလုံး နှိုင်းယှဉ်ကြည့်ရန်",
  },
  messages: {
    general: "မင်္ဂလာပါ Crown & Seal Studio! မင်္ဂလာဖိတ်စာ ဝက်ဘ်ဆိုက်အကြောင်း သိချင်ပါတယ်။",
    package: "မင်္ဂလာပါ Crown & Seal Studio! {name} ပက်ကေ့ချ် ({price}) ကို စိတ်ဝင်စားပါတယ်။",
    design: "မင်္ဂလာပါ Crown & Seal Studio! {name} ပက်ကေ့ချ် ({price}) ကို {design} ဒီဇိုင်းနဲ့ လိုချင်ပါတယ်။",
  },
};

export const content: Record<Locale, Content> = { en, my };
