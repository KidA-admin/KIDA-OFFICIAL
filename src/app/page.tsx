import { BackToTop } from "@/components/BackToTop";
import { BrandOperation } from "@/components/BrandOperation";
import { Closing } from "@/components/Closing";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Lynq } from "@/components/Lynq";
import { Method } from "@/components/Method";
import { Noctview } from "@/components/Noctview";
import { Possibility } from "@/components/Possibility";
import { ScrollProgress } from "@/components/ScrollProgress";
import { ServiceIntro } from "@/components/ServiceIntro";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Header />
      <main id="top">
        <Hero />
        <Method />
        <ServiceIntro />
        <Possibility />
        <Noctview />
        <Lynq />
        <BrandOperation />
        <Closing />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
