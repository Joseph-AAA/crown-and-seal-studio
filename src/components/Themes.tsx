import { themes } from "@/data/studio";
import { SectionHeading } from "./SectionHeading";

export function Themes() {
  return (
    <section className="bg-blush px-5 py-20 sm:px-8 sm:py-24">
      <SectionHeading
        eyebrow="Choose your colours"
        title="Five designs to start from"
        text="Each matched to the invitation's artwork — or we tailor the colours to your wedding palette."
      />
      <ul className="mx-auto mt-12 grid max-w-6xl grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {themes.map((t) => (
          <li key={t.name} className="card overflow-hidden !rounded-2xl text-center">
            <div className="relative h-28" style={{ background: `linear-gradient(180deg, ${t.sky} 0%, ${t.bloom} 62%, #fff 100%)` }}>
              <span
                className="absolute -bottom-5 left-1/2 h-10 w-10 -translate-x-1/2 rounded-full border-4 border-white"
                style={{ background: t.dot }}
                aria-hidden="true"
              />
            </div>
            <p className="mt-8 font-display text-[1.25rem] text-ink">{t.name}</p>
            <div className="mb-5 mt-3 flex justify-center gap-1.5" aria-hidden="true">
              {t.swatches.map((c) => (
                <span key={c} className="h-4 w-4 rounded-full border border-black/5" style={{ background: c }} />
              ))}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
