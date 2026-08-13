"use client";

import { useState } from "react";

type ColorToken = {
  name: string;
  hex: string;
  varRef: string;
  onDark?: boolean;
  bordered?: boolean;
};

type GradientToken = {
  name: string;
  varRef: string;
  kind: "linear" | "radial";
  onDark?: boolean;
};

const TEXT_COLORS: ColorToken[] = [
  { name: "color-text-point", hex: "#0050F0", varRef: "var(--color-text-point)", onDark: true },
  { name: "color-text-strong", hex: "#111111", varRef: "var(--color-text-strong)", onDark: true },
  { name: "color-text-secondary", hex: "#707070", varRef: "var(--color-text-secondary)", onDark: true },
  { name: "color-text-muted", hex: "#828282", varRef: "var(--color-text-muted)", onDark: true },
];

const SURFACE_COLORS: ColorToken[] = [
  { name: "surface-bg", hex: "#FFFFFF", varRef: "var(--surface-bg)", bordered: true },
];

const ACTION_COLORS: ColorToken[] = [
  { name: "action-primary", hex: "#444444", varRef: "var(--action-primary)", onDark: true },
  { name: "action-on-primary", hex: "#F1F1EF", varRef: "var(--action-on-primary)", bordered: true },
];

const BORDER_COLORS: ColorToken[] = [
  { name: "border-default", hex: "#D9D9D9", varRef: "var(--border-default)" },
  { name: "border-strong", hex: "#CFCBC3", varRef: "var(--border-strong)" },
];

const GRADIENTS: GradientToken[] = [
  { name: "gradient-bk", varRef: "var(--gradient-bk)", kind: "linear", onDark: true },
  { name: "gradient-bk2", varRef: "var(--gradient-bk2)", kind: "linear", onDark: true },
  { name: "gradient-w", varRef: "var(--gradient-w)", kind: "linear" },
  { name: "gradient-point", varRef: "var(--gradient-point)", kind: "linear" },
  { name: "gradient-r-point", varRef: "var(--gradient-r-point)", kind: "radial" },
  { name: "gradient-r2-point", varRef: "var(--gradient-r2-point)", kind: "radial" },
];

type TypeRow = {
  token: string;
  fs: number;
  lhPct: number;
  fw: number;
  fontClass: string;
  sample: string;
  maxWidth?: number;
};

const HEADING_ROWS: TypeRow[] = [
  { token: "h1_b_72", fs: 72, lhPct: 90, fw: 700, fontClass: "font-h1-b-72", sample: "What Comes Next" },
  { token: "h2_b_64", fs: 64, lhPct: 120, fw: 700, fontClass: "font-h2-b-64", sample: "서로 다른 사업, 같은 출발점." },
  { token: "h3_b_48", fs: 48, lhPct: 120, fw: 700, fontClass: "font-h3-b-48", sample: "가능성은 다음 질문으로 이어집니다." },
  { token: "h4_b_32", fs: 32, lhPct: 130, fw: 700, fontClass: "font-h4-b-32", sample: "Experience → Discovery → Expansion" },
  { token: "h5_sb_24", fs: 24, lhPct: 130, fw: 600, fontClass: "font-h5-sb-24", sample: "브랜드는 시간이 지날수록 단단해진다" },
  { token: "h6_b_16", fs: 16, lhPct: 120, fw: 700, fontClass: "font-h6-b-16", sample: "Section title 16 bold" },
  { token: "h7_m_16", fs: 16, lhPct: 130, fw: 500, fontClass: "font-h7-m-16", sample: "Subtle heading 16 medium" },
];

