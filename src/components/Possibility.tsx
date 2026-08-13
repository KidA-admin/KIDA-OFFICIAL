"use client";

import { ArrowRight } from "lucide-react";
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
            <div className="cell first" />
            <div className="track">
              <span className="track-line" />
              <span className="track-dot" style={{ left: "0%" }} />
              <span className="track-dot" style={{ left: "33.333%" }} />
              <span className="track-dot" style={{ left: "66.666%" }} />
              <span className="track-arrow">
                <ArrowRight strokeWidth={1.5} />
              </span>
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
            grid-column: 2 / -1;
            height: 12px;
          }
          .track-line {
            position: absolute;
            left: 0;
            right: 26px;
            top: 50%;
            height: 1px;
            background: var(--color-text-point);
            transform: translateY(-50%);
          }
          .track-dot {
            position: absolute;
            top: 50%;
            transform: translate(-50%, -50%);
            width: 10px;
            height: 10px;
            border-radius: 50%;
            background: var(--color-text-point);
          }
          .track-arrow {
            position: absolute;
            right: 0;
            top: 50%;
            transform: translateY(-50%);
            display: inline-flex;
            color: var(--color-text-point);
          }
          .track-arrow :global(svg) {
            width: 20px;
            height: 20px;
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
