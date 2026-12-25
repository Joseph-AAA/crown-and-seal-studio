import Link from "next/link";
import { localePath, type Content, type Locale } from "@/data/content";
import { sectionIds } from "@/data/studio";
import { WhatsAppButton } from "./Buttons";
import { Icon } from "./Icons";
import { Wordmark } from "./Wordmark";

/**
 * base: on other pages (like /refer) the section links go back to the studio page ("/#packages").
 * switchHref: where the language button goes (the same page in the other language).
 */
export function Header({ c, locale, base = "", switchHref }: { c: Content; locale: Locale; base?: string; switchHref?: string }) {
  const other: Locale = locale === "en" ? "my" : "en";
  const nav = [
    [sectionIds.features, c.nav.features],
    [sectionIds.demo, c.nav.demo],
    [sectionIds.packages, c.nav.packages],
    [sectionIds.how, c.nav.how],
    [sectionIds.prewedding, c.nav.prewedding],
    [sectionIds.faq, c.nav.faq],
  ] as const;

  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-cream/85 backdrop-blur-md [-webkit-backdrop-filter:blur(12px)]">
      <div className="mx-auto flex h-[4.5rem] max-w-6xl items-center justify-between gap-3 px-5 sm:px-8">
        <a href={base || "#top"} className="shrink-0" aria-label={c.backToTop}>
          <Wordmark size="md" subtitle="desktop" />
        </a>
        <nav aria-label="Sections" className="hidden items-center gap-4 text-[14.5px] xl:gap-6 text-ink-soft lg:flex">
          {nav.map(([id, label]) => (
            <a key={id} href={`${base}#${id}`} className="whitespace-nowrap transition hover:text-maroon">
              {label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link
            href={switchHref ?? localePath[other]}
            lang={other}
            hrefLang={other}
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-line bg-white/70 px-3 py-2 text-[13px] text-ink-soft transition hover:border-gold hover:text-maroon"
          >
            <Icon name="globe" className="h-4 w-4" />
            {c.switchTo}
          </Link>
          <WhatsAppButton size="sm" message={c.messages.general} label={c.whatsappUs} iconOnlyOnPhone />
        </div>
      </div>
    </header>
  );
}
