import { content, type Locale } from "@/data/content";
import { Contact, Footer } from "./Contact";
import { Features, Reasons } from "./Features";
import { Header } from "./Header";
import { Hero } from "./Hero";
import { Faq, HowItWorks } from "./HowItWorks";
import { LiveDemo } from "./LiveDemo";
import { Packages } from "./Packages";
import { Themes } from "./Themes";

/** The whole studio page in one language (English at /, Burmese at /my). */
export function StudioPage({ locale }: { locale: Locale }) {
  const c = content[locale];
  return (
    // lang on the wrapper so screen readers and the Burmese font rules know the page language.
    <div lang={locale}>
      <Header c={c} locale={locale} />
      <main>
        <Hero c={c} />
        <Reasons c={c} />
        <Features c={c} />
        <LiveDemo t={c.demo} />
        <Themes c={c} />
        <Packages c={c} />
        <HowItWorks c={c} />
        <Faq c={c} />
        <Contact c={c} />
      </main>
      <Footer c={c} />
    </div>
  );
}
