"use client";

import { lynq } from "@/lib/i18n";
import { ServiceHead, ServiceSection } from "./ServiceCommon";
import { Reveal } from "./Reveal";
import { useLanguage } from "./LanguageProvider";
import { T } from "./T";
import { BadgeCheck, Check, RefreshCw, UsersRound, X } from "lucide-react";

export function Lynq() {
  const { t } = useLanguage();

  return (
    <ServiceSection id="lynq">
      <ServiceHead
        kicker={{ kr: "서비스", en: "Service" }}
        category={lynq.category}
        title={lynq.title}
        desc={lynq.desc}
        accent={lynq.accent}
        siteUrl={lynq.siteUrl}
        siteLogo={lynq.siteLogo}
        logoClassName="h-6"
      />

      <div className="grid gap-[100px] items-center mt-[54px] grid-cols-[0.82fr_1.18fr] max-[900px]:grid-cols-1 max-[900px]:gap-10">

        <div className="grid gap-0">
          {lynq.steps.map((step, i) => (
            <Reveal
              key={i}
              as="article"
              className="lynq-step"
              delay={i * 100}
            >
              <h3 className="m-0 font-h5-sb-24">{t(step.title)}</h3>
              <p className="mt-[5px] text-[#777]">{t(step.body)}</p>
            </Reveal>
          ))}
        </div>
        <Reveal className="phone-scene relative min-h-[650px] grid place-items-center">
          <svg
            className="phone-orbit"
            viewBox="0 0 560 448"
            preserveAspectRatio="xMidYMid meet"
            aria-hidden="true"
          >
            <ellipse
              cx="280"
              cy="224"
              rx="279"
              ry="223"
              fill="none"
              stroke="rgba(0, 80, 240, 0.6)"
              strokeWidth="1"
            />
            <circle
              r="6"
              fill="var(--color-text-point)"
              style={{ filter: "drop-shadow(0 0 12px rgba(0, 80, 240, 0.82))" }}
            >
              <animateMotion
                dur="8s"
                repeatCount="indefinite"
                path="M 560 224 A 280 224 0 1 1 0 224 A 280 224 0 1 1 560 224"
              />
            </circle>
          </svg>
          <div className="phone-stack">
            <div className="phone-ghost one" />
            <div className="phone-ghost two" />
            <div className="phone">
              <img
                className="phone-screen-img"
                src="/alimtalk.png"
                alt="LYNQ 알림톡 미리보기"
              />
            </div>
          </div>
        </Reveal>
      </div>

      {/* 하나로 연결된 기록 */}
      <Reveal className="lynq-section">
        <span className="section-kicker">
          <T copy={lynq.connected.kicker} />
        </span>
        <h3 className="section-title">
          <T copy={lynq.connected.title} />
        </h3>
        <p className="section-desc">
          <T copy={lynq.connected.desc} />
        </p>
        <div className="connected-grid">
          {lynq.connected.items.map((item, i) => (
            <div key={i} className="connected-item">
              <span className="connected-icon" aria-hidden="true">
                {i === 0 && <BadgeCheck strokeWidth={1.6} />}
                {i === 1 && <RefreshCw strokeWidth={1.6} />}
                {i === 2 && <UsersRound strokeWidth={1.6} />}
              </span>
              <h4 className="connected-item-title">{t(item.title)}</h4>
              <p className="connected-item-body">{t(item.body)}</p>
            </div>
          ))}
        </div>
      </Reveal>

      {/* 차별점 */}
      <Reveal className="lynq-section">
        <span className="section-kicker">
          <T copy={lynq.difference.kicker} />
        </span>
        <h3 className="section-title">
          <T copy={lynq.difference.title} />
        </h3>
        <p className="section-desc">
          <T copy={lynq.difference.desc} />
        </p>
        <div className="diff-grid">
          <div className="diff-item">
            <span className="diff-label">{t(lynq.difference.before.label)}</span>
            <div className="diff-flow">
              <span className="owner-tag">{t(lynq.difference.ownerA)}</span>
              <div className="flow-line broken" aria-hidden="true">
                <X strokeWidth={2} />
              </div>
              <span className="owner-tag">{t(lynq.difference.ownerB)}</span>
            </div>
            <p className="diff-caption">{t(lynq.difference.before.caption)}</p>
          </div>
          <div className="diff-item is-lynq">
            <span className="diff-label diff-label-brand">
              {t(lynq.difference.after.label)}
            </span>
            <div className="diff-flow">
              <span className="owner-tag">{t(lynq.difference.ownerA)}</span>
              <div className="flow-line solid" aria-hidden="true">
                <Check strokeWidth={2} />
              </div>
              <span className="owner-tag">{t(lynq.difference.ownerB)}</span>
            </div>
            <p className="diff-caption">{t(lynq.difference.after.caption)}</p>
          </div>
        </div>
      </Reveal>

      <style jsx>{`
        :global(.lynq-step) {
          position: relative;
          padding: 10px 0 42px 30px;
        }
        :global(.lynq-step:last-child) {
          padding-bottom: 10px;
        }
        /* Vertical line via pseudo-element — first/last handled below */
        :global(.lynq-step::after) {
          content: "";
          position: absolute;
          left: 0;
          top: 0;
          bottom: 0;
          width: 1px;
          background: #d4d4d1;
        }
        /* First step: line starts at dot center (top 22px) instead of very top */
        :global(.lynq-step:first-child::after) {
          top: 22px;
        }
        /* Last step: line ends at dot center — no line beyond */
        :global(.lynq-step:last-child::after) {
          bottom: auto;
          height: 22px;
        }
        :global(.lynq-step::before) {
          content: "";
          position: absolute;
          left: -7px;
          top: 15px;
          width: 13px;
          height: 13px;
          border-radius: 50%;
          background: var(--color-text-point);
          transition: 0.35s var(--ease);
          z-index: 1;
        }
        :global(.lynq-step:hover::before) {
          box-shadow: 0 0 0 10px rgba(0,80,240, 0.12);
        }
        .phone-orbit {
          position: absolute;
          width: 560px;
          max-width: 96%;
          aspect-ratio: 5 / 4;
          transform: rotate(40deg);
          overflow: visible;
          pointer-events: none;
        }
        .phone-stack {
          position: relative;
          width: 330px;
          max-width: 100%;
          height: 590px;
        }
        .phone-ghost,
        .phone {
          position: absolute;
          inset: 0;
          border: 2px solid #ddd;
          border-radius: 42px;
          background: #f7f7f7;
        }
        .phone-ghost.one {
          transform: translate(54px, -30px) rotate(5deg);
          opacity: 0.52;
        }
        .phone-ghost.two {
          transform: translate(-44px, 12px) rotate(-4deg);
          opacity: 0.38;
        }
        .phone {
          z-index: 2;
          border: 5px solid #111;
          background: #c3d7e8;
          box-shadow: 0 30px 60px rgba(0, 0, 0, 0.18);
          overflow: hidden;
        }
        .phone::before {
          content: "";
          position: absolute;
          left: 50%;
          top: 10px;
          width: 92px;
          height: 26px;
          border-radius: 99px;
          background: #050505;
          transform: translateX(-50%);
          z-index: 2;
        }
        .phone-screen-img {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 82%;
          max-height: 78%;
          object-fit: contain;
          transform: translate(-50%, -50%);
          border-radius: 12px;
        }
        @media (max-width: 900px) {
          .phone-scene {
            min-height: 600px !important;
          }
          .phone-stack {
            width: 280px;
            height: 510px;
          }
          .warranty-card {
            width: 205px;
          }
          .phone-orbit {
            width: 440px;
          }
        }
        @media (max-width: 420px) {
          .phone-stack {
            width: 240px;
            height: 440px;
          }
          .phone-orbit {
            width: 360px;
          }
          .phone-ghost.one {
            transform: translate(36px, -22px) rotate(5deg);
          }
          .phone-ghost.two {
            transform: translate(-30px, 8px) rotate(-4deg);
          }
        }

        /* --- 하단 설명 섹션 공용 --- */
        :global(.lynq-section) {
          margin-top: 100px;
          padding-top: 60px;
          border-top: 1px solid #e6e6e2;
        }
        .section-kicker {
          display: inline-block;
          font-size: var(--fs-s1);
          line-height: var(--lh-s1);
          font-weight: var(--fw-s1);
          color: var(--color-text-point);
          letter-spacing: 0.06em;
        }
        .section-title {
          margin: 12px 0 14px;
          font-size: var(--fs-h3);
          line-height: var(--lh-h3);
          font-weight: var(--fw-h3);
          color: var(--color-text-strong);
        }
        .section-desc {
          margin: 0;
          font-size: var(--fs-h5);
          line-height: var(--lh-h5);
          color: #555;
        }

        /* --- 하나로 연결된 기록 (3-column) --- */
        .connected-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 50px;
          margin-top: 60px;
        }
        .connected-item {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .connected-icon {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 34px;
          height: 34px;
          color: var(--color-text-point);
        }
        .connected-icon :global(svg) {
          width: 100%;
          height: 100%;
        }
        .connected-item-title {
          margin: 0;
          font-size: var(--fs-h6);
          line-height: var(--lh-h6);
          font-weight: var(--fw-h6);
          color: var(--color-text-strong);
        }
        .connected-item-body {
          margin: 0;
          font-size: var(--fs-b1);
          line-height: 1.6;
          color: #777;
        }

        /* --- 차별점 (2-column comparison) --- */
        .diff-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          margin-top: 60px;
        }
        .diff-item {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        .diff-label {
          font-size: var(--fs-h6);
          line-height: var(--lh-h6);
          font-weight: var(--fw-h6);
          color: #666;
        }
        .diff-label-brand {
          color: var(--color-text-point);
        }
        .diff-flow {
          display: grid;
          grid-template-columns: auto 1fr auto;
          align-items: center;
          gap: 16px;
        }
        .owner-tag {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 5px 12px;
          border: 1px solid #d4d4d1;
          border-radius: 99px;
          font-size: 13px;
          color: #666;
          background: #fafaf8;
          white-space: nowrap;
        }
        .flow-line {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          min-height: 1px;
        }
        .flow-line::before {
          content: "";
          position: absolute;
          inset-inline: 0;
          top: 50%;
          height: 1px;
          background: #d4d4d1;
          transform: translateY(-50%);
        }
        .flow-line.broken::before {
          background: repeating-linear-gradient(
            to right,
            #d4d4d1 0 6px,
            transparent 6px 12px
          );
        }
        .flow-line.solid::before {
          background: var(--color-text-point);
          height: 1.5px;
        }
        .flow-line :global(svg) {
          position: relative;
          z-index: 1;
          width: 22px;
          height: 22px;
          padding: 3px;
          border-radius: 999px;
          background: #fff;
        }
        .flow-line.broken :global(svg) {
          color: #d4d4d1;
          border: 1px solid #d4d4d1;
        }
        .flow-line.solid :global(svg) {
          color: var(--color-text-point);
          border: 1px solid var(--color-text-point);
        }
        .diff-caption {
          margin: 0;
          font-size: var(--fs-b1);
          line-height: 1.5;
          color: #777;
        }

        @media (max-width: 900px) {
          :global(.lynq-section) {
            margin-top: 70px;
            padding-top: 40px;
          }
          .section-title {
            font-size: var(--fs-h4);
            line-height: var(--lh-h4);
          }
          .connected-grid {
            grid-template-columns: 1fr;
            gap: 32px;
            margin-top: 36px;
          }
          .diff-grid {
            grid-template-columns: 1fr;
            gap: 36px;
            margin-top: 36px;
          }
        }
      `}</style>
    </ServiceSection>
  );
}
