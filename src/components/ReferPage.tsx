import Link from "next/link";
import { content, fill, localePath, referPath, type Locale } from "@/data/content";
import { packages, referralMax } from "@/data/studio";
import { Footer } from "./Contact";
import { Header } from "./Header";
import { ReferForm } from "./ReferForm";

/** /refer (English) and /my/refer (Burmese): referral codes for people who recommend us. */
export function ReferPage({ locale }: { locale: Locale }) {
  const c = content[locale];
  const t = c.refer;
  const max = { maxDiscount: referralMax.discount, maxReward: referralMax.reward };
  const other: Locale = locale === "en" ? "my" : "en";

  return (
    <div lang={locale}>
      <Header c={c} locale={locale} base={localePath[locale]} switchHref={referPath[other]} />
      <main className="px-5 pb-20 pt-10 sm:px-8 sm:pt-14">
        <div className="mx-auto max-w-6xl">
          <Link href={localePath[locale]} className="text-[14px] text-gold-deep underline-offset-4 hover:underline">
            {t.backHome}
          </Link>
        </div>

        <div className="mx-auto mt-8 grid max-w-6xl gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-start">
          <div>
            <p className="eyebrow text-[12px] uppercase tracking-[0.28em] text-gold-deep">{t.eyebrow}</p>
            <h1 className="mt-4 font-display text-[2.7rem] leading-[1.08] text-ink sm:text-[3.4rem] [[lang=my]_&]:text-[2.1rem] [[lang=my]_&]:sm:text-[2.6rem]">{t.title}</h1>
            <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-ink-soft">{fill(t.intro, max)}</p>

            <ol className="mt-9 space-y-5">
              {t.steps.map((s, i) => (
                <li key={s.title} className="flex gap-4">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-maroon font-display text-[1.2rem] text-white">{i + 1}</span>
                  <div>
                    <p className="font-display text-[1.35rem] leading-tight text-ink [[lang=my]_&]:text-[1.1rem]">{s.title}</p>
                    <p className="mt-1 text-[14.5px] text-ink-soft">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>

            <h2 className="mt-12 font-display text-[1.8rem] text-ink [[lang=my]_&]:text-[1.4rem]">{t.tableTitle}</h2>
            <div className="card mt-4 overflow-hidden !rounded-2xl">
              <table className="w-full text-left text-[14.5px]">
                <thead className="bg-gold-pale/60 text-[13px] text-ink-soft">
                  <tr>
                    <th scope="col" className="px-5 py-3 font-medium">{t.colPackage}</th>
                    <th scope="col" className="px-5 py-3 text-right font-medium">{t.colDiscount}</th>
                    <th scope="col" className="px-5 py-3 text-right font-medium">{t.colReward}</th>
                  </tr>
                </thead>
                <tbody>
                  {packages.map((p) => (
                    <tr key={p.id} className="border-t border-line">
                      <th scope="row" className="px-5 py-3 font-normal" lang="en">
                        <span className="font-display text-[1.2rem] text-ink">{p.name}</span>
                      </th>
                      <td className="px-5 py-3 text-right text-ink-soft">RM {p.referral.discount}</td>
                      <td className="px-5 py-3 text-right font-medium text-maroon">RM {p.referral.reward}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ul className="mt-5 space-y-2 text-[13.5px] text-ink-soft">
              {t.terms.map((term) => (
                <li key={term} className="flex gap-2">
                  <span className="text-gold" aria-hidden="true">✦</span>
                  {term}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:sticky lg:top-24">
            <ReferForm t={t} locale={locale} generalMessage={c.messages.general} />
          </div>
        </div>
      </main>
      <Footer c={c} locale={locale} />
    </div>
  );
}
