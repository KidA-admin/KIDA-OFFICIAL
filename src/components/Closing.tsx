"use client";

import dynamic from "next/dynamic";
import { closing } from "@/lib/i18n";
import { T } from "./T";

const ClosingOrb3D = dynamic(() => import("./ClosingOrb3D"), {
  ssr: false,
});

export function Closing() {
  return (
    <section className="closing-section" aria-labelledby="closing-title">
      <div className="closing-glow" aria-hidden="true" />

      <div className="closing-inner">
        <h2 id="closing-title" className="closing-title">
          What Comes <span>Next</span>
        </h2>
        <p className="closing-desc">
          <T copy={closing.desc} />
        </p>

        <div className="closing-object" aria-hidden="true">
          <div className="closing-object-glow" />
          <div className="closing-object-canvas">
            <ClosingOrb3D />
          </div>
        </div>

        <div className="closing-actions">
          <a href="#contact" className="closing-button closing-button-primary">
            <T copy={closing.contactCta} />
          </a>
          <a href="#services" className="closing-button closing-button-secondary">
            <T copy={closing.servicesCta} />
          </a>
        </div>
      </div>

      <style jsx>{`
        .closing-section {
          position: relative;
          min-height: 100svh;
          overflow: hidden;
          display: flex;
          justify-content: center;
          background: #111;
          color: #fff;
        }
        .closing-glow {
          position: absolute;
          inset: 0;
          background: radial-gradient(
            ellipse 62% 58% at 50% 43%,
            rgba(0, 80, 240, 0.15) 0%,
            rgba(0, 80, 240, 0.08) 42%,
            rgba(0, 80, 240, 0) 78%
          );
          pointer-events: none;
        }
        .closing-inner {
          position: relative;
          z-index: 1;
          width: min(1280px, calc(100% - 48px));
          min-height: 100svh;
          padding: clamp(80px, 8vh, 140px) 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
        }
        .closing-title {
          margin: 0;
          color: #fff;
          font-size: clamp(64px, 6.222vw, 89.6px);
          line-height: 1.02;
          font-weight: 700;
          letter-spacing: -0.03em;
          white-space: nowrap;
        }
        .closing-title span {
          color: var(--color-text-point);
        }
        .closing-desc {
          margin: 10px 0 0;
          font-size: 16px;
          line-height: 1.3;
          font-weight: 500;
          color: #fff;
        }
        .closing-object {
          position: relative;
          width: 230px;
          height: 230px;
          margin-top: 48px;
          filter: drop-shadow(0 22px 48px rgba(0, 0, 0, 0.34));
        }
        .closing-object-glow {
          position: absolute;
          inset: 12px;
          border-radius: 50%;
          background: linear-gradient(
            90deg,
            rgba(0, 80, 240, 0.2),
            rgba(0, 80, 240, 0)
          );
          filter: blur(20px);
        }
        .closing-object-canvas {
          position: relative;
          width: 100%;
          height: 100%;
          z-index: 1;
        }
        .closing-actions {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 16px;
          margin-top: 56px;
        }
        .closing-button {
          min-height: 56px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 16px 32px;
          border-radius: 38px;
          font-size: 16px;
          line-height: 1.2;
          font-weight: 700;
          color: #fff;
          transition:
            transform 0.25s var(--ease),
            background-color 0.25s var(--ease),
            border-color 0.25s var(--ease);
        }
        .closing-button:hover {
          transform: translateY(-2px);
        }
        .closing-button-primary {
          border: 1px solid var(--color-text-point);
          background: var(--color-text-point);
        }
        .closing-button-primary:hover {
          background: #1762f5;
          border-color: #1762f5;
        }
        .closing-button-secondary {
          border: 1px solid #fff;
          background: transparent;
        }
        .closing-button-secondary:hover {
          background: rgba(255, 255, 255, 0.08);
        }

        @media (max-width: 767px) {
          .closing-section {
            min-height: 100svh;
          }
          .closing-inner {
            width: min(calc(100% - 40px), 520px);
            min-height: 100svh;
            padding: 72px 0;
          }
          .closing-title {
            font-size: clamp(42px, 12vw, 56px);
            line-height: 1.04;
            white-space: normal;
          }
          .closing-desc {
            max-width: 340px;
            margin-top: 14px;
            font-size: 14px;
            line-height: 1.5;
          }
          .closing-object {
            width: 180px;
            height: 180px;
            margin-top: 44px;
          }
          .closing-actions {
            margin-top: 48px;
            gap: 12px;
          }
          .closing-button {
            min-height: 50px;
            padding: 14px 24px;
            font-size: 14px;
          }
        }
      `}</style>
    </section>
  );
}
