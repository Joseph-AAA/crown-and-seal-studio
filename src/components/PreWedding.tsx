import { fill, type Content } from "@/data/content";
import { formatPrice, photoPacks, preweddingSamples, sectionIds, whatsappLink } from "@/data/studio";
import { buttonClass } from "./Buttons";
import { Icon, WhatsAppIcon } from "./Icons";

/** A photo in a gilded frame with a cream mat (the samples wall). */
function Frame({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return (
    <figure
      className={`group relative rounded-[3px] bg-[linear-gradient(135deg,#f3dfae_0%,#b98a4c_28%,#f6e7c3_50%,#9a6f36_74%,#e9cf98_100%)] p-[5px] shadow-[0_22px_40px_-18px_rgb(0_0_0/0.7)] ${className}`}
    >
      <div className="h-full rounded-[2px] bg-[#fbf5ea] p-2 shadow-[inset_0_0_0_1px_rgb(185_138_76/0.35),inset_0_2px_6px_rgb(74_30_38/0.18)] sm:p-2.5">
        <div className="relative h-full overflow-hidden ring-1 ring-[#b98a4c]/50">
          <img
            src={src}
            alt={alt}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
          />
        </div>
      </div>
    </figure>
  );
}

/** Pre-wedding photos: a separate service, with its own packs and WhatsApp orders. */
export function PreWedding({ c }: { c: Content }) {
  const t = c.prewedding;
  return (
    <section
      id={sectionIds.prewedding}
      className="bg-[radial-gradient(120%_80%_at_50%_0%,#6b3a42_0%,#4a1e26_55%,#3a161d_100%)] px-5 py-20 text-white sm:px-8 sm:py-24"
    >
      <div className="mx-auto max-w-2xl text-center">
        <p className="eyebrow !text-gold-pale">{t.eyebrow}</p>
        <h2 className="mt-3 font-display text-[2.3rem] leading-tight sm:text-5xl [[lang=my]_&]:text-[1.75rem] sm:[[lang=my]_&]:text-[2.4rem]">{t.title}</h2>
        <p className="mt-4 text-[15px] leading-relaxed text-white/80">{t.text}</p>
        <p className="mx-auto mt-5 w-fit rounded-full border border-gold/50 bg-white/5 px-5 py-2 text-[13.5px] text-gold-pale">✦ {t.note}</p>
      </div>

      {/* The samples wall: each column is one portrait or two landscapes, all the same height. */}
      <h3 className="sr-only">{t.galleryLabel}</h3>
      <div className="mx-auto mt-12 grid max-w-6xl grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
        {preweddingSamples.map((col, i) => (
          // On phones the columns sit two by two; swap the second row so portraits and pairs alternate.
          <div key={i} className={`flex aspect-[2/3] flex-col gap-4 sm:gap-6 ${i === 2 ? "max-lg:order-4" : i === 3 ? "max-lg:order-3" : ""}`}>
            {col.map((p) => (
              <Frame key={p.key} src={p.src} alt={t.alts[p.key]} className="min-h-0 flex-1" />
            ))}
          </div>
        ))}
      </div>

      <ol className="mx-auto mt-16 grid max-w-5xl gap-8 sm:grid-cols-3">
        {t.steps.map((s, i) => (
          <li key={s.title} className="text-center">
            <span className="mx-auto grid h-12 w-12 place-items-center rounded-full border border-gold/70 font-display text-xl text-gold-pale">{i + 1}</span>
            <h3 className="mt-4 font-display text-[1.45rem] [[lang=my]_&]:text-[1.15rem]">{s.title}</h3>
            <p className="mx-auto mt-1.5 max-w-[16rem] text-[14px] leading-relaxed text-white/75">{s.text}</p>
          </li>
        ))}
      </ol>

      <h3 className="mt-16 text-center font-display text-[1.9rem] [[lang=my]_&]:text-[1.4rem]">{t.packsTitle}</h3>
      <p className="mx-auto mt-3 max-w-xl text-center text-[14.5px] leading-relaxed text-gold-pale">{t.delivery}</p>
      <div className="mx-auto mt-9 grid max-w-5xl gap-5 md:grid-cols-3 md:items-center">
        {photoPacks.map((p) => {
          const price = `RM ${formatPrice(p.price)}`;
          const photos = fill(t.photos, { n: p.photos });
          return (
            <article
              key={p.id}
              className={`relative flex flex-col rounded-[1.4rem] p-7 text-center ${
                p.popular
                  ? "bg-[linear-gradient(170deg,#fdf8f3,#f3e3c6)] text-ink shadow-[0_30px_60px_-28px_rgb(0_0_0/0.8)] md:py-9"
                  : "border border-gold/35 bg-white/[0.06]"
              }`}
            >
              {p.popular && (
                <span className="tracked absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-gold px-4 py-1 text-[11px] font-medium uppercase tracking-[0.22em] text-white">
                  {c.packages.mostPopular}
                </span>
              )}
              <h4 lang="en" className="font-display text-[1.9rem] leading-none">{p.name}</h4>
              <p className={`mt-2 text-[14px] ${p.popular ? "text-ink-soft" : "text-white/70"}`}>{photos}</p>
              <p className="mt-4 flex items-baseline justify-center gap-1.5">
                <span className="text-[14px] font-medium">RM</span>
                <span className="font-display text-[3.2rem] leading-none">{formatPrice(p.price)}</span>
              </p>
              <ul className={`mt-4 space-y-1.5 text-[14px] ${p.popular ? "text-ink-soft" : "text-white/80"}`}>
                {t.packs[p.id].map((line) => (
                  <li key={line} className="flex items-start justify-center gap-2">
                    <Icon name="check" className={`mt-1 h-3.5 w-3.5 shrink-0 ${p.popular ? "text-gold-deep" : "text-gold-pale"}`} />
                    {line}
                  </li>
                ))}
              </ul>
              <a
                href={whatsappLink(fill(t.message, { name: p.name, n: p.photos, price }))}
                target="_blank"
                rel="noopener noreferrer"
                className={`${buttonClass} mt-6 px-6 py-3 text-[14.5px] ${
                  p.popular ? "bg-whatsapp text-white hover:bg-whatsapp-deep" : "border border-gold/60 text-gold-pale hover:bg-white/10"
                }`}
              >
                <WhatsAppIcon className="h-4 w-4" />
                {t.order}
              </a>
            </article>
          );
        })}
      </div>
      <p className="mt-6 text-center text-[13.5px] text-white/65">{t.allPacks}</p>
    </section>
  );
}
