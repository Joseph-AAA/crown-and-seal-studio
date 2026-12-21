import Image from "next/image";
import type { Content } from "@/data/content";
import { demo } from "@/data/studio";

/**
 * "How we make a Royal invitation": mood board → design sketch → finished site.
 * Every picture comes from the real Nyi & Kelister project (public/images/royal is cut
 * from the live site; the sketch is the same layout drawn as lines).
 */
export function RoyalProcess({ t }: { t: Content["packages"]["royalProcess"] }) {
  const tiles = [<MoodBoard key="mood" />, <DesignSketch key="sketch" />, <FinishedPhone key="done" />];
  return (
    <div className="relative mt-9 border-t border-gold/30 pt-8">
      <p className="eyebrow text-center text-[12px] uppercase tracking-[0.24em] text-gold-deep">{t.title}</p>
      <ol className="mx-auto mt-6 grid max-w-sm gap-8 sm:max-w-none sm:grid-cols-3 sm:gap-6 lg:gap-10">
        {t.steps.map((step, i) => (
          <li key={step.title} className="relative">
            <div className="overflow-hidden rounded-2xl border border-gold/25 shadow-[0_20px_40px_-28px_rgb(74_30_38/0.5)]">{tiles[i]}</div>
            {i < 2 && (
              <span className="absolute -right-[1.15rem] top-[40%] hidden h-7 w-7 place-items-center rounded-full bg-white text-gold-deep shadow sm:grid lg:-right-[1.6rem]" aria-hidden="true">
                →
              </span>
            )}
            <p className="mt-4 flex items-baseline gap-2">
              <span className="font-display text-[1.5rem] leading-none text-gold-deep">{i + 1}</span>
              <span className="font-display text-[1.35rem] leading-tight text-maroon">{step.title}</span>
            </p>
            <p className="mt-1 text-[14px] text-ink-soft">{step.text}</p>
            {i === 2 && (
              <a href={demo.url} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-[14px] text-gold-deep underline underline-offset-4">
                {t.seeFinished}
              </a>
            )}
          </li>
        ))}
      </ol>
      <p className="mt-6 text-center text-[13px] text-ink-soft">{t.example}</p>
    </div>
  );
}

const tile = "@container relative aspect-[4/5] w-full";

/** ① Mood board: Nyi & Kelister's real blossoms, seal, colours and fonts. */
function MoodBoard() {
  const sage = ["#5f7559", "#829477", "#b7c7a8", "#f2f3ec"];
  return (
    <div className={`${tile} bg-[#f5f3ec]`} lang="en">
      <figure className="absolute left-[6%] top-[6%] w-[58%] -rotate-3 bg-white p-[2.5%] shadow-md">
        <Image src="/images/royal/blossom-branch.webp" alt="" width={360} height={283} className="h-auto w-full" />
      </figure>
      <Image src="/images/royal/seal.webp" alt="" width={240} height={240} className="absolute right-[7%] top-[9%] w-[33%] rotate-6 drop-shadow-md" />
      <div className="absolute right-[8%] top-[45%] flex gap-[3cqw]">
        {sage.map((c) => (
          <span key={c} className="h-[7.5cqw] w-[7.5cqw] rounded-full border border-black/10" style={{ background: c }} />
        ))}
      </div>
      <figure className="absolute bottom-[6%] right-[5%] w-[47%] rotate-3 bg-white p-[2.5%] shadow-md">
        <Image src="/images/royal/envelope-flowers.webp" alt="" width={376} height={208} className="h-auto w-full" />
      </figure>
      <div className="absolute bottom-[8%] left-[6%] w-[44%] text-[#40533f]">
        <p className="whitespace-nowrap font-display text-[8cqw] italic leading-none">
          Nyi <span className="font-script not-italic text-[#829477]">&amp;</span> Kelister
        </p>
        <p className="mt-[7cqw] font-display text-[13cqw] leading-none text-[#829477]/70">Aa</p>
        <p className="mt-[1.5cqw] whitespace-nowrap text-[3.2cqw] uppercase tracking-[0.12em] text-[#5f7559]/70">Cormorant · Pinyon</p>
      </div>
    </div>
  );
}

