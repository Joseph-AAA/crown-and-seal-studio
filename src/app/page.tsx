import type { Metadata } from "next";
import { StudioPage } from "@/components/StudioPage";
import { content } from "@/data/content";

const { title, description } = content.en.meta;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/", languages: { en: "/", my: "/my" } },
  openGraph: { title, description, url: "/", locale: "en_MY" },
};

export default function Home() {
  return <StudioPage locale="en" />;
}
