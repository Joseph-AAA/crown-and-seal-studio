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
  const title = fill(content.my.designs.meta.title, values);
  const description = fill(content.my.designs.meta.description, values);
  const url = designsPath("my", p.id);
  return {
    title,
    description,
    alternates: { canonical: url, languages: { en: designsPath("en", p.id), my: designsPath("my", p.id) } },
    openGraph: { title, description, url, locale: "my_MM", images: [ogImage("my", title)] },
    twitter: { card: "summary_large_image", title, description, images: [ogImage("my", title).url] },
  };
}

export default async function DesignsBurmese({ params }: Props) {
  const p = findPackage((await params).pkg);
  if (!p) notFound();
  return <DesignsPage locale="my" pkg={p.id} />;
}
