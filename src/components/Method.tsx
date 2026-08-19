"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { method } from "@/lib/i18n";
import { useLanguage } from "./LanguageProvider";
import { TH } from "./T";

const AtomOrbit = dynamic(() => import("./AtomOrbit"), { ssr: false });

export function Method() {
  const { t } = useLanguage();
  const flowRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<Array<HTMLElement | null>>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [glowY, setGlowY] = useState(0);
  const [glowOpacity, setGlowOpacity] = useState(0.38);

  useEffect(() => {
    let ticking = false;
    const pickActive = () => {
      let activeIdx = 0;
      // Rule: as soon as a card's top scrolls above the viewport top,
      // the NEXT card becomes active. The last card whose top exited + 1 = active.
      for (let i = 0; i < cardRefs.current.length; i++) {
        const card = cardRefs.current[i];
        if (!card) continue;
        const rect = card.getBoundingClientRect();
        if (rect.top < 0) {
          activeIdx = Math.min(i + 1, cardRefs.current.length - 1);
        }
      }
      setActiveIndex((prev) => (prev === activeIdx ? prev : activeIdx));
      const activeCard = cardRefs.current[activeIdx];
      if (activeCard) {
        const nextGlowY = activeCard.offsetTop;
        setGlowY((prev) => (prev === nextGlowY ? prev : nextGlowY));
      }
      ticking = false;
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(pickActive);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const node = flowRef.current;
      if (!node) return;
      const rect = node.getBoundingClientRect();
      const progress = Math.max(
        0,
        Math.min(
          1,
          (window.innerHeight * 0.55 - rect.top) /
            (node.offsetHeight - window.innerHeight * 0.35),
        ),
      );
      setGlowOpacity(0.38 + progress * 0.42);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section id="company" className="relative bg-black text-white overflow-hidden">
      <div className="method-grid wrap grid gap-[110px] py-[100px_140px] max-[900px]:gap-[50px]">
        <div className="self-start h-max pt-20 sticky top-[calc(var(--header-h)+90px)] max-[900px]:relative max-[900px]:top-auto max-[900px]:pt-0">
          <h2 className="m-0 font-h1-b-72 max-[900px]:font-h3-b-48">
            {method.title.map((word, i) => (
              <span
                key={i}
                className={`block m-4 max-[900px]:m-2 ${
                  word.accent ? "color-point" : ""
                }`}
              >
                {t({ kr: word.kr, en: word.en })}
              </span>
            ))}
          </h2>
        </div>
        <div ref={flowRef} className="relative grid gap-5">
          <div
            aria-hidden="true"
            className="absolute pointer-events-none blur-[30px] transition-transform duration-[800ms]"
            style={{
              zIndex: 0,
              left: -90,
              right: -130,
              height: 520,
              top: 0,
              background:
                "radial-gradient(circle at 52% 45%,rgba(0,80,240,0.32),rgba(0,80,240,0.09) 30%,transparent 70%)",
              transform: `translateY(${glowY}px)`,
              opacity: glowOpacity,
            }}
          />
          {/* Mission card */}
          <article
            ref={(el) => {
              cardRefs.current[0] = el;
            }}
            className={`method-card mission-card ${activeIndex === 0 ? "is-active" : ""}`}
          >
            <div className="core-orbit">
              <svg
                className="core-orbit-track"
                viewBox="0 0 100 100"
                aria-hidden="true"
              >
                <defs>
                  <radialGradient id="mission-orbit-dot" cx="35%" cy="28%" r="72%">
                    <stop offset="0" stopColor="#dce7ff" />
                    <stop offset="0.28" stopColor="#6d9eff" />
                    <stop offset="1" stopColor="#0050f0" />
                  </radialGradient>
                </defs>
                <circle
                  cx="50"
                  cy="50"
                  r="44"
                  fill="none"
                  stroke="#0050f0"
                  strokeOpacity="0.18"
                  strokeWidth="3"
                  vectorEffect="non-scaling-stroke"
                  shapeRendering="geometricPrecision"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="44"
                  fill="none"
                  stroke="#6d9eff"
                  strokeWidth="1.5"
                  vectorEffect="non-scaling-stroke"
                  shapeRendering="geometricPrecision"
                />
                <g className="core-orbit-dot-path">
                  <circle
                    cx="6"
                    cy="50"
                    r="1.6"
                    fill="url(#mission-orbit-dot)"
                  />
                </g>
              </svg>
              <AtomOrbit />
            </div>
            <span className="method-en">{method.mission.en}</span>
            <h3 className="mt-1 mb-1.5 font-h5-sb-24">{t(method.mission.title)}</h3>
            <TH
              copy={method.mission.body}
              as="p"
              className="mx-auto max-w-[38ch] text-[#ddd]"
            />
          </article>
          {method.cards.map((card, i) => {
            const idx = i + 1;
            return (
              <article
                key={i}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                className={`method-card ${activeIndex === idx ? "is-active" : ""}`}
              >
                <h3 className="m-0 font-h3-b-48 max-[900px]:font-h4-b-32">{t(card.title)}</h3>
                <span className="pill">{t(card.pill)}</span>
                <TH copy={card.body} as="p" className="max-w-[38ch] mt-[22px]" />
              </article>
            );
          })}
        </div>
      </div>

      <style jsx>{`
        :global(.method-grid) {
          grid-template-columns: 0.8fr 1.2fr;
        }
        @media (max-width: 900px) {
          :global(.method-grid) {
            grid-template-columns: 1fr;
          }
        }
        .method-card {
          position: relative;
          z-index: 1;
          min-height: 250px;
          padding: 44px 52px;
          overflow: hidden;
          border: 1px solid #5b5b5a;
          border-radius: 20px;
          background: #282828;
          color: #747474;
          transition:
            color 0.5s var(--ease),
            border-color 0.5s var(--ease),
            background 0.5s var(--ease),
            transform 0.5s var(--ease),
            box-shadow 0.5s var(--ease);
          display: flex;
          flex-direction: column;
          justify-content: center;
        }
        .method-card.is-active {
          transition-delay: 0.25s;
        }
        .method-card::before {
          content: "";
          position: absolute;
          left: 0;
          top: 18%;
          bottom: 18%;
          width: 4px;
          border-radius: 0 5px 5px 0;
          background: var(--color-text-point);
          transform: scaleY(0);
          transition: transform 0.55s var(--ease);
        }
        .method-card.is-active::before {
          transform: scaleY(1);
        }
        .method-card.is-active {
          color: #fff;
          border-color: rgba(0,80,240, 0.78);
          background: linear-gradient(
            135deg,
            rgba(0,80,240, 0.25),
            rgba(14, 20, 36, 0.86) 55%,
            #101522
          );
          box-shadow: 0 24px 80px rgba(0,80,240, 0.16);
          transform: translateX(-8px);
        }
        .method-card .pill {
          width: max-content;
          margin-top: 24px;
          padding: 7px 15px;
          border: 1px solid currentColor;
          border-radius: 99px;
        }
        .mission-card {
          min-height: 615px;
          padding: 30px 42px;
          text-align: center;
          justify-content: flex-end;
          color: #fff;
        }
        .mission-card .core-orbit {
          position: absolute;
          left: 50%;
          top: 34px;
          width: 450px;
          max-width: 92%;
          aspect-ratio: 1;
          transform: translateX(-50%);
        }
        .core-orbit-track {
          position: absolute;
          inset: 0;
          z-index: 0;
          width: 100%;
          height: 100%;
          overflow: visible;
          pointer-events: none;
        }
        .core-orbit-dot-path {
          transform-origin: 50px 50px;
          animation: mission-orbit-dot 12s linear infinite;
          filter: drop-shadow(0 0 3px rgba(109, 158, 255, 0.75));
        }
        .core-orbit :global(canvas) {
          position: relative;
          z-index: 1;
        }
        @keyframes mission-orbit-dot {
          from {
            transform: rotate(-30deg);
          }
          to {
            transform: rotate(330deg);
          }
        }
        .mission-card .method-en {
          color: var(--color-text-point);
          font-size: var(--fs-h5);
          line-height: var(--lh-h5);
          font-weight: var(--fw-h5);
        }
        @media (max-width: 900px) {
          .method-card {
            padding: 34px 26px;
            min-height: 220px;
          }
          .mission-card {
            min-height: 0;
            justify-content: flex-start;
            gap: 24px;
          }
          .mission-card .core-orbit {
            position: relative;
            top: auto;
            left: auto;
            transform: none;
            margin: 0 auto;
            width: 100%;
            max-width: 360px;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .core-orbit-dot-path {
            animation: none;
            transform: rotate(-30deg);
          }
        }
      `}</style>
    </section>
  );
}
