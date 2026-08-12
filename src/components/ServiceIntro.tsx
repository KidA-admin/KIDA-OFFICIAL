"use client";

import { useEffect, useRef, useState } from "react";
import { serviceIntro } from "@/lib/i18n";
import { useLanguage } from "./LanguageProvider";

export function ServiceIntro() {
  const { lang } = useLanguage();
  const ref = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => setInView(entry.isIntersecting));
      },
      { threshold: 0.28 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="services"
      ref={ref}
      className={`service-intro relative grid place-items-center min-h-[340px] overflow-hidden bg-[#111] text-white text-center ${
        inView ? "is-inview" : ""
      }`}
    >
      <h2
        className="relative z-[1] m-0 leading-tight"
        style={{ fontSize: "clamp(48px,6vw,76px)" }}
      >
        <span>{serviceIntro[lang]}</span>
        <span className="accent">
          {serviceIntro.accent[lang]}
        </span>
      </h2>
      <style jsx>{`
        .service-intro::before {
          content: "";
          position: absolute;
          left: 50%;
          top: 50%;
          width: min(1050px, 92vw);
          aspect-ratio: 1;
          border-radius: 50%;
          pointer-events: none;
          background: radial-gradient(
            circle at 50% 50%,
            rgba(72, 125, 255, 0.5) 0,
            rgba(11, 87, 240, 0.31) 18%,
            rgba(7, 35, 98, 0.18) 38%,
            transparent 66%
          );
          filter: blur(14px);
          transform: translate(-50%, -50%) scale(0.58);
          opacity: 0.58;
          animation: introGlow 6.8s cubic-bezier(0.45, 0.05, 0.25, 1) infinite;
        }
        .service-intro::after {
          content: "";
          position: absolute;
          left: 50%;
          top: 50%;
          width: min(820px, 76vw);
          aspect-ratio: 1;
          border: 1px solid rgba(11, 87, 240, 0.38);
          border-radius: 50%;
          pointer-events: none;
          transform: translate(-50%, -50%) scale(0.64);
          opacity: 0.2;
          animation: introRing 6.8s cubic-bezier(0.45, 0.05, 0.25, 1) infinite;
        }
        .service-intro.is-inview::before {
          filter: blur(8px);
        }
        .service-intro.is-inview::after {
          border-color: rgba(55, 119, 255, 0.58);
        }
        @keyframes introGlow {
          0%, 100% {
            transform: translate(-50%, -50%) scale(0.58);
            opacity: 0.5;
          }
          48% {
            transform: translate(-50%, -50%) scale(1.12);
            opacity: 0.92;
          }
          68% {
            transform: translate(-50%, -50%) scale(0.88);
            opacity: 0.7;
          }
        }
        @keyframes introRing {
          0%, 100% {
            transform: translate(-50%, -50%) scale(0.64);
            opacity: 0.08;
          }
          48% {
            transform: translate(-50%, -50%) scale(1.16);
            opacity: 0.42;
          }
          68% {
            transform: translate(-50%, -50%) scale(0.9);
            opacity: 0.2;
          }
        }
        @media (max-width: 640px) {
          .service-intro {
            min-height: 260px !important;
          }
          .service-intro h2 {
            font-size: 42px !important;
          }
        }
      `}</style>
    </section>
  );
}
