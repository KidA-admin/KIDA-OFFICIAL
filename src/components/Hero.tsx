"use client";

import { useLanguage } from "./LanguageProvider";
import { hero } from "@/lib/i18n";
import { T, TH } from "./T";
import { ServiceCarousel } from "./ServiceCarousel";

export function Hero() {
  const { t } = useLanguage();

  return (
    <section
      aria-labelledby="heroTitle"
      className="pt-[calc(var(--header-h)+70px)] min-h-[830px] overflow-hidden bg-gradient-to-b from-white via-white to-[var(--action-on-primary)] max-md:pt-[calc(var(--header-h)+56px)] max-md:min-h-0 max-md:pb-[72px]"
    >
      <div
        className="hero-grid grid gap-[52px] items-start"
        style={{
          width: "min(1320px,calc(100% - 64px))",
          margin: "0 auto",
        }}
      >
        <h1
          id="heroTitle"
          className="m-0 whitespace-nowrap color-strong font-h1-b-72 max-md:whitespace-normal "
        >
          From Potential <span className="color-point ml-30">To Presence</span>
        </h1>
        <div>
          <TH
            copy={hero.message}
            as="h2"
            className="m-0 font-h4-b-32"
          />
          <p className="mt-3 color-muted font-h7-m-16">
            <T copy={hero.desc} />
          </p>
          <ul className="flex gap-[18px] flex-nowrap mt-2 pt-3 border-t color-border-default list-none color-secondary font-h7-m-16 max-md:flex-wrap max-md:gap-x-[18px] max-md:gap-y-[10px]">
            {hero.services.map((service, i) => (
              <li key={i} className="whitespace-nowrap flex items-center">
                <span className="inline-block w-[5px] h-[5px] mr-2 rounded-full color-bg-point" />
                {t(service)}
              </li>
            ))}
          </ul>
          <a
            className="press inline-flex items-center gap-2 mt-[22px] color-point font-h6-b-16 group"
            href="#services"
          >
            <T copy={hero.explore} />
            <span className="transition-transform duration-300 group-hover:translate-x-[5px]">
              →
            </span>
          </a>
        </div>
      </div>

      <ServiceCarousel />

      <style jsx global>{`
        .hero-grid {
          grid-template-columns: minmax(0, 1.2fr) minmax(0, 0.8fr);
        }
        @media (max-width: 900px) {
          .hero-grid {
            grid-template-columns: 1fr;
            gap: 36px;
          }
        }
      `}</style>
    </section>
  );
}
