"use client";

import { about, nav } from "@/lib/content";
import { cx } from "@/lib/cx";
import { useLanguage } from "@/components/common/LanguageProvider";
import { ExtIcon } from "@/components/common/icons";
import { LineRevealText, useLineReveal } from "./LineReveal";
import { SubShell, wrap } from "./SubShell";

/** 회사 소개: 큰 소개 문장 + 아래 2열 사업 목록 */
export function AboutPage() {
  const { t } = useLanguage();
  const title = t(about.title);
  const reveal = useLineReveal(title);
  const groups = [
    { title: t(nav.brand), links: about.brandLinks },
    { title: t(nav.tech), links: about.techLinks },
  ];

  return (
    <SubShell current="about">
      <div className={cx(wrap, "pt-[clamp(40px,14vh,156px)] pb-[clamp(24px,5vh,64px)] max-pc:pt-12 max-pc:pb-16")}>
        <h1 className="relative text-about leading-[1.48] font-semibold tracking-tight text-white max-pc:text-2xl max-pc:leading-normal max-pc:[&_br]:hidden">
          <LineRevealText text={title} reveal={reveal} />
        </h1>
        {/* 사업 목록: 제목이 다 올라온 뒤 한 덩어리로 올라옴 */}
        <div
          className={cx(
            "mt-[clamp(48px,14.5vh,160px)] grid grid-cols-[313px_auto] max-pc:mt-12 max-pc:grid-cols-2 max-pc:gap-x-4",
            "motion-reduce:translate-none motion-reduce:opacity-100 motion-reduce:transition-none",
            reveal.shown ? "translate-y-0 opacity-100 [transition:translate_1s_var(--ease-soft),opacity_.8s_ease]" : "translate-y-7 opacity-0",
          )}
          style={{ transitionDelay: reveal.afterDelay }}
        >
          {groups.map((g) => (
            <section key={g.title}>
              <h2 className="text-sm leading-[1.4] font-normal text-white">{g.title}</h2>
              <ul className="mt-[clamp(12px,2vh,22px)] list-none">
                {g.links.map((l) => (
                  <li key={l.name} className="not-first:mt-[clamp(8px,1.3vh,14px)]">
                    <a
                      href={l.url}
                      target="_blank"
                      rel="noopener"
                      className="group inline-flex items-center gap-2 text-[clamp(16px,.94vw,18px)] leading-[1.15] font-semibold tracking-heading text-gray-400 transition-colors duration-250 hover:text-white focus-visible:text-white max-pc:text-base max-pc:whitespace-nowrap"
                    >
                      <span className="relative after:absolute after:inset-x-0 after:-bottom-0.75 after:h-0.5 after:origin-right after:scale-x-0 after:bg-current after:transition-transform after:duration-400 after:ease-swift group-hover:after:origin-left group-hover:after:scale-x-100 group-focus-visible:after:origin-left group-focus-visible:after:scale-x-100">
                        {l.name}
                      </span>
                      <ExtIcon
                        size={14}
                        strokeWidth={2}
                        className={cx(
                          "-translate-x-1 translate-y-1 opacity-0 transition-[opacity,translate] duration-350 ease-soft group-hover:translate-0 group-hover:opacity-100 group-focus-visible:translate-0 group-focus-visible:opacity-100",
                          "max-pc:size-3.25 max-pc:translate-0 max-pc:text-gray-500 max-pc:opacity-100",
                        )}
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </SubShell>
  );
}
