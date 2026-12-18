import { Icon } from "./Icons";

export function SectionHeading({
  eyebrow,
  title,
  text,
  divider = false,
}: {
  eyebrow: string;
  title: string;
  text?: string;
  divider?: boolean;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-3 font-display text-[2.3rem] leading-tight text-ink sm:text-5xl [[lang=my]_&]:text-[1.75rem] sm:[[lang=my]_&]:text-[2.4rem]">{title}</h2>
      {divider && (
        <div className="mt-5 flex items-center justify-center gap-3 text-gold" aria-hidden="true">
          <span className="h-px w-14 bg-gold/60" />
          <Icon name="heart" className="h-3.5 w-3.5" />
          <span className="h-px w-14 bg-gold/60" />
        </div>
      )}
      {text && <p className="mt-4 text-[15px] leading-relaxed text-ink-soft">{text}</p>}
    </div>
  );
}