const BODY_ROWS: TypeRow[] = [
  { token: "b1_b_14", fs: 14, lhPct: 120, fw: 700, fontClass: "font-b1-b-14", sample: "본문 강조 14 · Bold" },
  { token: "b2_m_14", fs: 14, lhPct: 120, fw: 500, fontClass: "font-b2-m-14", sample: "본문 기본 14 · Medium" },
  {
    token: "b3_r_14",
    fs: 14,
    lhPct: 120,
    fw: 400,
    fontClass: "font-b3-r-14",
    sample:
      "본문은 정보를 빠르게 읽을 수 있도록 60자 안팎의 줄 길이를 권장합니다. 강조가 필요하면 굵기보다 색 또는 구조적 여백을 먼저 사용합니다.",
    maxWidth: 560,
  },
  { token: "b4_r_13", fs: 13, lhPct: 144, fw: 400, fontClass: "font-b4-r-13", sample: "긴 문단을 담을 때는 13/144로 시원한 줄 간격을 확보합니다.", maxWidth: 560 },
];

const SMALL_ROWS: TypeRow[] = [
  { token: "s1_b_12", fs: 12, lhPct: 120, fw: 700, fontClass: "font-s1-b-12", sample: "SMALL LABEL BOLD" },
  { token: "s2_m_12", fs: 12, lhPct: 120, fw: 500, fontClass: "font-s2-m-12", sample: "Small label medium" },
  { token: "s3_r_12", fs: 12, lhPct: 120, fw: 400, fontClass: "font-s3-r-12", sample: "Small label regular · caption" },
  { token: "s4_m_10", fs: 10, lhPct: 120, fw: 500, fontClass: "font-s4-m-10", sample: "MICRO 10 · METADATA" },
];

const SPACING: Array<{ name: string; px: number }> = [
  { name: "--s1", px: 4 },
  { name: "--s2", px: 8 },
  { name: "--s3", px: 12 },
  { name: "--s4", px: 16 },
  { name: "--s5", px: 24 },
  { name: "--s6", px: 32 },
  { name: "--s7", px: 48 },
  { name: "--s8", px: 64 },
  { name: "--s9", px: 96 },
  { name: "--s10", px: 128 },
];

const LAYOUT_ROWS: Array<{ label: string; value: string }> = [
  { label: "Content max-width", value: "1360px" },
  { label: "Page gutter", value: "clamp(20px, 5vw, 80px)" },
  { label: "Default section padding", value: "96–128px" },
  { label: "Desktop grid", value: "12 columns" },
  { label: "Hairline", value: "1px / #D9D9D9" },
  { label: "Primary radius", value: "2px" },
];

function SectionHeader({ title, meta }: { title: string; meta: string }) {
  return (
    <header className="flex items-baseline justify-between border-t color-border-default pt-[var(--s5)]">
      <h3 className="m-0 font-h4-b-32 color-strong">{title}</h3>
      <span className="font-s3-r-12 color-secondary">{meta}</span>
    </header>
  );
}

function GroupLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="uppercase font-s1-b-12 color-strong tracking-[0.1em]">
      {children}
    </div>
  );
}

function ColorSwatch({ token }: { token: ColorToken }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(token.hex);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1200);
    } catch {
      /* noop */
    }
  };
  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`group flex min-h-[168px] flex-col items-start justify-end rounded-[var(--radius)] border p-[var(--s5)] text-left transition-colors ${
        token.bordered ? "color-border-default" : "border-transparent"
      } ${token.onDark ? "text-white" : "color-strong"}`}
      style={{ background: token.varRef }}
      aria-label={`${token.name} ${token.hex} — click to copy`}
    >
      <span className="font-s1-b-12 tracking-[0.06em]">{token.name}</span>
      <span className="pt-[var(--s1)] font-mono font-s3-r-12 opacity-80">
        {copied ? "Copied" : token.hex}
      </span>
    </button>
  );
}

function GradientSwatch({ token }: { token: GradientToken }) {
  return (
    <div
      className={`flex min-h-[168px] flex-col items-start justify-end rounded-[var(--radius)] border color-border-default p-[var(--s5)] ${
        token.onDark ? "text-white" : "color-strong"
      }`}
      style={{ background: token.varRef }}
    >
      <span className="font-s1-b-12 tracking-[0.06em]">{token.name}</span>
      <span className="pt-[var(--s1)] font-mono font-s3-r-12 opacity-80">
        {token.kind}
      </span>
    </div>
  );
}

