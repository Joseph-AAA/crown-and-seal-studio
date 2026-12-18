import { Contact, Footer } from "@/components/Contact";
import { Features, Reasons } from "@/components/Features";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Faq, HowItWorks } from "@/components/HowItWorks";
import { LiveDemo } from "@/components/LiveDemo";
import { Packages } from "@/components/Packages";
import { Themes } from "@/components/Themes";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Reasons />
        <Features />
        <LiveDemo />
        <Themes />
        <Packages />
        <HowItWorks />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
