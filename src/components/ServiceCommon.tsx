"use client";

import type { Copy } from "@/lib/i18n";
import { useLanguage } from "./LanguageProvider";
import { Reveal } from "./Reveal";
import { T } from "./T";

export function ServiceHead({
  kicker,
  category,
  title,
  desc,
  accent,
  siteUrl,
  siteLabel,
}: {
  kicker: Copy;
  category: Copy;
  title: Copy;
  desc: Copy;
  accent: Copy;
  siteUrl: string;
  siteLabel: string;
}) {
  return (
    <header className="relative">
      <div className="section-kicker">
        <b>
          <T copy={kicker} />
        </b>
        <span>
          <T copy={category} />
        </span>
      </div>
      <h2
        className="my-[6px_34px] font-black leading-tight text-[var(--ink)]"
        style={{ fontSize: "clamp(58px,6vw,84px)" }}
      >
        <T copy={title} />
      </h2>
      <p className="mb-[38px] text-[#555] text-[22px] leading-[1.6] font-bold max-md:text-[19px]">
        <span>
          <T copy={desc} />
        </span>
        <br />
        <span className="accent">
          <T copy={accent} />
        </span>
      </p>
      <a
        className="press site-pill"
        href={siteUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        <b>{siteLabel}</b>
        <span className="go">↗</span>
      </a>
      <style jsx>{`
        .site-pill {
          display: inline-flex;
          align-items: center;
          justify-content: space-between;
          gap: 38px;
          min-width: 245px;
          padding: 12px 14px;
          border: 1px solid var(--line);
          border-radius: 13px;
          background: #f2f2f0;
          font-size: 20px;
          font-weight: 800;
          transition: 0.3s var(--ease);
        }
        .site-pill:hover {
          border-color: var(--brand);
          transform: translateY(-3px);
        }
        .site-pill .go {
          display: grid;
          place-items: center;
          width: 34px;
          height: 34px;
          border-radius: 50%;
          background: #fff;
          color: #777;
        }
      `}</style>
    </header>
  );
}

export function ValueCards({
  items,
}: {
  items: { title: Copy; body: Copy }[];
}) {
  const { t } = useLanguage();
  return (
    <div className="grid grid-cols-3 gap-[42px] mt-[72px] max-md:grid-cols-1 max-md:gap-[18px] max-md:mt-10">
      {items.map((item, i) => (
        <Reveal
          key={i}
          className="p-[34px_30px] min-h-[190px] rounded-[20px] bg-white shadow-[0_14px_42px_rgba(0,0,0,0.07)] max-md:min-h-0"
          delay={i * 80}
        >
          <h3 className="m-0 text-[var(--brand)] text-[26px]">{t(item.title)}</h3>
          <p className="mt-[22px] text-[#777] leading-[1.65]">{t(item.body)}</p>
        </Reveal>
      ))}
    </div>
  );
}

export function ServiceSection({
  id,
  extraClassName = "",
  children,
}: {
  id: string;
  extraClassName?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className={`relative py-[150px] bg-white max-md:py-[100px] scroll-mt-[var(--header-h)] ${extraClassName}`}
    >
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[220px] pointer-events-none opacity-80"
        style={{ background: "linear-gradient(#f2f6ff,transparent)" }}
      />
      <div className="wrap relative">{children}</div>
    </section>
  );
}
