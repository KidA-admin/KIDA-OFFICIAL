"use client";

import { useEffect, useRef, useState } from "react";
import { method } from "@/lib/i18n";
import { useLanguage } from "./LanguageProvider";

export function Method() {
  const { t } = useLanguage();
  const flowRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<Array<HTMLElement | null>>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [glowY, setGlowY] = useState(0);
  const [glowOpacity, setGlowOpacity] = useState(0.38);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) return;
        const idx = cardRefs.current.indexOf(visible.target as HTMLElement);
        if (idx >= 0) {
          setActiveIndex(idx);
          setGlowY((visible.target as HTMLElement).offsetTop);
        }
      },
      { rootMargin: "-30% 0px -35% 0px", threshold: [0.15, 0.35, 0.6] },
    );
    cardRefs.current.forEach((card) => card && observer.observe(card));
    return () => observer.disconnect();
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
    <section id="company" className="relative bg-[#111] text-white">
      <div
        className="wrap grid gap-[110px] py-[100px_140px] max-md:gap-[50px] max-md:grid-cols-1"
        style={{ gridTemplateColumns: "0.8fr 1.2fr" }}
      >
        <div
          className="self-start h-max pt-20 sticky max-md:relative max-md:top-auto max-md:pt-0"
          style={{ top: "calc(var(--header-h) + 90px)" }}
        >
          <h2
            className="m-0 font-[850] leading-tight"
            style={{ fontSize: "clamp(54px,6vw,82px)" }}
          >
            {method.title.map((word, i) => (
              <span
                key={i}
                className={`block max-md:inline max-md:after:content-['\\_'] ${
                  word.accent ? "text-[var(--brand)]" : ""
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
                "radial-gradient(circle at 52% 45%,rgba(11,87,240,0.32),rgba(11,87,240,0.09) 30%,transparent 70%)",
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
              <div className="orbit-ring" />
              <img className="orbit-image" src="/3d-preview.png" alt="" />
              <div className="orbit-node" />
            </div>
            <span className="method-en">{method.mission.en}</span>
            <h3 className="mt-1 mb-1.5 text-[26px]">{t(method.mission.title)}</h3>
            <p className="mx-auto max-w-[38ch] text-[#ddd]">
              {t(method.mission.body)}
            </p>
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
                <h3 className="m-0 text-[48px] leading-tight">{t(card.title)}</h3>
                <span className="pill">{t(card.pill)}</span>
                <p className="max-w-[38ch] mt-[22px]">{t(card.body)}</p>
              </article>
            );
          })}
        </div>
      </div>

      <style jsx>{`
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
            color 0.7s var(--ease),
            border-color 0.7s var(--ease),
            background 0.7s var(--ease),
            transform 0.7s var(--ease),
            box-shadow 0.7s var(--ease);
          display: flex;
          flex-direction: column;
          justify-content: center;
        }
        .method-card::before {
          content: "";
          position: absolute;
          left: 0;
          top: 18%;
          bottom: 18%;
          width: 4px;
          border-radius: 0 5px 5px 0;
          background: var(--brand);
          transform: scaleY(0);
          transition: transform 0.55s var(--ease);
        }
        .method-card.is-active::before {
          transform: scaleY(1);
        }
        .method-card.is-active {
          color: #fff;
          border-color: rgba(11, 87, 240, 0.78);
          background: linear-gradient(
            135deg,
            rgba(11, 87, 240, 0.25),
            rgba(14, 20, 36, 0.86) 55%,
            #101522
          );
          box-shadow: 0 24px 80px rgba(11, 87, 240, 0.16);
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
          width: 390px;
          max-width: 76%;
          aspect-ratio: 1;
          transform: translateX(-50%);
        }
        .mission-card .orbit-ring {
          position: absolute;
          inset: 7%;
          border: 1px solid rgba(11, 87, 240, 0.8);
          border-radius: 50%;
          animation: orbitTurn 12s linear infinite;
        }
        .mission-card .orbit-node {
          position: absolute;
          width: 10px;
          height: 10px;
          right: 13%;
          top: 13%;
          border-radius: 50%;
          background: var(--brand);
          box-shadow: 0 0 20px var(--brand);
          animation: nodePulse 2s ease-in-out infinite;
        }
        .mission-card .orbit-image {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 62%;
          height: 62%;
          object-fit: contain;
          transform: translate(-50%, -50%);
          filter: drop-shadow(0 20px 40px rgba(0, 0, 0, 0.5));
        }
        .mission-card .method-en {
          color: var(--brand);
          font-size: 22px;
          font-weight: 850;
        }
        @keyframes orbitTurn {
          to { transform: rotate(360deg); }
        }
        @keyframes nodePulse {
          50% { transform: scale(1.5); opacity: 0.6; }
        }
        @media (max-width: 768px) {
          .method-card {
            padding: 34px 26px;
            min-height: 220px;
          }
          .mission-card {
            min-height: 520px;
          }
          .method-card h3 {
            font-size: 34px !important;
          }
        }
      `}</style>
    </section>
  );
}
