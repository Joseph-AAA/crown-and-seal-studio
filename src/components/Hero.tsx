import Image from "next/image";
import type { Content } from "@/data/content";
import { languages, sectionIds } from "@/data/studio";
import { buttonClass, WhatsAppButton } from "./Buttons";
import { Icon } from "./Icons";

function Phone({ src, alt, className, priority }: { src: string; alt: string; className: string; priority?: boolean }) {
  return (
    <div className={`absolute rounded-[2.4rem] bg-[#2b211f] p-[7px] shadow-[0_40px_70px_-30px_rgb(58_32_30/0.65)] ${className}`}>
      <div className="relative aspect-[390/844] overflow-hidden rounded-[2rem] bg-[#c9d3c4]">
        <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 240px, 45vw" className="object-cover" priority={priority} />
        <span className="absolute left-1/2 top-2.5 h-5 w-[34%] -translate-x-1/2 rounded-full bg-[#1d1716]" aria-hidden="true" />
      </div>
    </div>
  );
}

function Badge({ icon, title, text, className }: { icon: "mail" | "globe"; title: string; text: string; className: string }) {
  return (
    <div className={`absolute z-10 flex items-center gap-3 rounded-2xl border border-line bg-white/95 px-4 py-3 shadow-[0_16px_34px_-18px_rgb(74_30_38/0.45)] ${className}`}>
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gold-pale text-gold-deep">
        <Icon name={icon} className="h-4 w-4" />
      </span>
      <span className="leading-tight [[lang=my]_&]:leading-normal">
        <span className="block text-[14px] font-medium text-ink">{title}</span>
        <span className="block text-[12.5px] text-ink-soft">{text}</span>
      </span>
    </div>
  );
}

export function Hero({ c }: { c: Content }) {
  const h = c.hero;
  return (
    <section id="top" className="relative overflow-hidden bg-[radial-gradient(ellipse_at_85%_15%,#f6dfe0_0%,transparent_55%),linear-gradient(180deg,#fbf3ec,#fdf8f3)]">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-16 pt-12 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:pb-24 lg:pt-20">
        <div>
          <p className="font-script text-[2.1rem] leading-none text-gold sm:text-[2.6rem]" lang="en">{h.script}</p>
          <h1 className="mt-4 font-display text-[2.7rem] font-medium leading-[1.05] text-ink sm:text-[3.6rem] [[lang=my]_&]:text-[2.2rem] sm:[[lang=my]_&]:text-[2.9rem]">
            {h.titleBefore}
            <em className="font-medium text-plum">{h.titleEm}</em>
            {h.titleAfter}
          </h1>
          <p className="mt-6 max-w-xl text-[16.5px] leading-relaxed text-ink-soft">{h.text}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={`#${sectionIds.demo}`} className={`${buttonClass} bg-maroon px-7 py-3.5 text-[15px] text-white hover:bg-maroon-soft`}>
              {h.viewDemo} <Icon name="arrow" className="h-4 w-4" />
            </a>
            <WhatsAppButton message={c.messages.general} label={c.whatsappUs} />
          </div>
          {/* Information, not buttons: the languages an invitation can be written in. */}
          <p className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-1 text-[14px] text-ink-soft">
            <span className="tracked text-[12px] uppercase tracking-[0.2em] text-gold-deep">{h.languagesLabel}</span>
            {languages.map((l, i) => (
              <span key={l.code} className="flex items-center gap-3">
                {i > 0 && <span className="text-gold/70" aria-hidden="true">·</span>}
                <span lang={l.code}>{l.label}</span>
              </span>
            ))}
          </p>
        </div>

        <div className="relative mx-auto aspect-[1/0.95] w-full max-w-[520px]">
          <Phone src="/images/demo/phone-rsvp.jpg" alt={h.altRsvp} className="float-b right-[8%] top-[5%] w-[41%]" />
          <Phone src="/images/demo/phone-opening.jpg" alt={h.altOpening} className="float-a left-[14%] top-0 z-[1] w-[44%]" priority />
          <Badge icon="mail" title={h.rsvpTitle} text={h.rsvpText} className="bottom-[14%] left-0" />
          <Badge icon="globe" title={h.langTitle} text={h.langText} className="bottom-[2%] right-0 hidden sm:flex" />
        </div>
      </div>
    </section>
  );
}
