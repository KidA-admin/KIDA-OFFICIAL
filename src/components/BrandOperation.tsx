"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { brandOperation } from "@/lib/i18n";
import { ServiceSection } from "./ServiceCommon";
import { Reveal } from "./Reveal";
import { T, TH } from "./T";
import { useLanguage } from "./LanguageProvider";

export function BrandOperation() {
  const { t } = useLanguage();
  const [activeBrandId, setActiveBrandId] = useState(
    brandOperation.featured[0].id,
  );
  const featured =
    brandOperation.featured.find((brand) => brand.id === activeBrandId) ??
    brandOperation.featured[0];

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
        <h2 className="my-[6px_34px] color-strong font-h1-b-72 max-md:font-h3-b-48">
          <T copy={brandOperation.title} />
        </h2>
        <TH
          copy={brandOperation.desc}
          as="p"
          className="mb-[38px] text-[#555] font-h5-sb-24 max-md:font-h6-b-16"
        />
      </Reveal>

      <Reveal className="operation-areas">
        {brandOperation.areas.map((area) => (
          <article key={area.title.en} className="operation-area">
            <div className="operation-area-head">
              <span className="operation-area-mark" aria-hidden="true" />
              <h3>{t(area.title)}</h3>
            </div>
            <p>{t(area.body)}</p>
          </article>
        ))}
      </Reveal>

      {/* Brand selector */}
      <Reveal className="partners-row">
        {brandOperation.partners.map((partner) => {
          const isActive = partner.id === activeBrandId;
          return (
            <button
              key={partner.id}
              type="button"
              className={`partner-cell ${isActive ? "is-active" : ""}`}
              onClick={() => setActiveBrandId(partner.id)}
              aria-pressed={isActive}
              aria-controls="featured-brand-card"
              aria-label={`${partner.name} 브랜드 보기`}
            >
              <Image
                src={partner.logo}
                alt={partner.name}
                width={partner.w}
                height={partner.h}
                className="partner-logo"
                unoptimized
              />
            </button>
          );
        })}
      </Reveal>

      {/* Featured brand showcase */}
      <Reveal className="featured-card">
        <div
          key={featured.id}
          id="featured-brand-card"
          className="featured-switch"
        >
          <div
            className="featured-media"
            style={{
              backgroundImage: `url(${featured.image})`,
            }}
          >
            <div className="featured-brandmark">
              <Image
                src={featured.logo}
                alt={featured.name}
                width={146}
                height={68}
                className="brand-logo-img"
                unoptimized
              />
            </div>
          </div>

          <div className="featured-body">
            <span className="featured-brand">{featured.name}</span>
            <TH
              copy={featured.title}
              as="h3"
              className="featured-title font-h3-b-48 max-md:font-h4-b-32"
            />
            <p className="featured-desc">{t(featured.body)}</p>
            <div className="featured-bottom">
              <div className="featured-tags">
                {featured.tags.map((tag, i) => (
                  <span key={i} className="tag-pill">
                    {t(tag)}
                  </span>
                ))}
              </div>
              <a
                href={featured.siteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="featured-link"
              >
                <span>{t(featured.linkLabel)}</span>
                <ArrowUpRight strokeWidth={1.5} />
              </a>
            </div>
          </div>
        </div>
      </Reveal>

      <style jsx>{`
        :global(.operation-areas) {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
          gap: 1px;
          margin-top: 68px;
          padding: 1px;
          overflow: hidden;
          border-radius: 24px;
          background: #dfe4ed;
        }
        .operation-area {
          position: relative;
          min-height: 240px;
          padding: 32px 28px 34px;
          background: #f9fbff;
          transition:
            background 0.35s var(--ease),
            color 0.35s var(--ease);
        }
        .operation-area:hover {
          background: #fff;
        }
        .operation-area-head {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 20px;
        }
        .operation-area-mark {
          flex: 0 0 auto;
          width: 34px;
          height: 3px;
          border-radius: 99px;
          background: linear-gradient(90deg, #0050f0, #6d9eff);
          transition: width 0.35s var(--ease);
        }
        .operation-area:hover .operation-area-mark {
          width: 52px;
        }
        .operation-area h3 {
          margin: 0;
          color: var(--color-text-point);
          font-size: 18px;
          line-height: 1.35;
          font-weight: var(--fw-h6);
        }
        .operation-area p {
          margin: 22px 0 0;
          color: #626772;
          font-size: 16px;
          line-height: 1.75;
        }
        :global(.partners-row) {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: clamp(60px, 10vw, 130px);
          padding: 40px 20px;
          margin-top: 20px;
        }
        .partner-cell {
          position: relative;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-height: 78px;
          padding: 12px 18px;
          border: 0;
          border-radius: 2rem;
          background: transparent;
          cursor: pointer;
          appearance: none;
          transition:
            background 0.3s var(--ease),
            box-shadow 0.3s var(--ease),
            transform 0.3s var(--ease);
        }
        .partner-cell.is-active {
          background: var(--color-surface-bg, #fff);
          box-shadow: 0 10px 20px 0 rgba(0, 80, 240, 0.25);
          padding: 60px;
        }
        .partner-cell :global(.partner-logo) {
          height: auto;
          max-height: 68px;
          width: auto;
          max-width: 100%;
          object-fit: contain;
          opacity: 0.38;
          transition:
            transform 0.35s var(--ease),
            opacity 0.3s var(--ease);
          transform-origin: center;
        }
        .partner-cell:hover :global(.partner-logo),
        .partner-cell.is-active :global(.partner-logo) {
          opacity: 1;
          transform: scale(1.04);
        }
        .partner-cell:focus-visible {
          outline: 2px solid var(--color-text-point);
          outline-offset: 5px;
          border-radius: 10px;
        }

        :global(.featured-card) {
          position: relative;
          margin-top: 60px;
          border-radius: 24px;
          overflow: hidden;
          background: #1a1a1a;
          color: #fff;
        }
        .featured-switch {
          animation: featured-switch-in 0.55s var(--ease) both;
        }
        @keyframes featured-switch-in {
          from {
            opacity: 0;
            transform: translateY(12px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .featured-media {
          position: relative;
          aspect-ratio: 962 / 700;
          background-size: cover;
          background-position: center;
          background-color: #2a1214;
        }
        .featured-brandmark {
          position: absolute;
          top: 44px;
          right: 44px;
          z-index: 2;
          display: flex;
          align-items: center;
          justify-content: center;
          min-width: 180px;
          min-height: 68px;
          padding: 10px 16px;
          border: 1px solid rgba(255, 255, 255, 0.65);
          border-radius: 14px;
          background: rgba(255, 255, 255, 0.88);
          box-shadow: 0 12px 30px rgba(0, 0, 0, 0.12);
          backdrop-filter: blur(10px);
        }
        .featured-brandmark :global(.brand-logo-img) {
          height: 44px;
          width: auto;
        }
        .featured-body {
          padding: 42px 52px 52px;
          background: linear-gradient(180deg, rgba(0, 0, 0, 0) 0, #0a0a0a 45%);
          margin-top: -140px;
          position: relative;
          z-index: 1;
        }
        .featured-brand {
          display: inline-block;
          font-size: 14px;
          font-weight: 700;
          color: var(--color-text-point);
          letter-spacing: 0.06em;
        }
        .featured-title {
          margin: 10px 0 20px;
          color: #fff;
        }
        .featured-desc {
          margin: 0 0 32px;
          color: #cfcfcf;
          font-size: var(--fs-b1);
          line-height: 1.5;
          max-width: 720px;
        }
        .featured-bottom {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          padding-top: 24px;
          border-top: 1px solid rgba(255, 255, 255, 0.2);
          flex-wrap: wrap;
        }
        .featured-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }
        .tag-pill {
          display: inline-flex;
          align-items: center;
          padding: 7px 15px;
          border: 1px solid rgba(255, 255, 255, 0.6);
          border-radius: 999px;
          font-size: 13px;
          color: #eee;
        }
        .featured-link {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: #eee;
          font-size: 14px;
          transition: 0.25s var(--ease);
        }
        .featured-link:hover {
          color: #fff;
          transform: translateX(2px);
        }
        .featured-link :global(svg) {
          width: 18px;
          height: 18px;
        }

        @media (max-width: 900px) {
          :global(.operation-areas) {
            grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
            margin-top: 50px;
          }
          .operation-area {
            min-height: 220px;
            padding: 28px 24px 32px;
          }
          :global(.partners-row) {
            display: grid;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 16px;
            padding: 24px 12px;
          }
          .partner-cell {
            width: 100%;
            min-width: 0;
            padding: 12px 8px;
          }
          .partner-cell.is-active {
            padding: 16px 10px;
          }
          .partner-cell :global(.partner-logo) {
            max-height: 40px;
          }
          .featured-media {
            aspect-ratio: 4 / 5;
          }
          .featured-brandmark {
            top: 28px;
            right: 28px;
            min-width: 140px;
            min-height: 54px;
            padding: 8px 12px;
          }
          .featured-brandmark :global(.brand-logo-img) {
            height: 34px;
          }
          :global(.featured-card) {
            background: linear-gradient(180deg, #1a1a1a 0%, #0a1a3e 60%, #0b2a7a 100%);
          }
          .featured-body {
            padding: 32px 26px 40px;
            margin-top: -80px;
            background: linear-gradient(
              180deg,
              rgba(0, 0, 0, 0) 0,
              #0a1a3e 45%,
              #0b2a7a 100%
            );
          }
          .featured-bottom {
            flex-direction: column;
            align-items: flex-start;
            border-top-color: rgba(255, 255, 255, 0.28);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .featured-switch {
            animation: none;
          }
        }
      `}</style>
    </ServiceSection>
  );
}
