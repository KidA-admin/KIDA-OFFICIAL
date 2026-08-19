"use client";

import { useEffect, useRef, useState } from "react";
import { noctview } from "@/lib/i18n";
import { ServiceHead, ServiceSection} from "./ServiceCommon";
import { Reveal } from "./Reveal";
import { T, TH } from "./T";
import { useLanguage } from "./LanguageProvider";

export function Noctview() {
  const [value, setValue] = useState(50);
  const compareViewport = useRef<HTMLDivElement>(null);
  const demoFrame = useRef<number | null>(null);
  const userInteracted = useRef(false);
  const { t } = useLanguage();

  useEffect(() => {
    const node = compareViewport.current;
    if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const points = [
      { progress: 0, value: 50 },
      { progress: 0.3, value: 78 },
      { progress: 0.72, value: 22 },
      { progress: 1, value: 50 },
    ];

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || userInteracted.current) return;
        observer.unobserve(entry.target);

        const startedAt = performance.now();
        const duration = 3200;
        const animate = (now: number) => {
          if (userInteracted.current) return;
          const progress = Math.min((now - startedAt) / duration, 1);
          const endIndex = points.findIndex((point) => point.progress >= progress);
          const toIndex = endIndex === -1 ? points.length - 1 : Math.max(endIndex, 1);
          const from = points[toIndex - 1];
          const to = points[toIndex];
          const localProgress = (progress - from.progress) / (to.progress - from.progress);
          const eased = 0.5 - Math.cos(localProgress * Math.PI) / 2;
          setValue(from.value + (to.value - from.value) * eased);

          if (progress < 1) demoFrame.current = requestAnimationFrame(animate);
        };

        demoFrame.current = requestAnimationFrame(animate);
      },
      { threshold: 0.22 },
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      if (demoFrame.current !== null) cancelAnimationFrame(demoFrame.current);
    };
  }, []);

  const stopDemo = () => {
    userInteracted.current = true;
    if (demoFrame.current !== null) {
      cancelAnimationFrame(demoFrame.current);
      demoFrame.current = null;
    }
  };

  return (
    <ServiceSection id="noctview">
      <ServiceHead
        kicker={{ kr: "서비스", en: "Service" }}
        category={noctview.category}
        title={noctview.title}
        desc={noctview.desc}
        accent={noctview.accent}
        siteUrl={noctview.siteUrl}
        siteLogo={noctview.siteLogo}
      />

      <Reveal>
        <TH
          copy={noctview.overview}
          as="p"
          className="max-w-[920px] mt-[70px] mb-[10px] text-[#666] leading-[1.8] font-h6-b-16"
        />
      </Reveal>

      <div ref={compareViewport}>
        <Reveal className="compare">
          <img
            className="compare-img"
            src="/noctview-after.jpg"
            alt="녹트뷰 보정 후 이미지"
          />
          <img
            className="compare-img compare-before"
            src="/noctview-before.jpg"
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
            step={0.1}
            value={value}
            onPointerDown={stopDemo}
            onKeyDown={stopDemo}
            onChange={(e) => {
              stopDemo();
              setValue(Number(e.target.value));
            }}
            aria-label="보정 전후 이미지 비교"
          />
          <style jsx>{`
          :global(.compare) {
            position: relative;
            margin-top: 24px;
            aspect-ratio: 1472 / 2208;
            width: 100%;
            max-width: 800px;
            margin-inline: auto;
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
            object-fit: contain;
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
          }
          @media (max-width: 640px) {
            :global(.compare) {
              max-width: 100%;
            }
          }
          `}</style>
        </Reveal>
      </div>

      <Reveal className="how-section">
        <h3 className="how-title font-h5-sb-24 color-strong text-center m-0">
          <T copy={noctview.how.title} />
        </h3>
        <p className="how-desc text-center text-[#555] font-b1-b-14 mt-[10px]">
          <T copy={noctview.how.desc} />
        </p>
        <div className="how-grid">
          {noctview.how.steps.map((step, i) => (
            <figure key={i} className="how-step">
              <img src={step.image} alt={step.alt} />
              <figcaption className="how-chip">{t(step.label)}</figcaption>
            </figure>
          ))}
        </div>
        <style jsx>{`
          :global(.how-section) {
            margin-top: 90px;
          }
          .how-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 12px;
            margin-top: 32px;
          }
          .how-step {
            position: relative;
            margin: 0;
            aspect-ratio: 313 / 176;
            border-radius: 14px;
            overflow: hidden;
            background: #111;
          }
          .how-step img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            display: block;
          }
          .how-chip {
            position: absolute;
            top: 14px;
            left: 14px;
            padding: 4px 10px;
            border-radius: 999px;
            background: rgba(0, 0, 0, 0.55);
            color: #fff;
            font-size: 12px;
            line-height: 1;
            letter-spacing: 0.02em;
            backdrop-filter: blur(6px);
          }
          @media (max-width: 740px) {
            :global(.how-section) {
              margin-top: 60px;
            }
            .how-grid {
              grid-template-columns: 1fr;
              gap: 10px;
              margin-top: 24px;
            }
          }
        `}</style>
      </Reveal>

    </ServiceSection>
  );
}
