"use client";

import { timehaus } from "@/lib/i18n";
import { ServiceHead, ServiceSection, ValueCards } from "./ServiceCommon";
import { Reveal } from "./Reveal";
import { TH } from "./T";
import { useLanguage } from "./LanguageProvider";

export function Timehaus() {
  const { t } = useLanguage();
  return (
    <ServiceSection id="timehaus">
      <ServiceHead
        kicker={{ kr: "서비스", en: "Service" }}
        category={timehaus.category}
        title={timehaus.title}
        desc={timehaus.desc}
        accent={timehaus.accent}
        siteUrl={timehaus.siteUrl}
        siteLogo={timehaus.siteLogo}
       />

      <div className="grid grid-cols-12 gap-7 mt-[60px] max-md:grid-cols-1">
        {timehaus.editorial.map((card, i) => (
          <Reveal
            key={i}
            className={`editorial-card ${card.wide ? "wide" : ""}`}
            delay={i * 80}
          >
            <a
              href={timehaus.siteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block h-full w-full"
              style={{
                backgroundImage: `url(${card.image})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundColor: "#111",
              }}
            >
              <div className="editorial-copy">
                <TH copy={card.title} as="h3" className="m-0 font-h4-b-32" />
                <p className="mt-2.5 text-[#eee] font-b3-r-14">{t(card.body)}</p>
              </div>
            </a>
          </Reveal>
        ))}
      </div>
      <style jsx>{`
        :global(.editorial-card) {
          position: relative;
          grid-column: span 5;
          min-height: 332px;
          overflow: hidden;
          border-radius: 20px;
          color: #fff;
          isolation: isolate;
        }
        :global(.editorial-card.wide) {
          grid-column: span 7;
        }
        :global(.editorial-card > a::after) {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, transparent 20%, rgba(0, 0, 0, 0.82));
        }
        :global(.editorial-card > a) {
          position: relative;
          min-height: 332px;
        }
        :global(.editorial-copy) {
          position: absolute;
          left: 34px;
          right: 34px;
          bottom: 28px;
          z-index: 1;
        }
        @media (max-width: 768px) {
          :global(.editorial-card),
          :global(.editorial-card.wide) {
            grid-column: 1 / -1 !important;
            min-height: 390px;
          }
        }
      `}</style>
    </ServiceSection>
  );
}
