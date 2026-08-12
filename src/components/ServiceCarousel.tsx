"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { useLanguage } from "./LanguageProvider";
import { carouselCards } from "@/lib/i18n";

export function ServiceCarousel() {
  const { t } = useLanguage();
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<Array<HTMLAnchorElement | null>>([]);
  const [current, setCurrent] = useState(1);
  const [offset, setOffset] = useState(0);
  const autoRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const goTo = useCallback(
    (index: number) => {
      const len = carouselCards.length;
      const next = ((index % len) + len) % len;
      const card = cardRefs.current[next];
      const viewport = viewportRef.current;
      if (!card || !viewport) return;
      const viewportCenter = viewport.clientWidth / 2;
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      setOffset(viewportCenter - cardCenter);
      setCurrent(next);
    },
    [],
  );

  useEffect(() => {
    goTo(current);
    const onResize = () => goTo(current);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    autoRef.current = setInterval(() => {
      setCurrent((prev) => (prev + 1) % carouselCards.length);
    }, 5500);
    return () => {
      if (autoRef.current) clearInterval(autoRef.current);
    };
  }, []);

  useEffect(() => {
    goTo(current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current]);

  const pauseAuto = () => {
    if (autoRef.current) clearInterval(autoRef.current);
  };
  const resumeAuto = () => {
    pauseAuto();
    autoRef.current = setInterval(() => {
      setCurrent((prev) => (prev + 1) % carouselCards.length);
    }, 5500);
  };

  const gradients = [
    "linear-gradient(135deg,#0b0b0b,#1e3a8a)",
    "linear-gradient(135deg,#1c1917,#78350f)",
    "linear-gradient(135deg,#0f172a,#334155)",
    "linear-gradient(135deg,#0b57f0,#1e293b)",
  ];

  return (
    <div
      className="relative w-screen max-w-none mt-11 overflow-hidden"
      style={{ marginLeft: "calc(50% - 50vw)" }}
      onMouseEnter={pauseAuto}
      onMouseLeave={resumeAuto}
    >
      <button
        type="button"
        aria-label="이전 서비스"
        onClick={() => setCurrent((c) => (c - 1 + carouselCards.length) % carouselCards.length)}
        className="press absolute left-6 top-1/2 -translate-y-1/2 z-[5] grid place-items-center h-[52px] w-[52px] rounded-full bg-white text-[#555] shadow-[0_8px_28px_rgba(0,0,0,0.14)] hover:text-[var(--brand)] hover:scale-105 transition duration-300 max-md:left-3 max-md:h-11 max-md:w-11"
      >
        ‹
      </button>
      <div ref={viewportRef} className="w-full overflow-hidden py-1">
        <div
          ref={trackRef}
          className="flex gap-[30px] transition-transform duration-[750ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] will-change-transform"
          style={{ transform: `translate3d(${offset}px,0,0)` }}
        >
          {carouselCards.map((card, i) => {
            const active = i === current;
            return (
              <a
                key={card.href}
                href={card.href}
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
                className={`service-card group relative flex-none rounded-[20px] overflow-hidden text-white shadow-[0_20px_60px_rgba(0,0,0,0.08)] transition-all duration-[650ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] ${
                  active ? "scale-100 opacity-100" : "scale-[0.985] opacity-90"
                }`}
                style={{
                  flexBasis: "clamp(420px,36.5vw,520px)",
                  height: 362,
                  background: card.image
                    ? "#111"
                    : gradients[i % gradients.length],
                }}
              >
                {card.image && (
                  <Image
                    src={card.image}
                    alt=""
                    fill
                    sizes="(max-width:640px) 82vw, clamp(420px,36.5vw,520px)"
                    className="object-cover transition-transform duration-[1000ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:scale-[1.045]"
                    priority={i < 2}
                  />
                )}
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg,rgba(0,0,0,0.07),rgba(0,0,0,0.1) 42%,rgba(0,0,0,0.72))",
                  }}
                />
                <h3 className="absolute left-[38px] top-7 m-0 text-[32px] leading-snug z-[1] text-white">
                  {t(card.category)}
                </h3>
                <div className="absolute left-[38px] right-[38px] bottom-6 z-[1] flex items-end justify-between gap-5 text-white">
                  <span className="flex items-center gap-[18px] min-h-[34px] font-extrabold">
                    {card.title}
                  </span>
                  <span className="flex items-center gap-3 font-extrabold whitespace-nowrap">
                    <b>{t(card.cta)}</b> →
                  </span>
                </div>
              </a>
            );
          })}
        </div>
      </div>
      <button
        type="button"
        aria-label="다음 서비스"
        onClick={() => setCurrent((c) => (c + 1) % carouselCards.length)}
        className="press absolute right-6 top-1/2 -translate-y-1/2 z-[5] grid place-items-center h-[52px] w-[52px] rounded-full bg-white text-[#555] shadow-[0_8px_28px_rgba(0,0,0,0.14)] hover:text-[var(--brand)] hover:scale-105 transition duration-300 max-md:right-3 max-md:h-11 max-md:w-11"
      >
        ›
      </button>
      <div className="flex justify-center gap-3 mt-[38px]" aria-label="서비스 슬라이드 선택">
        {carouselCards.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`${i + 1}번째 서비스`}
            onClick={() => setCurrent(i)}
            className={`h-[5px] w-14 rounded-full border-0 p-0 transition duration-300 ${
              i === current ? "bg-[var(--brand)]" : "bg-[#d8d8d6]"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
