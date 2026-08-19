"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { useLanguage } from "./LanguageProvider";
import { carouselCards } from "@/lib/i18n";

type SlotName = "front" | "top" | "bottom" | "back";

// Card sizes/gap come from CSS variables so media queries can override.
// See `.service-carousel-3d` in globals.css.
const CARD_W = "var(--card-w)";
const CARD_H = "var(--card-h)";
const CARD_GAP = "var(--card-gap)";

const SLOT_STYLE: Record<SlotName, React.CSSProperties> = {
  front: {
    transform: "translate3d(0, 0, 0) scale(1)",
    opacity: 1,
    zIndex: 40,
  },
  top: {
    transform: `translate3d(0, calc(-1 * (${CARD_H} + ${CARD_GAP})), 0) rotateX(-16deg) translateZ(1px)`,
    transformOrigin: "50% 100%",
    opacity: 1,
    zIndex: 30,
  },
  bottom: {
    transform: `translate3d(0, calc(${CARD_H} + ${CARD_GAP}), 0) rotateX(16deg) translateZ(1px)`,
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
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    startAuto();
    return stopAuto;
  }, [startAuto, stopAuto]);

  return (
    <div
      className="service-carousel-3d relative w-full h-full overflow-visible max-md:overflow-hidden"
      onMouseEnter={stopAuto}
      onMouseLeave={startAuto}
      onFocusCapture={stopAuto}
      onBlurCapture={startAuto}
    >
      <div
        className="absolute inset-0"
        style={{
          perspective: "1600px",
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
                className="group absolute left-1/2 top-1/2 rounded-[28px] max-md:rounded-[20px] overflow-hidden transition-all duration-[700ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] border color-border-default"
                style={{
                  width: CARD_W,
                  height: CARD_H,
                  marginLeft: `calc(${CARD_W} / -2)`,
                  marginTop: `calc(${CARD_H} / -2)`,
                  transformStyle: "preserve-3d",
                  transformOrigin: "50% 50%",
                  backfaceVisibility: "hidden",
                  WebkitBackfaceVisibility: "hidden",
                  background: theme.cardBg,
                  color: theme.text,
                  boxShadow:
                    "0 30px 60px -30px rgba(15,23,42,0.25), 0 8px 24px -12px rgba(15,23,42,0.15)",
                  ...SLOT_STYLE[slot],
                }}
              >
                <div className="relative z-[1] w-full h-full flex">
                  <div className="flex-1 min-w-0 p-[clamp(28px,4.5vh,44px)] flex flex-col justify-between max-[1050px]:p-6 max-md:p-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 max-[1050px]:gap-1 max-md:gap-1">
                        {card.chips.map((chip, ci) => (
                          <span
                            key={ci}
                            className="inline-flex items-center rounded-full px-3 py-1 font-b1-b-14 max-[1050px]:px-2 max-[1050px]:py-0.5 max-[1050px]:font-s1-b-12"
                            style={{ background: chip.bg, color: chip.text }}
                          >
                            {t(chip.label)}
                          </span>
                        ))}
                      </div>
                      <h3
                        className="m-0 mt-[clamp(20px,3.2vh,28px)] font-h4-b-32 whitespace-pre-line max-[1050px]:mt-4 max-[1050px]:font-h5-sb-24 max-md:mt-3 max-md:font-h6-b-16"
                        style={{ color: theme.text, lineHeight: 1.22 }}
                      >
                        {t(card.accent)}
                      </h3>
                      <p
                        className="m-0 mt-[clamp(14px,2vh,20px)] font-h7-m-16 max-[1050px]:hidden"
                        style={{ color: theme.muted, lineHeight: 1.5 }}
                      >
                        {t(card.description)}
                      </p>
                    </div>

                    <div className="flex items-end justify-between gap-4 max-[1050px]:gap-2">
                      {card.logos && (
                        <div className="flex items-end gap-5 max-[1050px]:gap-2">
                          {card.logos.map((logo) => (
                            <Image
                              key={logo.src}
                              src={logo.src}
                              alt={logo.alt}
                              width={logo.w}
                              height={logo.h}
                              className="h-7 w-auto object-contain max-[1050px]:h-5 max-md:h-4"
                            />
                          ))}
                        </div>
                      )}
                      <span
                        className="font-b1-b-14 whitespace-nowrap inline-flex items-center gap-1.5 transition-transform duration-300 group-hover:translate-x-1 max-[1050px]:font-s1-b-12"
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
                        quality={100}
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
