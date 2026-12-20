import type { Metadata } from "next";
import { ReferPage } from "@/components/ReferPage";
import { content, fill } from "@/data/content";
import { ogImage, referralMax } from "@/data/studio";

const max = { maxDiscount: referralMax.discount, maxReward: referralMax.reward };
const title = content.my.refer.meta.title;
const description = fill(content.my.refer.meta.description, max);

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/my/refer", languages: { en: "/refer", my: "/my/refer" } },
  openGraph: { title, description, url: "/my/refer", locale: "my_MM", images: [ogImage("my", title)] },
  twitter: { card: "summary_large_image", title, description, images: [ogImage("my", title).url] },
};

/** Burmese referral page. */
export default function ReferBurmese() {
  return <ReferPage locale="my" />;
}
