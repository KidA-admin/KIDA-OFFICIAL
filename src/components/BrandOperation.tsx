"use client";

import { useState } from "react";
import { brandOperation } from "@/lib/i18n";
import { ServiceSection } from "./ServiceCommon";
import { Reveal } from "./Reveal";
import { T, TH } from "./T";
import { useLanguage } from "./LanguageProvider";

const brandBg: Record<string, string> = {
  tsar: "linear-gradient(135deg,#7f1d1d,#111827 70%)",
  ingersoll: "linear-gradient(135deg,#292524,#78716c)",
};

export function BrandOperation() {
  const [active, setActive] = useState<string>(brandOperation.brands[0].id);
  const { t } = useLanguage();

  return (
    <ServiceSection id="brand-operation" extraClassName="pb-[170px] max-md:pb-[120px]">
      <Reveal as="header">
        <div className="section-kicker">
          <b>
            <T copy={{ kr: "서비스", en: "Service" }} />
          </b>
          <span>
            <T copy={brandOperation.kicker} />
          </span>
        </div>
      </Reveal>

      <Reveal
        className="brand-stage grid mt-[54px] min-h-[810px] border border-[#bbb] rounded-[20px] overflow-hidden max-md:grid-cols-1 max-md:min-h-0"
      >
        <div className="brand-visual relative min-h-[810px] overflow-hidden bg-[#111] text-white max-md:min-h-[670px]">
          {brandOperation.brands.map((brand) => (
            <article
              key={brand.id}
              className={`brand-panel absolute inset-0 ${
                active === brand.id
                  ? "opacity-100 visible scale-100"
                  : "opacity-0 invisible scale-[1.03]"
              }`}
              style={{
                background: brandBg[brand.id],
                transition: "0.75s var(--ease)",
              }}
            >
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg,rgba(0,0,0,0.04),rgba(0,0,0,0.18) 42%,rgba(0,0,0,0.92))",
                }}
              />
              <div className="absolute z-[2] left-[34px] right-[34px] bottom-10">
                <span className="accent font-extrabold">{brand.name}</span>
                <TH
                  copy={brand.panelTitle}
                  as="h3"
                  className="my-2 text-[42px] leading-tight max-md:text-[34px]"
                />
                <p className="m-0 text-[#eee]">{t(brand.panelBody)}</p>
                <div className="flex flex-wrap gap-3 mt-[22px] pt-5 border-t border-white/35 items-center">
                  {brand.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="px-[15px] py-[7px] border border-white rounded-full"
                    >
                      {t(tag)}
                    </span>
                  ))}
                  <a
                    href={brand.siteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-auto inline-flex items-center gap-2 px-[15px] py-[7px] bg-white text-[var(--brand)] font-extrabold rounded-full transition hover:-translate-y-0.5"
                  >
                    사이트 방문 <span>↗</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="brand-side p-[48px_52px] flex flex-col justify-center max-md:p-[40px_24px]">
          <h2 className="m-0 text-[54px] leading-tight max-md:text-[44px]">
            <T copy={brandOperation.title} />
          </h2>
          <p className="text-[#777] mt-[5px] mb-[25px]">
            <T copy={brandOperation.desc} />
          </p>
          <div className="grid gap-3">
            {brandOperation.brands.map((brand) => {
              const isActive = brand.id === active;
              return (
                <button
                  key={brand.id}
                  type="button"
                  onClick={() => setActive(brand.id)}
                  className={`brand-button relative text-left ${
                    isActive ? "is-active" : ""
                  }`}
                >
                  <strong className="block text-[28px]">{brand.name}</strong>
                  <em className="block mt-1.5 text-[var(--brand)] not-italic font-extrabold">
                    {t(brand.subtitle)}
                  </em>
                  <p className="mt-2 text-[#555]">{t(brand.shortBody)}</p>
                  <span className="arrow">{isActive ? "→" : "↗"}</span>
                </button>
              );
            })}
          </div>
          <div className="grid gap-[18px] mt-7" style={{ gridTemplateColumns: "auto 1fr" }}>
            <strong className="text-base">
              <T copy={brandOperation.principle} />
            </strong>
            <span className="text-[#777]">
              <T copy={brandOperation.principleBody} />
            </span>
          </div>
        </div>
      </Reveal>

      <style jsx>{`
        :global(.brand-stage) {
          grid-template-columns: 1fr 1.08fr;
        }
        @media (max-width: 768px) {
          :global(.brand-stage) {
            grid-template-columns: 1fr !important;
          }
        }
        :global(.brand-button) {
          position: relative;
          padding: 42px 50px;
          border: 1px solid #ccc;
          border-radius: 20px;
          background: #fff;
          transition: 0.45s var(--ease);
        }
        :global(.brand-button)::before {
          content: "";
          position: absolute;
          left: 0;
          top: 22%;
          bottom: 22%;
          width: 4px;
          background: var(--brand);
          transform: scaleY(0);
          transition: 0.35s;
        }
        :global(.brand-button.is-active) {
          border-color: rgba(11, 87, 240, 0.62);
          background: linear-gradient(105deg, #eaf1ff, #fff);
        }
        :global(.brand-button.is-active)::before {
          transform: scaleY(1);
        }
        :global(.brand-button .arrow) {
          position: absolute;
          right: 28px;
          top: 50%;
          display: grid;
          place-items: center;
          width: 38px;
          height: 38px;
          border: 1px solid #ddd;
          border-radius: 50%;
          transform: translateY(-50%);
        }
        :global(.brand-button.is-active .arrow) {
          background: #111;
          color: #fff;
        }
        @media (max-width: 640px) {
          :global(.brand-button) {
            padding: 32px 56px 32px 28px;
          }
        }
      `}</style>
    </ServiceSection>
  );
}
