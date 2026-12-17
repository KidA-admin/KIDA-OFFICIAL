"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { company, nav } from "@/lib/content";
import { cx, underlineOn, underlineSelf } from "@/lib/cx";
import { useLanguage } from "@/components/common/LanguageProvider";
import { LangSelect } from "@/components/common/LangSelect";
import { MenuButton, MobileMenu } from "@/components/common/MobileMenu";
import { RollText } from "@/components/common/Roll";
import { FIT_FOOTER_ID, FIT_ID, fitZoom } from "@/lib/fit";
import { PrivacyModal } from "./PrivacyModal";

/** 이 문서에서 SubShell 이 이미 한 번 떴는지. 두 번째부터는 페이지 안 이동(회사 소개 ↔ 문의하기)이다 */
let shellMounted = false;

/** 서브 페이지 본문 폭 */
export const wrap = "mx-auto w-[min(1193px,calc(100%-120px))] max-pc:w-[calc(100%-40px)]";

/**
 * 회사 소개·문의하기 공통 틀: 검정 헤더, 푸터, 개인정보처리방침 모달.
 * 데스크톱에선 스크롤 없이 한 화면에 들어가도록, 넘치면 본문 전체를 비율대로 살짝 줄인다.
 */
export function SubShell({
  current,
  children,
}: {
  /** 현재 페이지 (헤더 밑줄 표시). 404 등은 생략 */
  current?: "about" | "contact";
  children: React.ReactNode;
}) {
  const { t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const fitRef = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLElement>(null);
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  // 회사 소개 ↔ 문의하기 이동: 헤더는 그대로 두고 본문만 0.3초 페이드인 (시안과 같은 속도).
  // 메인에서 새로 불러와 들어올 땐 브라우저 View Transition(globals.css)이 맡으므로 건너뛴다.
  const mainRef = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    if (shellMounted && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      mainRef.current?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, easing: "ease" });
    }
    shellMounted = true;
  }, []);

  // 데스크톱: 본문이 화면 높이보다 크면 전체를 비율대로 축소 (첫 화면은 레이아웃의 FIT_SCRIPT 가 먼저 맞춰 둔다)
  useLayoutEffect(() => {
    const fit = fitRef.current;
    if (!fit) return;
    const refit = () => fitZoom(fit, footerRef.current);
    // 폰트 로드·오류 문구 등으로 본문 높이가 바뀌어도 다시 맞춤 (같은 값이면 크기가 안 바뀌어 반복되지 않음)
    const ro = new ResizeObserver(refit);
    if (fit.firstElementChild) ro.observe(fit.firstElementChild);
    addEventListener("resize", refit);
    refit();
    return () => {
      ro.disconnect();
      removeEventListener("resize", refit);
    };
  }, []);

  // 모바일 등 스크롤되는 화면: 내려가면 헤더에 배경을 깔아 본문과 겹치지 않게
  useEffect(() => {
    const sc = () => setScrolled(scrollY > 4);
    addEventListener("scroll", sc, { passive: true });
    sc();
    return () => removeEventListener("scroll", sc);
  }, []);

  // 개인정보처리방침: [data-privacy] 링크 클릭 또는 주소 끝 #privacy 로 열림
  const openPrivacy = useCallback(() => {
    history.replaceState(null, "", "#privacy");
    setPrivacyOpen(true);
  }, []);
  const closePrivacy = useCallback(() => {
    setPrivacyOpen(false);
    if (location.hash === "#privacy") history.replaceState(null, "", location.pathname + location.search);
  }, []);
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest("[data-privacy]");
      if (!a) return;
      e.preventDefault();
      openPrivacy();
    };
    const chk = () => {
      if (location.hash === "#privacy") setPrivacyOpen(true);
    };
    document.addEventListener("click", onClick);
    addEventListener("hashchange", chk);
    chk();
    return () => {
      document.removeEventListener("click", onClick);
      removeEventListener("hashchange", chk);
    };
  }, [openPrivacy]);

  return (
    <>
      <header
        className={cx(
          "sticky top-0 z-10 flex h-17.5 flex-none items-center justify-between px-15 transition-[background-color] duration-250 max-pc:h-14 max-pc:px-5",
          scrolled ? "bg-night" : "bg-transparent",
        )}
      >
        <Link
          href="/"
          aria-label="Kid A 메인으로"
          className="relative -mt-1 -ml-2.5 block h-14.5 w-28.75 [view-transition-name:site-logo] max-pc:-mt-0.75 max-pc:-ml-2 max-pc:h-11.5 max-pc:w-23"
        >
          <Image
            src="/brand/kida-logo-white.png"
            width={89}
            height={44}
            priority
            alt="Kid A"
            className="absolute top-1.25 left-2.5 h-11 w-22.25 max-pc:top-1 max-pc:left-2 max-pc:h-8.75 max-pc:w-17.75"
          />
        </Link>
        {/* 브랜드 운영 / 테크 솔루션 탭 (모바일: 메인처럼 헤더 아래 한 줄로 고정) */}
        <nav
          aria-label="사업"
          className="absolute top-1/2 left-1/2 flex -translate-1/2 gap-7 max-pc:inset-x-0 max-pc:top-14 max-pc:h-11 max-pc:translate-0 max-pc:items-center max-pc:justify-center max-pc:border-b max-pc:border-line-dark max-pc:bg-night"
        >
          {[
            { href: "/", label: t(nav.brand) },
            { href: "/#tech", label: t(nav.tech) },
          ].map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-label={l.label}
              className="group py-1.5 text-label font-semibold tracking-normal text-gray-600 transition-colors duration-300 hover:text-white max-pc:text-sm"
            >
              <RollText text={l.label} />
            </Link>
          ))}
        </nav>
        <nav className="flex items-center gap-6.25 text-label font-medium max-pc:gap-3.5 max-pc:text-sm">
          <LangSelect open={langOpen} onOpenChange={setLangOpen} />
          {(["about", "contact"] as const).map((k) => (
            <Link
              key={k}
              href={`/${k}`}
              aria-current={k === current ? "page" : undefined}
              className={cx(k === current ? underlineOn : underlineSelf, "py-1 max-pc:hidden")}
            >
              {t(nav[k])}
            </Link>
          ))}
          <MenuButton open={menuOpen} onToggle={() => setMenuOpen((o) => !o)} />
        </nav>
      </header>

      <MobileMenu
        open={menuOpen}
        onClose={closeMenu}
        dark
        items={[
          { href: "/about", label: t(nav.about), current: current === "about" },
          { href: "/contact", label: t(nav.contact), current: current === "contact" },
        ]}
      />

      <div ref={fitRef} id={FIT_ID} suppressHydrationWarning className="flex flex-1 flex-col pc:min-h-0 max-pc:pt-11">
        <main ref={mainRef} className="flex-1 shrink-0">{children}</main>
        <footer ref={footerRef} id={FIT_FOOTER_ID} className="flex-none pb-24 max-pc:pb-[calc(40px+env(safe-area-inset-bottom))] pc:pb-[clamp(24px,8.7vh,96px)]">
          <div
            className={cx(
              wrap,
              "flex items-center justify-between gap-6 border-t border-line/50 pt-5 text-label",
              "max-pc:flex-col max-pc:items-start max-pc:gap-3 max-pc:pt-4.5 max-pc:text-caption",
            )}
          >
            <a href="#privacy" data-privacy className="relative font-normal text-white transition-opacity duration-250 hover:opacity-70">
              Privacy Policy
            </a>
            <p className="font-medium">{company.copyright}</p>
          </div>
        </footer>
      </div>

      <PrivacyModal open={privacyOpen} onClose={closePrivacy} />
    </>
  );
}
