import Link from "next/link";
import { designsPath, fill, referPath, type Content, type Locale } from "@/data/content";
import { formatPrice, packages, referralMax, sectionIds, whatsappLink, type Package } from "@/data/studio";
import { buttonClass } from "./Buttons";
import { Crown, Icon, WhatsAppIcon } from "./Icons";
import { RoyalProcess } from "./RoyalProcess";
import { SectionHeading } from "./SectionHeading";

/** "RM 899", or "from RM 1,499" in the page's language (for the WhatsApp message). */
export function priceLabel(p: Package, t: Content["packages"]): string {
  const rm = `RM ${formatPrice(p.price)}`;
  return p.priceFrom ? [t.fromBefore, rm, t.fromAfter].filter(Boolean).join(" ") : rm;
}

function Check({ dark }: { dark?: boolean }) {
  return (
    <span className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full ${dark ? "bg-gold/30 text-gold-pale" : "bg-gold-pale text-gold-deep"}`}>
      <Icon name="check" className="h-3 w-3" />
    </span>
  );
}

export function Packages({ c, locale }: { c: Content; locale: Locale }) {
  const t = c.packages;
  const cards = packages.filter((p) => p.id !== "royal");
  const royal = packages.find((p) => p.id === "royal");
  return (
    <section id={sectionIds.packages} className="px-5 py-20 sm:px-8 sm:py-24">
      <SectionHeading eyebrow={t.eyebrow} title={t.title} />
      <p className="mx-auto mt-6 w-fit rounded-full border border-[#f1cdd0] bg-[#fbe6e6] px-5 py-2 text-center text-[14px] text-maroon-soft">
        ✦ {t.launchOffer}
      </p>

      <div className="mx-auto mt-12 grid max-w-6xl gap-6 md:grid-cols-2 lg:grid-cols-4 lg:items-start">
        {cards.map((p) => {
          const dark = p.popular;
          const text = t.items[p.id];
          const price = priceLabel(p, t);
          return (
            <article
              key={p.id}
              className={`relative flex flex-col rounded-[1.6rem] p-7 ${
                dark
                  ? "bg-[linear-gradient(170deg,#4a3352,#3b2840)] text-white shadow-[0_40px_70px_-30px_rgb(74_51_82/0.8)] lg:-mt-3"
                  : "card"
              }`}
            >
              {dark && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap tracked rounded-full bg-gold px-4 py-1 text-[11px] font-medium uppercase tracking-[0.22em] text-white">
                  {t.mostPopular}
                </span>
              )}
              <h3 lang="en" className="font-display text-[2rem] leading-none">{p.name}</h3>
              <p className={`mt-2 text-[14px] lg:min-h-[2.6rem] ${dark ? "text-white/75" : "text-ink-soft"}`}>{text.summary}</p>
              <p className="mt-5 flex items-baseline gap-1.5">
                {p.priceFrom && t.fromBefore && <span className={`text-[14px] ${dark ? "text-white/75" : "text-ink-soft"}`}>{t.fromBefore}</span>}
                <span className="text-[14px] font-medium">RM</span>
                <span className="font-display text-[3.4rem] leading-none">{formatPrice(p.price)}</span>
                {p.priceFrom && t.fromAfter && <span className={`text-[14px] ${dark ? "text-white/75" : "text-ink-soft"}`}>{t.fromAfter}</span>}
              </p>

              <ul className="mt-6 flex-1 space-y-3 text-[14.5px]">
                {text.includes.map((item) => (
                  <li key={item} className="flex gap-3">
                    <Check dark={dark} />
                    {item}
                  </li>
                ))}
                {text.notIncluded?.map((item) => (
                  <li key={item} className="flex gap-3 text-ink-soft/45">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-black/[0.04]" aria-hidden="true">
                      –
                    </span>
                    <span>
                      <span className="sr-only">{t.notIncluded} </span>
                      {item}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href={whatsappLink(fill(c.messages.package, { name: p.name, price }))}
                target="_blank"
                rel="noopener noreferrer"
                className={`${buttonClass} mt-8 w-full px-6 py-3.5 text-[15px] ${
                  dark
                    ? "bg-gold text-white hover:bg-gold-deep"
                    : p.priceFrom
                      ? "bg-maroon text-white hover:bg-maroon-soft"
                      : "border border-maroon text-maroon hover:bg-maroon hover:text-white"
                }`}
              >
                <WhatsAppIcon className="h-4 w-4" /> {fill(t.choose, { name: p.name })}
              </a>
              {p.designs.length > 0 && (
                <Link
                  href={designsPath(locale, p.id)}
                  className={`mt-3 rounded-full py-2 text-center text-[14.5px] underline underline-offset-4 transition ${
                    dark ? "text-gold-pale decoration-gold-pale/50 hover:text-white" : "text-gold-deep decoration-gold/50 hover:text-maroon"
                  }`}
                >
                  {t.viewSample} →
                </Link>
              )}
            </article>
          );
        })}
      </div>

      {royal && <RoyalCard p={royal} c={c} />}

      <ul className="mx-auto mt-12 flex max-w-5xl flex-wrap justify-center gap-3 text-[14px] text-ink-soft">
        {t.addOns.map((a) => (
          <li key={a.label} className="rounded-full border border-line bg-white px-4 py-2">
            + {a.label} <strong className="font-medium text-ink">{a.price}</strong>
          </li>
        ))}
      </ul>
      <p className="mt-5 text-center text-[13.5px] text-ink-soft">{t.paymentNote}</p>
      <p className="mt-2 text-center text-[13.5px] text-ink-soft">
        {t.preferForm}{" "}
        <a href={`#${sectionIds.contact}`} className="text-gold-deep underline underline-offset-4">
          {t.sendEnquiry}
        </a>
      </p>
      <p className="mt-6 text-center">
        <Link href={referPath[locale]} className="inline-block rounded-full border border-gold/40 bg-white px-5 py-2 text-[14px] text-gold-deep transition hover:border-gold hover:text-maroon">
          ✦ {fill(c.refer.packagesNote, { maxReward: referralMax.reward })}
        </Link>
      </p>
    </section>
  );
}

