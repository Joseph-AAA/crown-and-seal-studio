import { fill, type Content } from "@/data/content";
import { packages, sectionIds, whatsappLink } from "@/data/studio";
import { buttonClass } from "./Buttons";
import { Icon, WhatsAppIcon } from "./Icons";
import { SectionHeading } from "./SectionHeading";

export function Packages({ c }: { c: Content }) {
  const t = c.packages;
  return (
    <section id={sectionIds.packages} className="px-5 py-20 sm:px-8 sm:py-24">
      <SectionHeading eyebrow={t.eyebrow} title={t.title} />
      <p className="mx-auto mt-6 w-fit rounded-full border border-[#f1cdd0] bg-[#fbe6e6] px-5 py-2 text-center text-[14px] text-maroon-soft">
        ✦ {t.launchOffer}
      </p>

      <div className="mx-auto mt-12 grid max-w-6xl gap-6 md:grid-cols-2 lg:grid-cols-4 lg:items-start">
        {packages.map((p) => {
          const dark = p.popular;
          const text = t.items[p.id];
          const price = p.priceFrom ? [t.fromBefore, `RM ${p.price}`, t.fromAfter].filter(Boolean).join(" ") : `RM ${p.price}`;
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
                <span className="font-display text-[3.4rem] leading-none">{p.price}</span>
                {p.priceFrom && t.fromAfter && <span className={`text-[14px] ${dark ? "text-white/75" : "text-ink-soft"}`}>{t.fromAfter}</span>}
              </p>

              <ul className="mt-6 flex-1 space-y-3 text-[14.5px]">
                {text.includes.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full ${dark ? "bg-gold/30 text-gold-pale" : "bg-gold-pale text-gold-deep"}`}>
                      <Icon name="check" className="h-3 w-3" />
                    </span>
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
            </article>
          );
        })}
      </div>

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
    </section>
  );
}
