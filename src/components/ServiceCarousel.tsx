"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { useLanguage } from "./LanguageProvider";
import { carouselCards } from "@/lib/i18n";

type SlotName = "front" | "right" | "left" | "back";

// Side card offset must be ≥ cardW * (1 + cos(angle)) / 2 to prevent overlap.
// With cardW ≈ 44vw (clamped 340–560) and angle 22°: cos(22°) ≈ 0.927,
// so min offset ≈ cardW * 0.964. Using clamp(340px, 45vw, 555px) gives ~10–30px gap.
const SLOT_STYLE: Record<SlotName, React.CSSProperties> = {
  front: {
    transform: "translate3d(0, 0, 0) rotateY(0deg) scale(1)",
    opacity: 1,
    zIndex: 40,
  },
  right: {
    transform:
      "translate3d(clamp(340px, 45vw, 555px), 0, -40px) rotateY(22deg) scale(0.96)",
    opacity: 0.96,
    zIndex: 30,
  },
  left: {
    transform:
      "translate3d(clamp(-555px, -45vw, -340px), 0, -40px) rotateY(-22deg) scale(0.96)",
    opacity: 0.96,
    zIndex: 30,
  },
  // Fourth card is hidden from view — no back stack.
  back: {
    transform: "translate3d(0, 0, -600px) scale(0.5)",
    opacity: 0,
    zIndex: 0,
    pointerEvents: "none",
  },
};

function getSlot(index: number, current: number, length: number): SlotName {
  const raw = ((index - current) % length + length) % length;
  if (raw === 0) return "front";
  if (raw === 1) return "right";
  if (raw === length - 1) return "left";
  return "back";
}

export function ServiceCarousel() {
  const { t } = useLanguage();
  const [current, setCurrent] = useState(0);
  const autoRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startAuto = useCallback(() => {
    if (autoRef.current) clearInterval(autoRef.current);
    autoRef.current = setInterval(() => {
      setCurrent((prev) => (prev + 1) % carouselCards.length);
    }, 4500);
  }, []);

  const stopAuto = useCallback(() => {
    if (autoRef.current) {
      clearInterval(autoRef.current);
      autoRef.current = null;
    }
  }, []);

  useEffect(() => {
    startAuto();
    return stopAuto;
  }, [startAuto, stopAuto]);

  return (
    <div
      className="relative w-full mt-11 pb-[var(--s7)] overflow-hidden max-md:pb-[var(--s7)]"
      onMouseEnter={stopAuto}
      onMouseLeave={startAuto}
    >
      <div
        className="relative w-full"
        style={{
          height: "clamp(280px, 34vw, 430px)",
          perspective: "1600px",
          perspectiveOrigin: "50% 50%",
        }}
      >
        <div className="absolute inset-0" style={{ transformStyle: "preserve-3d" }}>
          {carouselCards.map((card, i) => {
            const slot = getSlot(i, current, carouselCards.length);
            const isFront = slot === "front";
            return (
              <a
                key={card.href}
                href={card.href}
                aria-label={`${t(card.category)} — ${card.title}`}
                aria-hidden={!isFront}
                tabIndex={isFront ? 0 : -1}
                onClick={(e) => {
                  if (!isFront) {
                    e.preventDefault();
                    setCurrent(i);
                  }
                }}
                className="group absolute left-1/2 top-1/2 rounded-[20px] overflow-hidden text-white transition-all duration-[700ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] will-change-transform"
                style={{
                  width: "clamp(340px, 44vw, 560px)",
                  height: "clamp(236px, 30vw, 390px)",
                  marginLeft: "calc(clamp(340px, 44vw, 560px) / -2)",
                  marginTop: "calc(clamp(236px, 30vw, 390px) / -2)",
                  transformStyle: "preserve-3d",
                  transformOrigin: "50% 50%",
                  background: "#111",
                  ...SLOT_STYLE[slot],
                }}
              >
                {card.image && (
                  <Image
                    src={card.image}
                    alt=""
                    fill
                    sizes="clamp(320px, 40vw, 523px)"
                    className="object-cover transition-transform duration-[1000ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:scale-[1.045]"
                    priority={i < 2}
                  />
                )}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[172px] bg-gradient-to-t from-[#111] to-transparent" />
                <p className="absolute left-[38px] top-[26px] m-0 font-h4-b-32 z-[1] text-white">
                  {t(card.category)}
                </p>
                <div className="absolute left-[38px] right-[38px] bottom-6 z-[1] flex flex-col gap-4">
           
                  <div className="flex items-end justify-between gap-5">
                  {card.logos && (
                    <div className="flex items-end justify-between gap-6">
                      {card.logos.map((logo) => (
                        <Image
                          key={logo.src}
                          src={logo.src}
                          alt={logo.alt}
                          width={logo.w}
                          height={logo.h}
                          className="h-7 w-auto object-contain max-md:h-6"
                        />
                      ))}
                    </div>
                  )}
                    <span className="font-b1-b-14 whitespace-nowrap">
                      {t(card.cta)} →
                    </span>
                  </div>
                </div>
              </a>
            );
          })}
        </div>
      </div>

      <div
        className="flex justify-center gap-[12px] mt-[38px]"
        aria-label="서비스 슬라이드 선택"
      >
        {carouselCards.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`${i + 1}번째 서비스`}
            onClick={() => setCurrent(i)}
            className={`h-[5px] w-[56px] rounded-[5px] border-0 p-0 transition duration-300 ${
              i === current ? "color-bg-point" : "bg-[var(--border-default)]"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
