import type { Metadata } from "next";
import { StudioPage } from "@/components/StudioPage";
import { content } from "@/data/content";
import { ogImage } from "@/data/studio";

const { title, description } = content.my.meta;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/my", languages: { en: "/", my: "/my" } },
  openGraph: { title, description, url: "/my", locale: "my_MM", images: [ogImage("my", title)] },
  twitter: { card: "summary_large_image", title, description, images: [ogImage("my", title).url] },
};

/** Burmese version of the studio page. */
export default function HomeBurmese() {
  return <StudioPage locale="my" />;
}
