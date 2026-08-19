"use client";

import Image from "next/image";
import { useLanguage } from "./LanguageProvider";
import { footer, nav } from "@/lib/i18n";
import { T } from "./T";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-[#111] text-white px-[var(--edge)] pt-[70px] pb-[34px]">
      <div className="flex justify-between gap-[60px] items-start max-[1100px]:grid">
        <div>
          <Image
            src="/kid-a-logo.svg"
            alt="Kid A"
            width={104}
            height={44}
            className="w-[104px] invert mix-blend-screen"
          />
          <p className="max-w-[340px] text-[#898989] mt-4">
            <T copy={footer.desc} />
          </p>
        </div>
        <div className="text-right max-[1100px]:text-left">
          <span className="block text-[#777]">
            <T copy={footer.inquiry} />
          </span>
          <a href="mailto:creative@kid-a.co.kr" className="block font-h5-sb-24">
            creative@kid-a.co.kr
          </a>
          <a
            href="#contact"
            className="press inline-flex mt-4 px-5 py-2 border border-white rounded-full font-h6-b-16"
          >
            <T copy={footer.contactCta} />
          </a>
        </div>
      </div>

      <div className="mt-[30px] grid grid-cols-[130px_repeat(5,1fr)] max-[1100px]:grid-cols-1 border border-[#373737]">
        <span className="min-h-[66px] flex items-center px-[18px] py-[14px] border-r border-[#373737] max-[1100px]:col-span-full max-[1100px]:border-r-0 max-[1100px]:border-b max-[1100px]:border-[#373737]">
          {footer.sitesLabel}
        </span>
        {footer.sites.map((site, idx) => (
          <a
            key={site.href}
            href={site.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`min-h-[66px] flex items-center justify-between gap-3 px-[18px] py-[14px] border-r border-[#373737] last:border-r-0 max-[1100px]:border-r-0 max-[1100px]:border-b max-[1100px]:border-[#373737] ${
              idx === footer.sites.length - 1 ? "max-[1100px]:border-b-0" : ""
            }`}
          >
            <Image
              src={site.logo}
              alt={site.name}
              width={site.w}
              height={site.h}
              className={site.invert ? "invert" : ""}
              style={{ height: "auto", maxHeight: 34, width: "auto" }}
            />
            <i className="color-point not-italic">↗</i>
          </a>
        ))}
      </div>

      <div className="mt-4 text-[#b3b3b3] font-b3-r-14">
        <b>키드에이 주식회사</b>{"　|　"}대표 최광수{"　|　"}사업자등록번호 786-86-03838
        <br />
        통신판매업 신고 제 2026-서울강동-0037호
        <br />
        서울특별시 강동구 강동대로53길 22, 두울빌딩 401호
        <br />
        개인정보보호책임자 길병준{"　|　"}070-5222-2335{"　|　"}admin@kid-a.co.kr
      </div>

      <div className="mt-4 pt-[14px] border-t border-[#353535] flex justify-between text-[#666] max-[1100px]:grid max-[1100px]:gap-3">
        <span>Copyright © 2026 KID A. All Rights Reserved.</span>
        <nav className="flex gap-6 max-[1100px]:flex-wrap">
          <a href="#company">{t(nav.company)}</a>
          <a href="#services">{t(nav.services)}</a>
          <a href="#top">
            <T copy={footer.toTop} />
          </a>
        </nav>
      </div>
    </footer>
  );
}
