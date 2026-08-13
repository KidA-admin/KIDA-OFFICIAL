"use client";

import { useState } from "react";
import { noctview } from "@/lib/i18n";
import { ServiceHead, ServiceSection, ValueCards } from "./ServiceCommon";
import { Reveal } from "./Reveal";
import { T } from "./T";

export function Noctview() {
  const [value, setValue] = useState(50);

  return (
    <ServiceSection id="noctview">
      <ServiceHead
        kicker={{ kr: "서비스", en: "Service" }}
        category={noctview.category}
        title={noctview.title}
        desc={noctview.desc}
        accent={noctview.accent}
        siteUrl={noctview.siteUrl}
        siteLabel={noctview.siteLabel}
      />

      <Reveal className="compare">
        <img
          className="compare-img"
          src="/noctview-after.png"
          alt="녹트뷰 보정 후 이미지"
        />
        <img
          className="compare-img compare-before"
          src="/noctview-before.png"
          alt="녹트뷰 보정 전 저조도 이미지"
          style={{ clipPath: `inset(0 ${100 - value}% 0 0)` }}
        />
        <span
          className="divider"
          style={{ left: `${value}%` }}
          aria-hidden="true"
        />
        <span
          className="handle"
          style={{ left: `${value}%` }}
          aria-hidden="true"
        >
          ⇄
        </span>
        <span className="label before-label" style={{ left: 20 }}>
          <T copy={noctview.compare.before} />
        </span>
        <span className="label after-label" style={{ right: 20 }}>
          <T copy={noctview.compare.after} />
        </span>
        <input
          type="range"
          min={0}
          max={100}
          value={value}
          onChange={(e) => setValue(Number(e.target.value))}
          aria-label="보정 전후 이미지 비교"
        />
        <style jsx>{`
          .compare {
            position: relative;
            margin-top: 24px;
            height: 560px;
            overflow: hidden;
            border-radius: 20px;
            background: #111;
            user-select: none;
          }
          .compare-img {
            position: absolute;
            inset: 0;
            width: 100%;
            height: 100%;
            object-fit: cover;
            display: block;
          }
          .compare-before {
            z-index: 1;
          }
          .divider {
            position: absolute;
            top: 0;
            bottom: 0;
            width: 2px;
            background: var(--color-text-point);
            transform: translateX(-1px);
            pointer-events: none;
            z-index: 2;
          }
          .handle {
            position: absolute;
            top: 50%;
            display: grid;
            place-items: center;
            width: 52px;
            height: 52px;
            border-radius: 50%;
            background: var(--color-text-point);
            color: #fff;
            transform: translate(-50%, -50%);
            pointer-events: none;
            z-index: 3;
          }
          input[type="range"] {
            position: absolute;
            inset: 0;
            width: 100%;
            height: 100%;
            opacity: 0;
            cursor: ew-resize;
            z-index: 4;
          }
          .label {
            position: absolute;
            bottom: 20px;
            padding: 5px 14px;
            border: 1px solid currentColor;
            border-radius: 99px;
            color: rgba(255, 255, 255, 0.9);
            background: rgba(0, 0, 0, 0.3);
            z-index: 2;
          }
          .after-label {
            color: var(--color-text-point);
            background: rgba(255, 255, 255, 0.9);
          }
          @media (max-width: 640px) {
            .compare {
              height: 480px;
            }
          }
        `}</style>
      </Reveal>

      <ValueCards items={noctview.values} />
    </ServiceSection>
  );
}