function TypeRowView({ row }: { row: TypeRow }) {
  return (
    <div className="grid grid-cols-[220px_1fr] items-start gap-x-[var(--s8)] gap-y-[var(--s2)] border-t color-border-default py-[var(--s5)] max-md:grid-cols-1 max-md:gap-y-[var(--s3)]">
      <div>
        <div className="font-s1-b-12 color-strong tracking-[0.08em] font-mono">
          {row.token}
        </div>
        <div className="pt-[var(--s1)] font-s3-r-12 color-secondary">
          {row.fs}px · {row.lhPct}% · {row.fw}
        </div>
      </div>
      <p
        className={`m-0 color-strong ${row.fontClass}`}
        style={{ maxWidth: row.maxWidth ? `${row.maxWidth}px` : undefined }}
      >
        {row.sample}
      </p>
    </div>
  );
}

function SpacingRow({ token }: { token: { name: string; px: number } }) {
  return (
    <div className="grid grid-cols-[74px_72px_1fr] items-center gap-x-[var(--s4)]">
      <div className="font-s1-b-12 color-strong tracking-[0.08em] font-mono">
        {token.name}
      </div>
      <div className="font-s3-r-12 color-strong font-mono">{token.px}px</div>
      <div
        className="h-[14px] rounded-[var(--radius)] bg-[var(--color-text-strong)]"
        style={{ width: token.px }}
      />
    </div>
  );
}

function LayoutRow({ row }: { row: { label: string; value: string } }) {
  return (
    <div className="flex items-center justify-between border-t color-border-default py-[var(--s3)] first:border-t-0">
      <span className="font-b3-r-14 color-strong">{row.label}</span>
      <span className="font-b3-r-14 color-strong font-mono">{row.value}</span>
    </div>
  );
}

