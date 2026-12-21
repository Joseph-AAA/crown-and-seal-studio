import { studio } from "@/data/studio";
import { Crown } from "./Icons";

/** "Crown & Seal" with the small crown above an italic gold ampersand (the chosen logo). */
export function Wordmark({ tone = "dark", size = "md", subtitle = true, centerOnPhone = false }: { tone?: "dark" | "light"; size?: "sm" | "md" | "lg"; /** "desktop": hidden on phones, where the header is tight. */ subtitle?: boolean | "desktop"; /** Centre the name over the subtitle below md (footer). */ centerOnPhone?: boolean }) {
  const [first, second] = studio.wordmark;
  const word = tone === "dark" ? "text-maroon" : "text-[#fbf3e8]";
  const sub = tone === "dark" ? "text-gold-deep" : "text-gold-pale/80";
  const s = {
    sm: { word: "text-[22px]", amp: "text-[27px]", sub: "text-[8px]" },
    md: { word: "text-[24px] sm:text-[27px]", amp: "text-[30px] sm:text-[34px]", sub: "text-[8px] sm:text-[9px]" },
    lg: { word: "text-[32px]", amp: "text-[40px]", sub: "text-[10px]" },
  }[size];

  return (
    <span className={`inline-flex flex-col items-start leading-none ${centerOnPhone ? "max-md:items-center" : ""}`}>
      <span className={`flex items-baseline gap-[0.16em] font-display font-medium ${s.word} ${word}`} role="img" aria-label={studio.name}>
        <span aria-hidden="true">{first}</span>
        <span className={`relative italic font-semibold text-gold ${s.amp}`} aria-hidden="true">
          &amp;
          <Crown className="absolute left-1/2 top-[-0.18em] h-[0.3em] w-[0.44em] -translate-x-1/2" fill="var(--color-gold)" />
        </span>
        <span aria-hidden="true">{second}</span>
      </span>
      {subtitle && (
        <span className={`mt-1 font-sans uppercase tracking-[0.32em] ${s.sub} ${sub} ${subtitle === "desktop" ? "max-sm:hidden" : ""}`}>{studio.subtitle}</span>
      )}
    </span>
  );
}
