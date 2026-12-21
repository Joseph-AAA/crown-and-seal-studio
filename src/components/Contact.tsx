import Link from "next/link";
import { referPath, type Content, type Locale } from "@/data/content";
import { callLink, packages, sectionIds, studio, whatsappLink } from "@/data/studio";
import { EnquiryForm } from "./EnquiryForm";
import { Icon, WhatsAppIcon } from "./Icons";
import { Wordmark } from "./Wordmark";

/** Contact cards: label only, no number on the page (owner's choice). */
function ContactCard({ href, external, icon, title, text }: { href: string; external?: boolean; icon: React.ReactNode; title: string; text: string }) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="card group flex items-center gap-4 !rounded-2xl p-5 transition hover:border-gold"
    >
      {icon}
      <span className="flex-1">
        <span className="block font-medium text-ink">{title}</span>
        <span className="block text-[13.5px] text-ink-soft">{text}</span>
      </span>
      <Icon name="arrow" className="h-4 w-4 text-gold transition group-hover:translate-x-1" />
    </a>
  );
}

export function Contact({ c }: { c: Content }) {
  return (
    <section id={sectionIds.contact} className="bg-blush px-5 py-20 sm:px-8 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="eyebrow">{c.contact.eyebrow}</p>
          <h2 className="mt-3 font-display text-[2.5rem] leading-tight text-ink sm:text-5xl [[lang=my]_&]:text-[1.9rem] sm:[[lang=my]_&]:text-[2.4rem]">{c.contact.title}</h2>
          <p className="mt-4 text-[15.5px] text-ink-soft">{c.contact.text}</p>
          <div className="mt-8 space-y-4">
            <ContactCard
              href={whatsappLink(c.messages.general)}
              external
              title={c.whatsappUs}
              text={c.contact.whatsappText}
              icon={<span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-whatsapp text-white"><WhatsAppIcon className="h-6 w-6" /></span>}
            />
            <ContactCard
              href={callLink}
              title={c.callUs}
              text={c.contact.callText}
              icon={<span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-maroon text-white"><Icon name="phone" /></span>}
            />
          </div>
        </div>
        <EnquiryForm t={c.form} generalMessage={c.messages.general} packageNames={packages.map((p) => ({ id: p.id, name: p.name }))} />
      </div>
    </section>
  );
}

export function Footer({ c, locale }: { c: Content; locale: Locale }) {
  return (
    <footer className="bg-footer px-5 py-10 text-[14px] text-white/70 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 text-center md:grid md:grid-cols-[1fr_auto_1fr]">
        <div className="md:justify-self-start">
          <Wordmark tone="light" size="sm" centerOnPhone />
        </div>
        <div className="space-y-1.5">
          <p>
            {c.footer.tagline} · <span className="whitespace-nowrap">{c.footer.city}</span>
          </p>
          <Link href={referPath[locale]} className="inline-block text-gold-pale underline-offset-4 hover:text-white hover:underline">
            ✦ {c.footer.refer}
          </Link>
        </div>
        <a href={whatsappLink(c.messages.general)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-white md:justify-self-end">
          <WhatsAppIcon className="h-4 w-4" /> {c.whatsappUs}
        </a>
      </div>
      <p className="mt-8 text-center text-[12.5px] text-white/45">© {new Date().getFullYear()} {studio.name}</p>
    </footer>
  );
}
