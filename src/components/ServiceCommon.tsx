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
  siteLogo,
  logoClassName = "h-7",
}: {
  kicker: Copy;
  category: Copy;
  title: Copy;
  desc: Copy;
  accent: Copy;
  siteUrl: string;
  siteLogo: string;
  logoClassName?: string;
}) {
  return (
    <header className="relative">
      <div className="section-kicker">
        <b className="font-h6-b-16">
          <T copy={kicker} />
        </b>
        <span className="font-h6-b-16">
          <T copy={category} />
        </span>
      </div>
      <h2 className="my-[15px_70px] color-strong font-h1-b-72 max-md:font-h3-b-48">
        <T copy={title} />
      </h2>
      <p className="mb-[50px] text-[#555] font-h5-sb-24 max-md:font-h6-b-16">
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
        <img src={siteLogo} alt="" className={`${logoClassName} w-auto`} />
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
          border: 1px solid var(--border-default);
          border-radius: 13px;
          background: #f2f2f0;
          font-size: var(--fs-h5);
          line-height: var(--lh-h5);
          font-weight: var(--fw-h5);
          transition: 0.3s var(--ease);
        }
        .site-pill:hover {
          border-color: var(--color-text-point);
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
          <h3 className="m-0 color-point font-h5-sb-24">{t(item.title)}</h3>
          <p className="mt-[22px] text-[#777] font-b3-r-14">{t(item.body)}</p>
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