/** ② The design: the Nyi & Kelister opening page drawn as a line sketch. */
function DesignSketch() {
  const line = "#b9b2a6";
  const gold = "#b98a4c";
  // phone: same proportions as the finished screenshot (9 : 19.5)
  const px = 70, py = 15, pw = 160, ph = 345;
  return (
    <div className={`${tile} bg-[#fbf9f4] bg-[radial-gradient(#e4ddd0_1px,transparent_1px)] [background-size:14px_14px]`}>
      <svg viewBox="0 0 300 375" className="absolute inset-0 h-full w-full" aria-hidden="true" fill="none" strokeLinecap="round">
        <rect x={px} y={py} width={pw} height={ph} rx="20" fill="#fff" stroke={line} strokeWidth="1.6" />
        {/* header: logo + language pill + music */}
        <path d={`M${px + 14} ${py + 24}h34`} stroke={line} strokeWidth="5" />
        <path d={`M${px + 27} ${py + 14}l4 4 4-4`} stroke={gold} strokeWidth="1.4" />
        <rect x={px + 92} y={py + 16} width="38" height="15" rx="7.5" stroke={line} strokeWidth="1.2" />
        <circle cx={px + 143} cy={py + 23.5} r="7.5" stroke={line} strokeWidth="1.2" />
        {/* title + names in script + date */}
        <path d={`M${px + 34} ${py + 62}h92`} stroke={line} strokeWidth="4" />
        <path d={`M${px + 24} ${py + 84}c12-8 20 8 32 0s20 8 32 0 20 8 32 0 14 6 20 2`} stroke={line} strokeWidth="1.8" />
        <text x={px + pw / 2} y={py + 106} textAnchor="middle" fontSize="11" fill={gold} fontFamily="serif" fontStyle="italic">&amp;</text>
        <path d={`M${px + 36} ${py + 124}c10-8 18 8 28 0s18 8 28 0 18 8 28 0 10 6 16 2`} stroke={line} strokeWidth="1.8" />
        <path d={`M${px + 56} ${py + 146}h48`} stroke={line} strokeWidth="2.4" />
        {/* blossom branch, sketched */}
        <path d={`M${px + pw - 4} ${py + 36}c-14 4-30 9-48 16`} stroke={line} strokeWidth="1.2" />
        {[[px + pw - 14, py + 40], [px + pw - 30, py + 44], [px + pw - 46, py + 49]].map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r="3.2" stroke={gold} strokeWidth="1" />
        ))}
        {/* envelope with ribbon + seal */}
        <rect x={px + 16} y={py + 180} width={pw - 32} height="86" rx="3" stroke={line} strokeWidth="1.6" />
        <path d={`M${px + 16} ${py + 180}l${(pw - 32) / 2} 50 ${(pw - 32) / 2}-50`} stroke={line} strokeWidth="1.2" />
        <path d={`M${px + 16} ${py + 266}l40-30M${px + pw - 16} ${py + 266}l-40-30`} stroke={line} strokeWidth="1" strokeDasharray="3 3" />
        <circle cx={px + pw / 2} cy={py + 230} r="12" stroke={gold} strokeWidth="1.6" fill="#fbf6ec" />
        <text x={px + pw / 2 - 5.6} y={py + 233} textAnchor="middle" fontSize="8.5" fill={gold} fontFamily="serif" fontStyle="italic">N</text>
        <path d={`M${px + pw / 2} ${py + 224.5}v9.5M${px + pw / 2 - 2} ${py + 227.5}h4`} stroke={gold} strokeWidth="1" />
        <text x={px + pw / 2 + 5.8} y={py + 233} textAnchor="middle" fontSize="8.5" fill={gold} fontFamily="serif" fontStyle="italic">K</text>
        {/* open button */}
        <rect x={px + 28} y={py + 280} width={pw - 56} height="20" rx="10" stroke={gold} strokeWidth="1.4" />
        <path d={`M${px + 58} ${py + 290}h44`} stroke={gold} strokeWidth="2" />
        {/* bottom menu */}
        {Array.from({ length: 5 }, (_, i) => (
          <rect key={i} x={px + 14 + i * 27} y={py + 315} width="16" height="13" rx="3" stroke={line} strokeWidth="1.1" />
        ))}
        {/* designer's notes: dashed leaders to the margins */}
        <path d={`M${px + pw / 2 + 14} ${py + 228}C${px + pw + 20} ${py + 220} ${px + pw + 30} ${py + 200} 278 186`} stroke={gold} strokeWidth="1" strokeDasharray="2 3" />
        <circle cx="280" cy="183" r="3" fill={gold} />
        <path d={`M${px + 30} ${py + 84}C40 ${py + 90} 26 ${py + 110} 22 ${py + 126}`} stroke={gold} strokeWidth="1" strokeDasharray="2 3" />
        <circle cx="21" cy={py + 130} r="3" fill={gold} />
        <path d={`M${px + 16} ${py + 210}C40 ${py + 214} 30 ${py + 240} 24 ${py + 262}`} stroke={gold} strokeWidth="1" strokeDasharray="2 3" />
        <circle cx="23" cy={py + 266} r="3" fill={gold} />
        {/* pencil */}
        <g transform="translate(252 318) rotate(-38)">
          <rect x="-4" y="-34" width="8" height="40" rx="1.5" fill="#e9c98f" stroke={gold} strokeWidth=".8" />
          <path d="M-4 6l4 9 4-9z" fill="#f3e3c6" stroke={gold} strokeWidth=".8" />
          <path d="M-1.2 12.3l1.2 2.7 1.2-2.7z" fill="#5a4636" />
        </g>
      </svg>
    </div>
  );
}

/** ③ The finished Nyi & Kelister invitation on a phone. */
function FinishedPhone() {
  return (
    <div className={`${tile} grid place-items-center bg-[linear-gradient(160deg,#8fa583,#5f7559)]`}>
      <div className="h-[92%] overflow-hidden rounded-[1.4rem] border-[5px] border-[#1f2420] bg-[#1f2420] shadow-[0_18px_30px_-14px_rgb(0_0_0/0.55)]" style={{ aspectRatio: "9 / 19.5" }}>
        <Image src="/images/demo/phone-opening.jpg" alt="" width={390} height={844} sizes="200px" className="h-full w-full rounded-[1rem] object-cover object-top" />
      </div>
    </div>
  );
}