export function Foundations() {
  return (
    <section
      id="foundations"
      className="color-bg-surface px-[var(--edge)]"
      style={{ paddingBlock: "var(--section-y)" }}
    >
      <div className="mx-auto w-full max-w-[var(--content-max)]">
        {/* Section intro */}
        <div className="grid grid-cols-[minmax(240px,331px)_1fr] gap-x-[var(--s8)] max-md:grid-cols-1 max-md:gap-y-[var(--s4)]">
          <div>
            <p className="m-0 uppercase font-s1-b-12 color-strong tracking-[0.22em]">
              02 — Foundations
            </p>
          </div>
          <div>
            <h2 className="m-0 font-h3-b-48 color-strong">Foundation Tokens</h2>
            <p className="mt-[var(--s3)] max-w-[586px] font-b3-r-14 color-strong">
              컬러, 타이포그래피, 간격과 레이아웃은 모든 화면에서 동일한 기준을
              공유합니다.
            </p>
          </div>
        </div>

        {/* Color */}
        <div className="mt-[var(--s9)] flex flex-col gap-[var(--s6)]">
          <SectionHeader title="Color" meta="색상 카드를 누르면 값이 복사됩니다." />

          <div className="flex flex-col gap-[var(--s3)]">
            <GroupLabel>Text</GroupLabel>
            <div className="grid grid-cols-4 gap-[var(--s4)] max-lg:grid-cols-2 max-sm:grid-cols-1">
              {TEXT_COLORS.map((c) => (
                <ColorSwatch key={c.name} token={c} />
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-[var(--s3)]">
            <GroupLabel>Surface</GroupLabel>
            <div className="grid grid-cols-4 gap-[var(--s4)] max-lg:grid-cols-2 max-sm:grid-cols-1">
              {SURFACE_COLORS.map((c) => (
                <ColorSwatch key={c.name} token={c} />
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-[var(--s3)]">
            <GroupLabel>Action</GroupLabel>
            <div className="grid grid-cols-4 gap-[var(--s4)] max-lg:grid-cols-2 max-sm:grid-cols-1">
              {ACTION_COLORS.map((c) => (
                <ColorSwatch key={c.name} token={c} />
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-[var(--s3)]">
            <GroupLabel>Border</GroupLabel>
            <div className="grid grid-cols-4 gap-[var(--s4)] max-lg:grid-cols-2 max-sm:grid-cols-1">
              {BORDER_COLORS.map((c) => (
                <ColorSwatch key={c.name} token={c} />
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-[var(--s3)]">
            <GroupLabel>Gradient</GroupLabel>
            <div className="grid grid-cols-3 gap-[var(--s4)] max-lg:grid-cols-2 max-sm:grid-cols-1">
              {GRADIENTS.map((g) => (
                <GradientSwatch key={g.name} token={g} />
              ))}
            </div>
          </div>

          <div className="grid grid-cols-[96px_1fr] items-start gap-x-[var(--s5)] pt-[var(--s2)] max-md:grid-cols-1 max-md:gap-y-[var(--s2)]">
            <div className="uppercase font-s1-b-12 color-strong tracking-[0.12em]">
              Point rule
            </div>
            <p className="m-0 font-b3-r-14 color-strong">
              <b className="font-b1-b-14">#0050F0</b>은 현재 위치, 연결선,
              진행률, 선택된 점, 핵심 CTA에만 사용합니다. 한 화면에서 포인트
              컬러 면적이 전체의 약 10%를 넘지 않도록 권장합니다.
            </p>
          </div>
        </div>

        {/* Typography */}
        <div className="mt-[var(--s10)] flex flex-col gap-[var(--s6)]">
          <SectionHeader title="Typography" meta="Pretendard 우선 · 한/영 혼합 대응" />

          <div className="flex flex-col">
            <div className="pb-[var(--s3)]">
              <GroupLabel>Heading</GroupLabel>
            </div>
            {HEADING_ROWS.map((row) => (
              <TypeRowView key={row.token} row={row} />
            ))}
          </div>

          <div className="flex flex-col">
            <div className="pb-[var(--s3)]">
              <GroupLabel>Body</GroupLabel>
            </div>
            {BODY_ROWS.map((row) => (
              <TypeRowView key={row.token} row={row} />
            ))}
          </div>

          <div className="flex flex-col">
            <div className="pb-[var(--s3)]">
              <GroupLabel>Small</GroupLabel>
            </div>
            {SMALL_ROWS.map((row) => (
              <TypeRowView key={row.token} row={row} />
            ))}
          </div>
        </div>

        {/* Spacing */}
        <div className="mt-[var(--s10)] flex flex-col">
          <SectionHeader title="Spacing" meta="Base unit · 4px" />
          <div className="mt-[var(--s5)] flex flex-col gap-[var(--s3)]">
            {SPACING.map((s) => (
              <SpacingRow key={s.name} token={s} />
            ))}
          </div>
        </div>

        {/* Layout */}
        <div className="mt-[var(--s10)] flex flex-col">
          <SectionHeader title="Layout" meta="Fluid edge · fixed content max" />
          <div className="mt-[var(--s5)] grid grid-cols-2 gap-x-[var(--s8)] gap-y-[var(--s5)] max-md:grid-cols-1">
            <div
              className="grid h-[220px] gap-[var(--gutter)]"
              style={{ gridTemplateColumns: "repeat(12, minmax(0, 1fr))" }}
              aria-hidden
            >
              {Array.from({ length: 12 }).map((_, i) => (
                <div
                  key={i}
                  className="h-full rounded-[var(--radius)] border border-[rgba(0,80,240,0.2)]"
                />
              ))}
            </div>
            <div className="flex flex-col">
              {LAYOUT_ROWS.map((row) => (
                <LayoutRow key={row.label} row={row} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
