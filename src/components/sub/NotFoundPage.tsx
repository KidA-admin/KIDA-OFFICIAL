"use client";

import Link from "next/link";
import { notFound as copy } from "@/lib/content";
import { cx } from "@/lib/cx";
import { useLanguage } from "@/components/common/LanguageProvider";
import { Lines } from "@/components/common/Lines";
import { ChevronRight } from "@/components/common/icons";
import { SubShell, wrap } from "./SubShell";

/** 404: 큰 404 + 안내 문장 + 메인·문의하기 버튼 (회사 소개와 같은 검정 화면) */
export function NotFoundPage() {
  const { t } = useLanguage();

  return (
    <SubShell>
      <div className={cx(wrap, "pt-[clamp(40px,14vh,156px)] pb-[clamp(24px,5vh,64px)] max-pc:pt-12 max-pc:pb-16")}>
        <p className="text-sm font-medium tracking-body text-gray-500">404</p>
        <h1 className="mt-4 text-about leading-[1.48] font-semibold tracking-tight text-white max-pc:mt-3 max-pc:text-2xl max-pc:leading-normal max-pc:[&_br]:hidden">
          <Lines text={t(copy.title)} />
        </h1>
        <p className="mt-5 text-body-lg leading-[1.6] tracking-body text-gray-400 max-pc:mt-4 max-pc:text-base">
          <Lines text={t(copy.body)} />
        </p>

        <div className="mt-[clamp(40px,8vh,88px)] flex flex-wrap gap-3 max-pc:mt-10">
          <Link
            href="/"
            className="flex h-14 items-center justify-center rounded-xl bg-white px-7 text-base font-semibold text-night transition-[opacity,scale] duration-200 hover:opacity-88 active:scale-99 max-pc:flex-1"
          >
            {t(copy.home)}
          </Link>
          <Link
            href="/contact"
            className="group flex h-14 items-center justify-center gap-1 rounded-xl border border-white/16 px-7 text-base font-semibold text-white transition-[border-color,background-color] duration-200 hover:border-white/30 hover:bg-white/6 max-pc:flex-1"
          >
            {t(copy.contact)}
            <ChevronRight />
          </Link>
        </div>
      </div>
    </SubShell>
  );
}
