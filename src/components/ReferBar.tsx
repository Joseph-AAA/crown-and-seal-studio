import Link from "next/link";
import { fill, referPath, type Content, type Locale } from "@/data/content";
import { referralMax } from "@/data/studio";

/** Thin bar above the header on the studio page: the most visible link to Refer & earn. */
export function ReferBar({ c, locale }: { c: Content; locale: Locale }) {
  const values = { maxReward: referralMax.reward };
  return (
    <Link
      href={referPath[locale]}
      className="group block bg-maroon px-4 py-2 text-center text-[13px] text-white/90 transition hover:bg-maroon-soft hover:text-white"
    >
      <span className="text-gold-pale" aria-hidden="true">✦ </span>
      <span className="hidden sm:inline">{fill(c.refer.topBar, values)}</span>
      <span className="sm:hidden">{fill(c.refer.topBarShort, values)}</span>
      <span className="ml-1.5 inline-block text-gold-pale transition group-hover:translate-x-0.5" aria-hidden="true">→</span>
    </Link>
  );
}
