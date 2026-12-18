import { nav } from "@/data/studio";
import { WhatsAppButton } from "./Buttons";
import { Wordmark } from "./Wordmark";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-cream/85 backdrop-blur-md [-webkit-backdrop-filter:blur(12px)]">
      <div className="mx-auto flex h-[4.5rem] max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <a href="#top" className="shrink-0" aria-label="Crown & Seal Studio — back to top">
          <Wordmark size="md" subtitle="desktop" />
        </a>
        <nav aria-label="Sections" className="hidden items-center gap-7 text-[14.5px] text-ink-soft lg:flex">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="transition hover:text-maroon">
              {n.label}
            </a>
          ))}
        </nav>
        <WhatsAppButton size="sm" />
      </div>
    </header>
  );
}