/** The made-from-scratch package: one wide card under the other four. */
function RoyalCard({ p, c }: { p: Package; c: Content }) {
  const t = c.packages;
  const text = t.items[p.id];
  return (
    <article className="relative mx-auto mt-10 max-w-6xl overflow-hidden rounded-[1.6rem] border border-gold/45 bg-[linear-gradient(135deg,#fffaf3,#f8ecdf)] p-7 shadow-[0_30px_60px_-35px_rgb(74_30_38/0.45)] sm:p-9">
      <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-gold/10" aria-hidden="true" />
      <div className="relative grid gap-8 lg:grid-cols-[1fr_1.6fr] lg:gap-12">
        <div className="flex flex-col">
          <p className="eyebrow flex items-center gap-2 text-[12px] uppercase tracking-[0.24em] text-gold-deep">
            <Crown className="h-3.5 w-5" /> {t.royalBadge}
          </p>
          <h3 lang="en" className="mt-3 font-display text-[2.4rem] leading-none text-maroon">{p.name}</h3>
          <p className="mt-2 text-[14.5px] text-ink-soft">{text.summary}</p>
          <p className="mt-5 flex items-baseline gap-1.5 text-maroon">
            {t.fromBefore && <span className="text-[14px] text-ink-soft">{t.fromBefore}</span>}
            <span className="text-[14px] font-medium">RM</span>
            <span className="font-display text-[3.4rem] leading-none">{formatPrice(p.price)}</span>
            {t.fromAfter && <span className="text-[14px] text-ink-soft">{t.fromAfter}</span>}
          </p>
          <a
            href={whatsappLink(fill(c.messages.package, { name: p.name, price: priceLabel(p, t) }))}
            target="_blank"
            rel="noopener noreferrer"
            className={`${buttonClass} mt-7 w-full bg-maroon px-6 py-3.5 text-[15px] text-white hover:bg-maroon-soft`}
          >
            <WhatsAppIcon className="h-4 w-4" /> {fill(t.choose, { name: p.name })}
          </a>
        </div>
        <div>
          <ul className="grid gap-3 text-[14.5px] sm:grid-cols-2 sm:gap-x-8">
            {text.includes.map((item) => (
              <li key={item} className="flex gap-3">
                <Check />
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-6 border-t border-gold/30 pt-4 text-[13.5px] text-ink-soft">{t.royalScope}</p>
        </div>
      </div>
      <RoyalProcess t={t.royalProcess} />
    </article>
  );
}
