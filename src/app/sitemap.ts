import type { MetadataRoute } from "next";
import { packagesWithDesigns } from "@/components/DesignsPage";
import { designsPath, referPath } from "@/data/content";
import { studio } from "@/data/studio";

/** Every page, in English and Burmese, for Google. New packages with designs are added by themselves. */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    { en: "/", my: "/my" },
    ...packagesWithDesigns.map((p) => ({ en: designsPath("en", p.id), my: designsPath("my", p.id) })),
    referPath,
  ];
  return pages.flatMap((page) => {
    const languages = { en: studio.url + page.en, my: studio.url + page.my };
    return [languages.en, languages.my].map((url) => ({ url, alternates: { languages } }));
  });
}
