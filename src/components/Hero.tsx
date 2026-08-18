"use client";

import dynamic from "next/dynamic";
import { useLanguage } from "./LanguageProvider";
import { hero } from "@/lib/i18n";
import { T, TH } from "./T";
import { ServiceCarousel } from "./ServiceCarousel";

const HeroLogo3D = dynamic(() => import("./HeroLogo3D"), { ssr: false });

export function Hero() {
  const { t } = useLanguage();

  return (
    <section
      aria-labelledby="heroTitle"
      className="relative overflow-hidden min-h-[100vh] bg-gradient-to-b from-white via-white to-[var(--action-on-primary)] max-md:min-h-0 max-md:pb-[72px]"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 10% 100%, rgba(0, 80, 240, 0.18) 0%, rgba(0, 80, 240, 0) 100%)",
        }}
      />
      <div
        className="relative"
        style={{
          width: "min(1600px, calc(100%))",
          margin: "0 auto",
          padding: "calc(var(--header-h) + 92px) 32px 40px",
          minHeight: "100vh",
        }}
      >
        <h1
          id="heroTitle"
          className="relative z-[2] m-0 whitespace-nowrap color-strong font-h1-b-72 max-md:whitespace-normal"
        >
          From Potential <span className="color-point ml-3">To Presence</span>
        </h1>

        <div
          className="hero-info relative z-[2] mt-14 max-md:mt-6"
          style={{ maxWidth: "60%" }}
        >
          <div style={{ maxWidth: "520px" }}>
            <TH copy={hero.message} as="h2" className="m-0 font-h4-b-32" />
            <p className="mt-3 color-muted font-h7-m-16">
              <T copy={hero.desc} />
            </p>
            <ul className="flex gap-[18px] flex-nowrap mt-3 pt-3 border-t color-border-default list-none color-secondary font-h7-m-16 max-md:flex-wrap max-md:gap-x-[18px] max-md:gap-y-[10px]">
              {hero.services.map((service, i) => (
                <li key={i} className="whitespace-nowrap flex items-center">
                  <span className="inline-block w-[5px] h-[5px] mr-2 rounded-full color-bg-point" />
                  {t(service)}
                </li>
              ))}
            </ul>
            <a
              className="press inline-flex items-center gap-2 mt-[18px] color-point font-h6-b-16 group"
              href="#services"
            >
              <T copy={hero.explore} />
              <span className="transition-transform duration-300 group-hover:translate-x-[5px]">
                →
              </span>
            </a>
          </div>
          <div
            aria-hidden
            className="mt-0 max-md:hidden"
            style={{
              width: "100%",
              maxWidth: "clamp(320px, 30vw, 440px)",
              aspectRatio: "1 / 1",
            }}
          >
            <HeroLogo3D />
          </div>
        </div>

        <div
          className="absolute inset-y-0 flex items-center max-md:hidden"
          style={{
            right: "32px",
            width: "clamp(500px, 63vh, 760px)",
          }}
        >
          <ServiceCarousel />
        </div>
      </div>
    </section>
  );
}
