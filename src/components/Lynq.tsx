"use client";

import { lynq } from "@/lib/i18n";
import { ServiceHead, ServiceSection, ValueCards } from "./ServiceCommon";
import { Reveal } from "./Reveal";
import { useLanguage } from "./LanguageProvider";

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
          <div className="phone-orbit" />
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
          border: 1px solid rgba(0, 80, 240, 0.6);
          border-radius: 50%;
          transform: rotate(40deg);
        }
        .phone-orbit::after {
          content: "";
          position: absolute;
          right: -6px;
          top: 50%;
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: var(--color-text-point);
          box-shadow: 0 0 20px rgba(0, 80, 240, 0.82);
          transform: translateY(-50%);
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
      `}</style>
    </ServiceSection>
  );
}
