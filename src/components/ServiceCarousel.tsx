"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { useLanguage } from "./LanguageProvider";
import { carouselCards } from "@/lib/i18n";

type SlotName = "front" | "top" | "bottom" | "back";

const SLOT_STYLE: Record<SlotName, React.CSSProperties> = {
  front: {
    transform: "translate3d(0, 0, 0) scale(1)",
    opacity: 1,
    zIndex: 40,
  },
  top: {
    transform: "translate3d(0, -52vh, 0) rotateX(-24deg)",
    transformOrigin: "50% 100%",
    opacity: 1,
    zIndex: 30,
  },
  bottom: {
    transform: "translate3d(0, 52vh, 0) rotateX(24deg)",
    transformOrigin: "50% 0%",
    opacity: 1,
    zIndex: 30,
  },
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
  if (raw === 1) return "bottom";
  if (raw === length - 1) return "top";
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
      className="relative w-full h-full"
      onMouseEnter={stopAuto}
      onMouseLeave={startAuto}
    >
      <div
        className="absolute inset-0"
        style={{
          perspective: "1000px",
          perspectiveOrigin: "50% 50%",
          transformStyle: "preserve-3d",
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
                className="group absolute left-1/2 top-1/2 rounded-[24px] overflow-hidden text-white transition-all duration-[700ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] will-change-transform"
                style={{
                  width: "clamp(540px, 75vh, 840px)",
                  height: "clamp(360px, 50vh, 560px)",
                  marginLeft: "calc(clamp(540px, 75vh, 840px) / -2)",
                  marginTop: "calc(clamp(360px, 50vh, 560px) / -2)",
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
                    sizes="clamp(540px, 75vh, 840px)"
                    className="object-cover transition-transform duration-[1000ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:scale-[1.04]"
                    priority={i < 2}
                  />
                )}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[172px] bg-gradient-to-t from-[#111] to-transparent" />
                <p className="absolute left-[38px] top-[26px] m-0 font-h4-b-32 z-[1] text-white">
                  {t(card.category)}
                </p>
                <div className="absolute left-[38px] right-[38px] bottom-6 z-[1] flex items-end justify-between gap-4">
                  {card.logos && (
                    <div className="flex items-end gap-5">
                      {card.logos.map((logo) => (
                        <Image
                          key={logo.src}
                          src={logo.src}
                          alt={logo.alt}
                          width={logo.w}
                          height={logo.h}
                          className="h-7 w-auto object-contain"
                        />
                      ))}
                    </div>
                  )}
                  <span className="font-b1-b-14 whitespace-nowrap">
                    {t(card.cta)} →
                  </span>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
}
