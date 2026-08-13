"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { brandOperation } from "@/lib/i18n";
import { ServiceSection } from "./ServiceCommon";
import { Reveal } from "./Reveal";
import { T, TH } from "./T";
import { useLanguage } from "./LanguageProvider";

export function BrandOperation() {
  const { t } = useLanguage();
  const featured = brandOperation.featured;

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

      {/* 3 partner logos — clickable when href is set */}
      <Reveal className="partners-row">
        {brandOperation.partners.map((p) => {
          const logo = (
            <Image
              src={p.logo}
              alt={p.name}
              width={p.w}
              height={p.h}
              className="partner-logo"
              unoptimized
            />
          );
          return p.href ? (
            <a
              key={p.name}
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              className="partner-cell is-link"
              aria-label={p.name}
            >
              {logo}
            </a>
          ) : (
            <div key={p.name} className="partner-cell">
              {logo}
            </div>
          );
        })}
      </Reveal>

      {/* Featured brand showcase */}
      <Reveal className="featured-card">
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
      </Reveal>

      <style jsx>{`
        :global(.partners-row) {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: clamp(60px, 10vw, 130px);
          padding: 40px 20px;
          margin-top: 20px;
        }
        .partner-cell {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-height: 78px;
        }
        .partner-cell.is-link {
          cursor: pointer;
        }
        .partner-cell :global(.partner-logo) {
          height: auto;
          max-height: 68px;
          width: auto;
          max-width: 100%;
          object-fit: contain;
          opacity: 0.92;
          transition:
            transform 0.35s var(--ease),
            opacity 0.3s var(--ease);
          transform-origin: center;
        }
        .partner-cell:hover :global(.partner-logo) {
          opacity: 1;
          transform: scale(1.08);
        }

        :global(.featured-card) {
          position: relative;
          margin-top: 60px;
          border-radius: 24px;
          overflow: hidden;
          background: #1a1a1a;
          color: #fff;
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
          :global(.partners-row) {
            gap: clamp(24px, 6vw, 60px);
            padding: 24px 12px;
          }
          .partner-cell :global(.partner-logo) {
            max-height: 44px;
          }
          .featured-media {
            aspect-ratio: 4 / 5;
          }
          .featured-brandmark {
            top: 28px;
            right: 28px;
          }
          .featured-brandmark :global(.brand-logo-img) {
            height: 34px;
          }
          .featured-body {
            padding: 32px 26px 40px;
            margin-top: -80px;
          }
          .featured-bottom {
            flex-direction: column;
            align-items: flex-start;
          }
        }
      `}</style>
    </ServiceSection>
  );
}
