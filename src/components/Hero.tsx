import Image from "next/image";
import { languages } from "@/data/studio";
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
      <span className="grid h-9 w-9 place-items-center rounded-full bg-gold-pale text-gold-deep">
        <Icon name={icon} className="h-4 w-4" />
      </span>
      <span className="leading-tight">
        <span className="block text-[14px] font-medium text-ink">{title}</span>
        <span className="block text-[12.5px] text-ink-soft">{text}</span>
      </span>
    </div>
  );
}

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-[radial-gradient(ellipse_at_85%_15%,#f6dfe0_0%,transparent_55%),linear-gradient(180deg,#fbf3ec,#fdf8f3)]">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-16 pt-12 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:pb-24 lg:pt-20">
        <div>
          <p className="font-script text-[2.1rem] leading-none text-gold sm:text-[2.6rem]">Your love. Your story.</p>
          <h1 className="mt-4 font-display text-[2.7rem] font-medium leading-[1.05] text-ink sm:text-[3.6rem]">
            Wedding invitations that <em className="font-medium text-plum">open like a letter</em>
          </h1>
          <p className="mt-6 max-w-xl text-[16.5px] leading-relaxed text-ink-soft">
            A beautiful wedding website your guests open with one tap — the envelope, your story, the venue map and RSVP, in
            the languages your families speak.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#demo" className={`${buttonClass} bg-maroon px-7 py-3.5 text-[15px] text-white hover:bg-maroon-soft`}>
              View live demo <Icon name="arrow" className="h-4 w-4" />
            </a>
            <WhatsAppButton />
          </div>
          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Languages we write in">
            {languages.map((l) => (
              <li key={l.code} lang={l.code} className="rounded-full border border-line bg-white/70 px-4 py-1.5 text-[13.5px] text-ink-soft">
                {l.label}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto aspect-[1/0.95] w-full max-w-[520px]">
          <Phone src="/images/demo/phone-rsvp.jpg" alt="RSVP page of a real Crown & Seal invitation" className="float-b right-[8%] top-[5%] w-[41%]" />
          <Phone src="/images/demo/phone-opening.jpg" alt="Opening page of a real Crown & Seal invitation, with the wax-seal envelope" className="float-a left-[14%] top-0 z-[1] w-[44%]" priority />
          <Badge icon="mail" title="Online RSVP" text="Replies arrive instantly" className="bottom-[14%] left-0" />
          <Badge icon="globe" title="4 languages" text="Guests choose theirs" className="bottom-[2%] right-0 hidden sm:flex" />
        </div>
      </div>
    </section>
  );
}
