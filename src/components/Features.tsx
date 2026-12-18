import { features, reasons } from "@/data/studio";
import { Icon } from "./Icons";
import { SectionHeading } from "./SectionHeading";

export function Reasons() {
  return (
    <section className="px-5 py-20 sm:px-8 sm:py-24">
      <SectionHeading eyebrow="Why a wedding website" title="More than a card on WhatsApp" divider />
      <div className="mx-auto mt-12 grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {reasons.map((r) => (
          <article key={r.title} className="card p-6">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gold-pale text-gold-deep">
              <Icon name={r.icon} />
            </span>
            <h3 className="mt-5 font-display text-[1.6rem] leading-tight text-ink">{r.title}</h3>
            <p className="mt-2 text-[14.5px] leading-relaxed text-ink-soft">{r.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Features() {
  return (
    <section id="features" className="bg-blush px-5 py-20 sm:px-8 sm:py-24">
      <SectionHeading eyebrow="Everything included" title="Made for your wedding day" />
      <ul className="mx-auto mt-12 grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((f) => (
          <li key={f.title} className="flex gap-4 rounded-2xl border border-line bg-cream p-5">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#f6e6dc] text-gold-deep">
              <Icon name={f.icon} className="h-4.5 w-4.5" />
            </span>
            <span>
              <span className="block font-medium text-ink">{f.title}</span>
              <span className="mt-1 block text-[13.5px] leading-snug text-ink-soft">{f.text}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
