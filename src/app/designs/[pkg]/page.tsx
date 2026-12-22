import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DesignsPage, findPackage, packagesWithDesigns } from "@/components/DesignsPage";
import { content, designsPath, fill } from "@/data/content";
import { ogImage } from "@/data/studio";

type Props = { params: Promise<{ pkg: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return packagesWithDesigns.map((p) => ({ pkg: p.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = findPackage((await params).pkg);
  if (!p) return {};
  const values = { package: p.name, price: p.price };
  const title = fill(content.en.designs.meta.title, values);
  const description = fill(content.en.designs.meta.description, values);
  const url = designsPath("en", p.id);
  return {
    title,
    description,
    alternates: { canonical: url, languages: { en: designsPath("en", p.id), my: designsPath("my", p.id) } },
    openGraph: { title, description, url, locale: "en_MY", images: [ogImage("en", title)] },
    twitter: { card: "summary_large_image", title, description, images: [ogImage("en", title).url] },
  };
}

export default async function Designs({ params }: Props) {
  const p = findPackage((await params).pkg);
  if (!p) notFound();
  return <DesignsPage locale="en" pkg={p.id} />;
}
