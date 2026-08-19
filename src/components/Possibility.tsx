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
              <div className="cell body">{t(row.explore)}</div>
              <div className="cell body">{t(row.reframe)}</div>
              <div className="cell body">{t(row.expand)}</div>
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
            margin: 22px 0 0;
            font-size: var(--fs-h5);
            line-height: var(--lh-h5);
            color: #555;
          }
          :global(.matrix) {
            margin-top: 80px;
          }
          .row {
            display: grid;
            grid-template-columns: 0.85fr 1fr 1fr 1fr;
            column-gap: 20px;
          }
          .head-row {
            padding-bottom: 16px;
          }
          .track-row {
            padding: 4px 0 16px;
          }
          .data-row {
            padding: 34px 0;
            border-top: 1px solid #e6e6e2;
          }
          .data-row:last-child {
            border-bottom: 1px solid #e6e6e2;
          }
          .cell {
            display: flex;
            flex-direction: column;
            justify-content: center;
          }
          .division-label {
            display: inline-block;
            font-size: 13px;
            font-weight: 600;
            color: var(--color-text-point);
            letter-spacing: 0.08em;
          }
          .phase-name {
            font-size: var(--fs-h5);
            line-height: var(--lh-h5);
            font-weight: 700;
            color: var(--color-text-strong);
          }
          .phase-sub {
            margin-top: 6px;
            font-size: 14px;
            color: #666;
          }
          .brand {
            font-size: var(--fs-h5);
            line-height: var(--lh-h5);
            font-weight: 700;
            color: var(--color-text-strong);
          }
          .body {
            font-size: var(--fs-b1);
            color: #555;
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
            grid-template-columns: 0.85fr 1fr 1fr 1fr;
            column-gap: 20px;
          }
          .track-line {
            position: absolute;
            left: 0;
            right: 0;
            top: 50%;
            height: 2px;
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
            width: 9px;
            height: 9px;
            border-top: 2px solid #0050f0;
            border-right: 2px solid #0050f0;
            transform: translateY(-50%) rotate(45deg);
          }

          @media (max-width: 900px) {
            :global(.possibility-section) {
              padding: 120px 0 140px;
            }
            :global(.matrix) {
              margin-top: 50px;
            }
            .row {
              grid-template-columns: 100px 1fr 1fr 1fr;
              column-gap: 14px;
            }
            .track-points {
              grid-template-columns: 100px 1fr 1fr 1fr;
              column-gap: 14px;
            }
            .phase-name {
              font-size: var(--fs-h6);
              line-height: var(--lh-h6);
            }
            .phase-sub {
              font-size: 12px;
            }
            .brand {
              font-size: var(--fs-h6);
              line-height: var(--lh-h6);
            }
            .body {
              font-size: 13px;
            }
            .data-row {
              padding: 24px 0;
            }
          }

          @media (max-width: 640px) {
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
              padding: 22px 0;
              gap: 10px;
            }
            .body::before {
              content: attr(data-label);
              display: block;
              font-size: 11px;
              color: var(--color-text-point);
              font-weight: 600;
              margin-bottom: 2px;
            }
          }
        `}</style>
      </div>
    </section>
  );
}
