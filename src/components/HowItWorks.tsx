import type { Content } from "@/data/content";
import { sectionIds } from "@/data/studio";
import { Icon } from "./Icons";
import { SectionHeading } from "./SectionHeading";

export function HowItWorks({ c }: { c: Content }) {
  return (
    <section id={sectionIds.how} className="bg-blush px-5 py-20 sm:px-8 sm:py-24">
      <SectionHeading eyebrow={c.how.eyebrow} title={c.how.title} />
      <ol className="relative mx-auto mt-14 grid max-w-6xl gap-10 sm:grid-cols-2 lg:grid-cols-4">
        {/* dashed line behind the numbers (desktop) */}
        <span className="absolute left-[12.5%] right-[12.5%] top-8 hidden border-t border-dashed border-gold/60 lg:block" aria-hidden="true" />
        {c.how.steps.map((s, i) => (
          <li key={s.title} className="relative text-center">
            <span className="mx-auto grid h-16 w-16 place-items-center rounded-full border border-gold bg-blush font-display text-2xl text-gold-deep">
              {i + 1}
            </span>
            <h3 className="mt-5 font-display text-[1.6rem] text-ink [[lang=my]_&]:text-[1.25rem]">{s.title}</h3>
            <p className="mx-auto mt-2 max-w-[15rem] text-[14px] leading-relaxed text-ink-soft">{s.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Faq({ c }: { c: Content }) {
  return (
    <section id={sectionIds.faq} className="px-5 py-20 sm:px-8 sm:py-24">
      <SectionHeading eyebrow={c.faq.eyebrow} title={c.faq.title} />
      <div className="mx-auto mt-12 grid max-w-6xl gap-4 md:grid-cols-2 md:items-start">
        {c.faq.items.map((f) => (
          <details key={f.q} className="card group !rounded-2xl px-6 py-5">
            <summary className="flex cursor-pointer items-start justify-between gap-4 font-display text-[1.4rem] leading-snug text-ink [[lang=my]_&]:text-[1.1rem]">
              {f.q}
              <Icon name="plus" className="faq-plus mt-1.5 h-4 w-4 shrink-0 text-gold transition-transform" />
            </summary>
            <p className="mt-3 text-[14.5px] leading-relaxed text-ink-soft">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
