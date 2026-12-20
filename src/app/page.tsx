import type { Metadata } from "next";
import { StudioPage } from "@/components/StudioPage";
import { content } from "@/data/content";
import { ogImage } from "@/data/studio";

const { title, description } = content.en.meta;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/", languages: { en: "/", my: "/my" } },
  openGraph: { title, description, url: "/", locale: "en_MY", images: [ogImage("en", title)] },
  twitter: { card: "summary_large_image", title, description, images: [ogImage("en", title).url] },
};

export default function Home() {
  return <StudioPage locale="en" />;
}
