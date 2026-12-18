import { callLink, studio, whatsappLink } from "@/data/studio";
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

export function Contact() {
  return (
    <section id="contact" className="bg-blush px-5 py-20 sm:px-8 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="eyebrow">Contact</p>
          <h2 className="mt-3 font-display text-[2.5rem] leading-tight text-ink sm:text-5xl">Let&apos;s create your invitation</h2>
          <p className="mt-4 text-[15.5px] text-ink-soft">Tell us about your day — we usually reply within a few hours.</p>
          <div className="mt-8 space-y-4">
            <ContactCard
              href={whatsappLink()}
              external
              title="WhatsApp us"
              text="Fastest reply · opens a chat"
              icon={<span className="grid h-12 w-12 place-items-center rounded-xl bg-whatsapp text-white"><WhatsAppIcon className="h-6 w-6" /></span>}
            />
            <ContactCard
              href={callLink}
              title="Call us"
              text="Tap to call"
              icon={<span className="grid h-12 w-12 place-items-center rounded-xl bg-maroon text-white"><Icon name="phone" /></span>}
            />
          </div>
        </div>
        <EnquiryForm />
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-footer px-5 py-10 text-[14px] text-white/70 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 text-center md:flex-row md:justify-between md:text-left">
        <Wordmark tone="light" size="sm" />
        <p>
          {studio.tagline} · {studio.city}
        </p>
        <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-white">
          <WhatsAppIcon className="h-4 w-4" /> WhatsApp us
        </a>
      </div>
      <p className="mt-8 text-center text-[12.5px] text-white/45">© {new Date().getFullYear()} {studio.name}</p>
    </footer>
  );
}
