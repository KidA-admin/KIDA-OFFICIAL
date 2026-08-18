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
    transform: "translate3d(0, -55vh, 0) rotateX(-24deg)",
    transformOrigin: "50% 100%",
    opacity: 1,
    zIndex: 30,
  },
  bottom: {
    transform: "translate3d(0, 55vh, 0) rotateX(24deg)",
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
            const { theme } = card;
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
                className="group absolute left-1/2 top-1/2 rounded-[28px] overflow-hidden transition-all duration-[700ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] will-change-transform border color-border-default"
                style={{
                  width: "clamp(540px, 75vh, 840px)",
                  height: "clamp(360px, 50vh, 560px)",
                  marginLeft: "calc(clamp(540px, 75vh, 840px) / -2)",
                  marginTop: "calc(clamp(360px, 50vh, 560px) / -2)",
                  transformStyle: "preserve-3d",
                  transformOrigin: "50% 50%",
                  background: theme.cardBg,
                  color: theme.text,
                  boxShadow:
                    "0 30px 60px -30px rgba(15,23,42,0.25), 0 8px 24px -12px rgba(15,23,42,0.15)",
                  ...SLOT_STYLE[slot],
                }}
              >
                <div className="relative z-[1] w-full h-full flex">
                  <div className="flex-1 min-w-0 p-[clamp(28px,4.5vh,44px)] flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        {card.chips.map((chip, ci) => (
                          <span
                            key={ci}
                            className="inline-flex items-center rounded-full px-3 py-1 font-b1-b-14"
                            style={{ background: chip.bg, color: chip.text }}
                          >
                            {t(chip.label)}
                          </span>
                        ))}
                      </div>
                      <h3
                        className="m-0 mt-[clamp(20px,3.2vh,28px)] font-h4-b-32 whitespace-pre-line"
                        style={{ color: theme.text, lineHeight: 1.22 }}
                      >
                        {t(card.accent)}
                      </h3>
                      <p
                        className="m-0 mt-[clamp(14px,2vh,20px)] font-h7-m-16"
                        style={{ color: theme.muted, lineHeight: 1.5 }}
                      >
                        {t(card.description)}
                      </p>
                    </div>

                    <div className="flex items-end justify-between gap-4">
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
                      <span
                        className="font-b1-b-14 whitespace-nowrap inline-flex items-center gap-1.5 transition-transform duration-300 group-hover:translate-x-1"
                        style={{ color: theme.accent }}
                      >
                        {t(card.cta)} →
                      </span>
                    </div>
                  </div>

                  <div
                    className="shrink-0 relative overflow-hidden"
                    style={{
                      height: "100%",
                      aspectRatio: "395 / 784",
                      background: theme.imageBg,
                    }}
                  >
                    {card.image && (
                      <Image
                        src={card.image}
                        alt=""
                        fill
                        sizes="clamp(180px, 25vh, 285px)"
                        className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:scale-[1.04]"
                        priority={i < 2}
                      />
                    )}
                  </div>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
}
