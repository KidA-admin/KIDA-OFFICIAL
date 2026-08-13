import { BackToTop } from "@/components/BackToTop";
import { BrandOperation } from "@/components/BrandOperation";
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
import { Timehaus } from "@/components/Timehaus";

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
        <Timehaus />
        <BrandOperation />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
