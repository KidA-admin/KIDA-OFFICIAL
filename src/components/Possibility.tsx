"use client";

import { possibility } from "@/lib/i18n";
import { useLanguage } from "./LanguageProvider";
import { Reveal } from "./Reveal";
import { T, TH } from "./T";

export function Possibility() {
  const { t } = useLanguage();

  return (
    <section className="possibility-section">
      <div className="wrap">
        <Reveal>
          <TH
            copy={possibility.title}
            as="h2"
            className="pm-title font-h3-b-48"
          />
          <p className="pm-desc">
            <T copy={possibility.desc} />
          </p>
          <TH copy={possibility.body} as="p" className="pm-body" />
        </Reveal>

        <Reveal className="matrix">
          {/* Header row: division label + phase titles */}
          <div className="row head-row">
            <div className="cell first">
              <span className="division-label font-h6-b-16">{possibility.divisionLabel}</span>
            </div>
            {possibility.phases.map((phase, i) => (
              <div key={i} className="cell phase">
                <div className="phase-name">{t(phase.name)}</div>
                <div className="phase-sub">{t(phase.sub)}</div>
                <div className="phase-detail">{t(phase.desc)}</div>
              </div>
            ))}
          </div>

          {/* Arrow track: dots at each column start + line + arrow head */}
          <div className="row track-row" aria-hidden="true">
            <div className="track">
              <span className="track-line" />
              <div className="track-points">
                {["#A7BADE", "#6D9EFF", "#0050F0"].map((color, i) => (
                  <span
                    key={color}
                    className="track-dot"
                    style={{ gridColumn: i + 2, backgroundColor: color }}
                  />
                ))}
              </div>
              <span className="track-arrow" />
            </div>
          </div>

          {/* Data rows */}
          {possibility.rows.map((row, i) => (
            <div key={i} className="row data-row">
              <div className="cell first brand">{t(row.brand)}</div>
              <div className="cell body">
                <span className="body-label">{t(row.explore.label)}</span>
                <span>{t(row.explore.text)}</span>
              </div>
              <div className="cell body">
                <span className="body-label">{t(row.reframe.label)}</span>
                <span>{t(row.reframe.text)}</span>
              </div>
              <div className="cell body">
                <span className="body-label">{t(row.expand.label)}</span>
                <span>{t(row.expand.text)}</span>
              </div>
            </div>
          ))}
        </Reveal>

        <style jsx>{`
          :global(.possibility-section) {
            position: relative;
            padding: 180px 0 200px;
            background: var(
              --color-gradientR2-point,
              radial-gradient(
                74.39% 60% at 50% 0%,
                rgba(0, 80, 240, 0.1) 0%,
                rgba(0, 80, 240, 0) 100%
              )
            );
          }
          .pm-title {
            margin: 0;
            font-size: var(--fs-h2);
            line-height: var(--lh-h2);
            font-weight: var(--fw-h2);
            color: var(--color-text-strong);
          }
          .pm-title :global(.accent) {
            color: var(--color-text-point);
          }
          .pm-desc {
            max-width: 980px;
            margin: 28px 0 0;
            font-size: clamp(20px, 1.55vw, 24px);
            line-height: 1.5;
            color: #555;
          }
          :global(.pm-body) {
            max-width: 1040px;
            margin: 42px 0 0;
            font-size: clamp(16px, 1.05vw, 18px);
            line-height: 2;
            color: #666;
          }
          :global(.matrix) {
            margin-top: 80px;
          }
          .row {
            display: grid;
            grid-template-columns: minmax(190px, 0.85fr) repeat(3, 1fr);
            column-gap: 32px;
          }
          .head-row {
            padding-bottom: 22px;
          }
          .head-row .cell {
            justify-content: flex-start;
          }
          .head-row .phase:nth-child(2) {
            padding-top: 3px;
          }
          .head-row .first {
            justify-content: flex-end;
          }
          .track-row {
            padding: 4px 0 16px;
          }
          .data-row {
            padding: 42px 0;
            border-top: 1px solid #e6e6e2;
          }
          .data-row .cell {
            justify-content: flex-start;
          }
          .data-row:last-child {
            border-bottom: 1px solid #e6e6e2;
          }
          .track-row + .data-row {
            border-top: 0;
          }
          .cell {
            display: flex;
            flex-direction: column;
            justify-content: center;
          }
          .division-label {
            display: inline-block;
            font-size: clamp(16px, 1.1vw, 18px);
            line-height: 1.3;
            font-weight: 700;
            color: var(--color-text-point);
            letter-spacing: 0.06em;
            transform: translateY(18px);
          }
          .phase-name {
            font-size: var(--fs-h5);
            line-height: var(--lh-h5);
            font-weight: 700;
            color: var(--color-text-strong);
          }
          .phase-sub {
            margin-top: 8px;
            font-size: 16px;
            line-height: 1.55;
            color: #666;
          }
          .phase-detail {
            max-width: 30ch;
            margin-top: 12px;
            color: #767676;
            font-size: clamp(14px, 0.9vw, 16px);
            line-height: 1.7;
          }
          .brand {
            font-size: var(--fs-h5);
            line-height: var(--lh-h5);
            font-weight: 700;
            color: var(--color-text-strong);
          }
          .body {
            font-size: clamp(15px, 0.98vw, 17px);
            line-height: 1.65;
            color: #555;
            gap: 10px;
          }
          .body-label {
            font-size: clamp(15px, 0.95vw, 16px);
            line-height: 1.3;
            font-weight: 700;
            color: var(--color-text-point);
            letter-spacing: 0.04em;
          }
          .track {
            position: relative;
            grid-column: 1 / -1;
            height: 12px;
          }
          .track-points {
            position: absolute;
            inset: 0;
            display: grid;
            grid-template-columns: minmax(190px, 0.85fr) repeat(3, 1fr);
            column-gap: 32px;
          }
          .track-line {
            position: absolute;
            left: 0;
            right: 0;
            top: 50%;
            height: 3px;
            border-radius: 999px;
            background: linear-gradient(90deg, #d9d9d9 0%, #0050f0 100%);
            transform: translateY(-50%);
          }
          .track-dot {
            position: relative;
            align-self: center;
            justify-self: start;
            transform: translateX(-50%);
            width: 10px;
            height: 10px;
            border-radius: 50%;
          }
          .track-arrow {
            position: absolute;
            right: 2px;
            top: 50%;
            width: 10px;
            height: 10px;
            border-top: 3px solid #0050f0;
            border-right: 3px solid #0050f0;
            transform: translateY(-50%) rotate(45deg);
          }

          @media (max-width: 1100px) {
            :global(.possibility-section) {
              padding: 120px 0 140px;
            }
            :global(.matrix) {
              margin-top: 50px;
            }
            .row {
              grid-template-columns: 140px repeat(3, 1fr);
              column-gap: 20px;
            }
            .track-points {
              grid-template-columns: 140px repeat(3, 1fr);
              column-gap: 20px;
            }
            .phase-name {
              font-size: var(--fs-h6);
              line-height: var(--lh-h6);
            }
            .phase-sub {
              font-size: 15px;
            }
            .phase-detail {
              font-size: 14px;
              line-height: 1.65;
            }
            .brand {
              font-size: var(--fs-h6);
              line-height: var(--lh-h6);
            }
            .body {
              font-size: 15px;
              line-height: 1.65;
            }
            .data-row {
              padding: 32px 0;
            }
          }

          @media (max-width: 760px) {
            :global(.possibility-section) {
              padding: 90px 0 110px;
            }
            :global(.pm-title) {
              font-size: clamp(36px, 10vw, 48px) !important;
              line-height: 1.08 !important;
            }
            :global(html[lang="en"] .pm-title) {
              font-size: clamp(22px, 6vw, 30px) !important;
              line-height: 1.25 !important;
            }
            .pm-desc {
              margin-top: 24px;
              font-size: 19px;
              line-height: 1.55;
            }
            :global(.pm-body) {
              margin-top: 32px;
              font-size: 16px;
              line-height: 1.9;
            }
            .row {
              grid-template-columns: 1fr;
              column-gap: 0;
            }
            .head-row {
              display: none;
            }
            .track-row {
              display: none;
            }
            .data-row {
              padding: 30px 0;
              gap: 24px;
            }
            .brand {
              padding-bottom: 6px;
              font-size: 22px;
            }
            .body {
              gap: 8px;
              font-size: 16px;
              line-height: 1.7;
            }
            .body-label {
              font-size: 15px;
            }
          }
        `}</style>
      </div>
    </section>
  );
}
