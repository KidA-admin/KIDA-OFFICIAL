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
      className="relative overflow-hidden min-h-[clamp(760px,100svh,1080px)] bg-gradient-to-b from-white via-white to-[var(--action-on-primary)] max-md:min-h-0"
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
        className="relative min-h-[clamp(760px,100svh,1080px)] pt-[calc(var(--header-h)+92px)] px-8 pb-10 max-md:min-h-0 max-md:pt-[calc(var(--header-h)+28px)] max-md:px-5 max-md:pb-0"
        style={{
          width: "min(1760px, 100%)",
          margin: "0 auto",
        }}
      >
        <h1
          id="heroTitle"
          className="relative z-[2] m-0 whitespace-nowrap color-strong font-h1-b-72 max-md:whitespace-normal max-md:font-h3-b-48"
        >
          From Potential{" "}
          <span className="color-point ml-3 max-md:ml-0 max-md:block">
            To Presence
          </span>
        </h1>

        <div className="hero-info relative z-[2] mt-14 max-w-[60%] max-md:mt-6 max-md:max-w-full">
          <div className="max-w-[520px]">
            <TH
              copy={hero.message}
              as="h2"
              className="m-0 font-h4-b-32 max-md:font-h5-sb-24"
            />
            <p className="mt-3 color-muted font-h7-m-16 max-md:font-b3-r-14">
              <T copy={hero.desc} />
            </p>
            <ul className="flex gap-[18px] flex-nowrap mt-3 pt-3 border-t color-border-default list-none color-secondary font-h7-m-16 max-md:flex-wrap max-md:gap-x-4 max-md:gap-y-2 max-md:font-b3-r-14">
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
          className="hero-service-carousel absolute inset-y-0 flex items-center max-md:hidden"
          style={{
            width: "clamp(420px, 48vw, 810px)",
          }}
        >
          <ServiceCarousel />
        </div>

        {/* Mobile carousel: same 3D perspective + auto-cycle as desktop, sized for phone */}
        <div className="hidden max-md:block mt-10 w-full h-[clamp(400px,70vw,540px)]">
          <ServiceCarousel />
        </div>
      </div>
    </section>
  );
}
