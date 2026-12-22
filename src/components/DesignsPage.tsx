import Image from "next/image";
import Link from "next/link";
import { content, designsPath, fill, localePath, type Locale } from "@/data/content";
import { packages, sectionIds, whatsappLink, type Design, type Package, type PackageId } from "@/data/studio";
import { buttonClass } from "./Buttons";
import { Footer } from "./Contact";
import { Header } from "./Header";
import { WhatsAppIcon } from "./Icons";
import { priceLabel } from "./Packages";

/** Packages that have designs to show: these get a /designs/<id> page. */
export const packagesWithDesigns = packages.filter((p) => p.designs.length > 0);

export function findPackage(id: string): Package | undefined {
  return packagesWithDesigns.find((p) => p.id === id);
}

/** /designs/<package> (English) and /my/designs/<package> (Burmese): the package's designs as cards. */
export function DesignsPage({ locale, pkg }: { locale: Locale; pkg: PackageId }) {
  const c = content[locale];
  const t = c.designs;
  const p = findPackage(pkg)!;
  const other: Locale = locale === "en" ? "my" : "en";

  return (
    <div lang={locale}>
      <Header c={c} locale={locale} base={localePath[locale]} switchHref={designsPath(other, pkg)} />
      <main className="px-5 pb-20 pt-10 sm:px-8 sm:pt-14">
        <div className="mx-auto max-w-6xl">
          <Link href={localePath[locale]} className="text-[14px] text-gold-deep underline-offset-4 hover:underline">
            {t.backHome}
          </Link>
          <p className="eyebrow mt-8 text-[12px] uppercase tracking-[0.28em] text-gold-deep">{fill(t.eyebrow, { package: p.name, price: p.price })}</p>
          <h1 className="mt-4 font-display text-[2.7rem] leading-[1.08] text-ink sm:text-[3.4rem] [[lang=my]_&]:text-[2.1rem] [[lang=my]_&]:sm:text-[2.6rem]">{t.title}</h1>
          <p className="mt-5 max-w-2xl text-[16px] leading-relaxed text-ink-soft">{t.intro}</p>

          <div className="mt-12 space-y-10">
            {p.designs.map((d) => (
              <DesignCard key={d.id} d={d} p={p} locale={locale} />
            ))}
          </div>

          <p className="mt-12 text-center">
            <a href={`${localePath[locale]}#${sectionIds.packages}`} className="text-[14.5px] text-gold-deep underline underline-offset-4 hover:text-maroon">
              {t.compare} →
            </a>
          </p>
        </div>
      </main>
      <Footer c={c} locale={locale} />
    </div>
  );
}

function Phone({ src, alt, priority }: { src: string; alt: string; priority?: boolean }) {
  return (
    <div className="relative aspect-[390/845] w-full overflow-hidden rounded-[1.6rem] border-[5px] border-[#2a1f24] bg-[#2a1f24] shadow-[0_30px_50px_-25px_rgb(74_30_38/0.55)]">
      <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 220px, 42vw" className="object-cover object-top" priority={priority} />
    </div>
  );
}

function DesignCard({ d, p, locale }: { d: Design; p: Package; locale: Locale }) {
  const c = content[locale];
  const t = c.designs;
  const message = fill(c.messages.design, { name: p.name, price: priceLabel(p, c.packages), design: d.name });
  return (
    <article className="card grid gap-8 !rounded-[1.6rem] p-6 sm:p-9 lg:grid-cols-[auto_1fr] lg:items-center lg:gap-14">
      <div className={`mx-auto grid w-full gap-4 sm:gap-6 ${d.insideImage ? "max-w-[460px] grid-cols-2 lg:w-[460px]" : "max-w-[220px] grid-cols-1 lg:w-[220px]"}`}>
        <Phone src={d.image} alt={fill(t.altCover, { design: d.name })} priority />
        {d.insideImage && <Phone src={d.insideImage} alt={fill(t.altInside, { design: d.name })} />}
      </div>

      <div>
        {d.tradition && (
          <p className="w-fit rounded-full bg-gold-pale/70 px-3.5 py-1 text-[13px] text-gold-deep">{d.tradition[locale]}</p>
        )}
        <h2 lang="en" className="mt-3 font-display text-[2.3rem] leading-tight text-maroon">{d.name}</h2>
        {d.includes && (
          <p className="mt-3 flex gap-2 text-[15px] leading-relaxed text-ink-soft">
            <span aria-hidden="true" className="text-gold-deep">✓</span>
            {d.includes[locale]}
          </p>
        )}

        {d.colours && d.colours.length > 0 && (
          <div className="mt-6">
            <h3 className="text-[13px] uppercase tracking-[0.2em] text-ink-soft [[lang=my]_&]:normal-case [[lang=my]_&]:tracking-normal">{t.colours}</h3>
            <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-3">
              {d.colours.map((col) => (
                <li key={col.name} className="flex items-center gap-2.5 text-[14.5px]">
                  <span
                    className="h-7 w-7 shrink-0 rounded-full border border-black/10 shadow-sm"
                    style={{ background: `conic-gradient(${col.swatches.map((s, i, a) => `${s} ${(i / a.length) * 100}% ${((i + 1) / a.length) * 100}%`).join(", ")})` }}
                    aria-hidden="true"
                  />
                  <span lang="en">{col.name}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a
            href={d.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`${buttonClass} border border-maroon px-7 py-3.5 text-[15px] text-maroon hover:bg-maroon hover:text-white`}
          >
            {t.viewLive} ↗
          </a>
          <a
            href={whatsappLink(message)}
            target="_blank"
            rel="noopener noreferrer"
            className={`${buttonClass} bg-whatsapp px-7 py-3.5 text-[15px] text-white shadow-[0_10px_24px_-10px_rgb(34_164_90/0.7)] hover:bg-whatsapp-deep`}
          >
            <WhatsAppIcon className="h-4 w-4" /> {t.choose}
          </a>
        </div>
        {d.sample && <p className="mt-4 text-[13.5px] text-ink-soft">{t.sampleNote}</p>}
      </div>
    </article>
  );
}
