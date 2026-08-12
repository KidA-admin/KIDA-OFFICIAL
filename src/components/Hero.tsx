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
      className="pt-[calc(var(--header-h)+70px)] min-h-[830px] overflow-hidden bg-gradient-to-b from-white via-white to-[#f7f9ff] max-md:pt-[calc(var(--header-h)+56px)] max-md:min-h-0 max-md:pb-[72px]"
    >
      <div
        className="grid gap-[52px] items-start"
        style={{
          width: "min(1320px,calc(100% - 64px))",
          margin: "0 auto",
          gridTemplateColumns: "minmax(0,1.2fr) minmax(440px,0.8fr)",
        }}
      >
        <h1
          id="heroTitle"
          className="m-0 font-black leading-[1.08] whitespace-nowrap text-[var(--ink)]"
          style={{ fontSize: "clamp(56px,5vw,72px)" }}
        >
          What We Do
        </h1>
        <div>
          <TH
            copy={hero.message}
            as="h2"
            className="m-0 font-[850] leading-[1.4]"
          />
          <p className="mt-3 text-[#999] text-base">
            <T copy={hero.desc} />
          </p>
          <ul className="flex gap-[18px] flex-nowrap mt-2 pt-3 border-t border-[var(--line)] list-none text-[#777] text-[15px] max-md:flex-wrap max-md:gap-x-[18px] max-md:gap-y-[10px]">
            {hero.services.map((service, i) => (
              <li key={i} className="whitespace-nowrap flex items-center">
                <span className="inline-block w-[5px] h-[5px] mr-2 rounded-full bg-[var(--brand)]" />
                {t(service)}
              </li>
            ))}
          </ul>
          <a
            className="press inline-flex items-center gap-2 mt-[22px] text-[var(--brand)] font-extrabold group"
            href="#services"
          >
            <b>
              <T copy={hero.explore} />
            </b>
            <span className="transition-transform duration-300 group-hover:translate-x-[5px]">
              →
            </span>
          </a>
        </div>
      </div>

      <ServiceCarousel />

      <style jsx global>{`
        @media (max-width: 768px) {
          section[aria-labelledby="heroTitle"] > div:first-of-type {
            grid-template-columns: 1fr !important;
            gap: 36px !important;
          }
          section[aria-labelledby="heroTitle"] h1 {
            white-space: normal !important;
            font-size: 50px !important;
          }
        }
      `}</style>
    </section>
  );
}
