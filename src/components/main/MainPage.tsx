"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { brandSlides, nav, techChapters } from "@/lib/content";
import { cx, extIconGroup, underlineGroup, underlineSelf } from "@/lib/cx";
import { useLanguage } from "@/components/common/LanguageProvider";
import { LangSelect } from "@/components/common/LangSelect";
import { MenuButton, MobileMenu } from "@/components/common/MobileMenu";
import { RollText } from "@/components/common/Roll";
import { Lines } from "@/components/common/Lines";
import { ExtIcon } from "@/components/common/icons";
import { DitherBackground } from "./DitherBackground";

const TEXT_SWAP_MS = 320; // 브랜드 슬라이드 글자 교체 타이밍
const TECH_INTRO_MS = 1600; // 챕터 전환 시 로고만 보이는 시간
const TECH_ENTER_MS = 1700; // 테크 솔루션 첫 진입 시 로고만 보이는 시간

/**
 * 영상 진행률을 매 프레임 부드럽게 계산한다.
 * video.currentTime 은 초당 몇 번만 갱신돼서 그대로 쓰면 계단처럼 끊긴다.
 * 자체 시계를 프레임마다 흘리고, 실제 currentTime 과의 차이만 천천히 보정한다(뒤로 가지 않음).
 */
function createSmoothProgress() {
  let video: HTMLVideoElement | null = null;
  let est = 0;
  let lastNow = 0;
  return (v: HTMLVideoElement | null | undefined, now: number) => {
    if (!v?.duration) return 0;
    const dt = lastNow ? Math.min(0.1, (now - lastNow) / 1000) : 0;
    lastNow = now;
    const actual = v.currentTime;
    const playing = !v.paused && !v.ended && v.readyState > 2;
    if (v !== video || !playing || Math.abs(actual - est) > 0.3) {
      video = v;
      est = actual; // 영상 전환·탐색·정지·큰 오차는 바로 맞춤
    } else {
      const next = est + dt * v.playbackRate;
      est = Math.max(est, next + (actual - next) * 0.08);
    }
    return Math.min(1, Math.max(0, est / v.duration));
  };
}

/** 테크 솔루션 화면에서 숨기는 요소 공통 */
const hideInTech = (tech: boolean) => (tech ? "pointer-events-none invisible opacity-0" : "visible");

export function MainPage() {
  const { t } = useLanguage();

  /* ───────── 화면 상태 ───────── */
  const [tech, setTechState] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  /* ───────── 브랜드 운영: 영상 슬라이드 ───────── */
  const vids = useRef<(HTMLVideoElement | null)[]>([]);
  const indFills = useRef<(HTMLElement | null)[]>([]);
  const curRef = useRef(0);
  const [cur, setCur] = useState(0); // 보이는 영상
  const [shown, setShown] = useState(0); // 보이는 글자 (영상보다 살짝 늦게 바뀜)
  const [textOut, setTextOut] = useState(false);
  const textTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const go = useCallback((target: number) => {
    const n = (target + brandSlides.length) % brandSlides.length;
    const prev = curRef.current;
    if (n === prev) return;
    const pv = vids.current[prev];
    setTimeout(() => {
      if (curRef.current !== prev) pv?.pause();
    }, 900);
    const pf = indFills.current[prev];
    if (pf) pf.style.transform = "translate3d(-100%,0,0)";

    curRef.current = n;
    const v = vids.current[n];
    if (v) {
      v.currentTime = 0;
      v.play().catch(() => {});
    }
    setCur(n);
    setTextOut(true);
    clearTimeout(textTimer.current);
    textTimer.current = setTimeout(() => {
      setShown(n);
      setTextOut(false);
    }, TEXT_SWAP_MS);
  }, []);

  // 진행 막대
  useEffect(() => {
    let id = 0;
    const progress = createSmoothProgress();
    const tick = (now: number) => {
      const v = vids.current[curRef.current];
      const f = indFills.current[curRef.current];
      if (v?.duration && f) f.style.transform = `translate3d(${(progress(v, now) - 1) * 100}%,0,0)`;
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    vids.current[0]?.play().catch(() => {});
    return () => cancelAnimationFrame(id);
  }, []);

  /* ───────── 테크 솔루션: 챕터 ───────── */
  const tvids = useRef<(HTMLVideoElement | null)[]>([]);
  const tindFills = useRef<(HTMLElement | null)[]>([]);
  const tdotsRef = useRef<HTMLDivElement>(null);
  const techRef = useRef(false);
  const chRef = useRef(0);
  const [ch, setChState] = useState(0); // 표시 중인 챕터 (로고·인디케이터)
  const [shownCh, setShownCh] = useState(0); // 카드 영상·글
  const playRef = useRef(false);
  const [stage, setStage] = useState({ intro: false, play: false });
  const tTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const setStageBoth = (intro: boolean, play: boolean) => {
    playRef.current = play;
    setStage({ intro, play });
  };
  const pauseAllTech = () => tvids.current.forEach((v) => v?.pause());

  const mark = (n: number) => {
    chRef.current = n;
    setChState(n);
    tindFills.current.forEach((f) => f?.style.setProperty("--p", "0"));
  };

  const reveal = useCallback(() => {
    const n = chRef.current;
    setShownCh(n);
    setStageBoth(true, true);
    const v = tvids.current[n];
    if (v) {
      try {
        v.currentTime = 0;
      } catch {}
      v.play().catch(() => {});
    }
  }, []);

  const setCh = useCallback(
    (n: number) => {
      clearTimeout(tTimer.current);
      pauseAllTech();
      mark(n);
      setStageBoth(true, false);
      tTimer.current = setTimeout(reveal, TECH_INTRO_MS);
    },
    [reveal],
  );

  const goCh = useCallback(
    (k: number) => {
      if (k < 0 || k >= techChapters.length || k === chRef.current) return;
      setCh(k);
    },
    [setCh],
  );

  const enterTech = useCallback(() => {
    clearTimeout(tTimer.current);
    setStageBoth(false, false);
    pauseAllTech();
    mark(0);
    setShownCh(0);
    requestAnimationFrame(() => {
      setStageBoth(true, false);
      tTimer.current = setTimeout(reveal, TECH_ENTER_MS);
    });
  }, [reveal]);

  const setTech = useCallback(
    (on: boolean) => {
      if (on === techRef.current) return;
      techRef.current = on;
      setTechState(on);
      if (on) {
        vids.current.forEach((v) => v?.pause());
        enterTech();
      } else {
        clearTimeout(tTimer.current);
        setStageBoth(false, false);
        pauseAllTech();
        vids.current[curRef.current]?.play().catch(() => {});
      }
    },
    [enterTech],
  );

  // 테크 진행 막대
  useEffect(() => {
    let id = 0;
    const progress = createSmoothProgress();
    const tick = (now: number) => {
      if (playRef.current) {
        const v = tvids.current[chRef.current];
        const pr = progress(v, now);
        tindFills.current[chRef.current]?.style.setProperty("--p", pr.toFixed(4));
        tdotsRef.current?.setAttribute("aria-valuenow", String(Math.round(pr * 100)));
      }
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(id);
      clearTimeout(tTimer.current);
      clearTimeout(textTimer.current);
    };
  }, []);

  // 회사 소개 페이지의 '테크 솔루션' 메뉴로 들어오면(#tech) 테크 솔루션 화면으로 시작
  useEffect(() => {
    if (location.hash === "#tech") setTech(true);
  }, [setTech]);

  const onTechIndClick = (k: number, e: React.MouseEvent<HTMLButtonElement>) => {
    if (k !== chRef.current) return goCh(k);
    if (!playRef.current) reveal();
    const r = e.currentTarget.getBoundingClientRect();
    const f = r.width > r.height ? (e.clientX - r.left) / r.width : (e.clientY - r.top) / r.height;
    const v = tvids.current[k];
    if (v?.duration) {
      v.currentTime = f * v.duration;
      v.play().catch(() => {});
    }
  };

  /* ───────── 로고: 어디서든 브랜드 운영 첫 화면으로 ───────── */
  const onLogoClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setMenuOpen(false);
    setLangOpen(false);
    setTech(false);
    if (curRef.current !== 0) go(0);
    else {
      const v = vids.current[0];
      if (v) {
        v.currentTime = 0;
        v.play().catch(() => {});
      }
    }
    if (location.hash) history.replaceState(null, "", location.pathname + location.search);
    scrollTo({ top: 0, behavior: "smooth" });
  };

  /* ───────── 모바일: 좌우로 밀어서 이동 ───────── */
  const touch = useRef({ x: 0, y: 0, t: 0 });
  const onTouchStart = (e: React.TouchEvent) => {
    const p = e.touches[0];
    touch.current = { x: p.clientX, y: p.clientY, t: Date.now() };
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    const p = e.changedTouches[0];
    const dx = p.clientX - touch.current.x;
    const dy = p.clientY - touch.current.y;
    if (Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy) * 1.3 || Date.now() - touch.current.t > 800) return;
    const d = dx < 0 ? 1 : -1;
    if (techRef.current) goCh(chRef.current + d);
    else go(curRef.current + d);
  };

  const slide = brandSlides[shown];
  const dark = brandSlides[cur].tone === "dark"; // 영상 위 글자를 흰색으로
  const tabs = [nav.brand, nav.tech];

  return (
    <>
      {/* ───────── 헤더 ───────── */}
      <header
        className={cx(
          "relative z-10 flex h-17.5 items-center justify-between border-b px-15 transition-[background-color,border-color,color] duration-350",
          "max-pc:h-14 max-pc:px-5",
          tech ? "border-night bg-night text-white" : "border-line bg-white",
        )}
      >
        <Link className="relative -mt-1 -ml-2.5 block [view-transition-name:site-logo] max-pc:-mt-0.75 max-pc:-ml-2" href="/" aria-label="Kid A" onClick={onLogoClick}>
          <Image
            className={cx("block h-14.5 w-28.75 transition-opacity duration-350 max-pc:h-11.5 max-pc:w-23", tech && "opacity-0")}
            src="/brand/kida-logo-black.png"
            width={115}
            height={58}
            priority
            alt="Kid A"
          />
          <Image
            className={cx(
              "absolute top-1.25 left-2.5 h-11 w-22.25 transition-opacity duration-350 max-pc:top-1 max-pc:left-2 max-pc:h-8.75 max-pc:w-17.75",
              tech ? "opacity-100" : "opacity-0",
            )}
            src="/brand/kida-logo-white.png"
            width={89}
            height={44}
            alt=""
          />
        </Link>

        {/* 브랜드 운영 / 테크 솔루션 탭 (모바일: 헤더 아래 한 줄) */}
        <nav
          className={cx(
            "absolute top-1/2 left-1/2 -translate-1/2",
            "max-pc:inset-x-0 max-pc:top-14 max-pc:flex max-pc:h-11 max-pc:translate-0 max-pc:items-center max-pc:justify-center max-pc:border-b max-pc:transition-[background-color,border-color] max-pc:duration-350",
            tech ? "max-pc:border-line-dark max-pc:bg-night" : "max-pc:border-line max-pc:bg-white",
          )}
        >
          <div className="flex gap-7">
            {tabs.map((label, i) => {
              const on = (i === 1) === tech;
              return (
                <button
                  key={i}
                  aria-label={t(label)}
                  onClick={() => setTech(i === 1)}
                  className={cx(
                    "group py-1.5 text-label font-semibold tracking-normal transition-colors duration-350 max-pc:text-sm",
                    tech
                      ? on ? "text-white" : "text-gray-600 hover:text-white"
                      : on ? "text-ink" : "text-gray-400 hover:text-ink",
                  )}
                >
                  <RollText text={t(label)} />
                </button>
              );
            })}
          </div>
        </nav>

        <nav className="flex items-center gap-6.25 text-label font-medium max-pc:gap-3.5 max-pc:text-sm">
          <LangSelect
            open={langOpen}
            onOpenChange={setLangOpen}
            darkMenu={tech}
            className={tech ? "text-white" : "text-ink"}
          />
          <Link className={cx(underlineSelf, "py-1 max-pc:hidden")} href="/about">{t(nav.about)}</Link>
          <Link className={cx(underlineSelf, "py-1 max-pc:hidden")} href="/contact">{t(nav.contact)}</Link>
          <MenuButton open={menuOpen} onToggle={() => setMenuOpen((o) => !o)} />
        </nav>
      </header>

      <MobileMenu
        open={menuOpen}
        onClose={closeMenu}
        dark={tech}
        dimInactive={false}
        items={[
          { href: "/about", label: t(nav.about) },
          { href: "/contact", label: t(nav.contact) },
        ]}
      />

      {/* ───────── 히어로 ───────── */}
      <section
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        className={cx(
          "relative h-[calc(100vh-70px)] min-h-160 overflow-hidden transition-[background-color] duration-500",
          "max-pc:mt-11 max-pc:h-[calc(100svh-100px)] max-pc:min-h-130",
          tech ? "bg-black" : "bg-fog",
        )}
      >
        {/* 브랜드 영상 */}
        {brandSlides.map((s, i) => (
          <video
            key={s.key}
            ref={(el) => { vids.current[i] = el; }}
            className={cx(
              "absolute inset-0 size-full object-cover transition-[opacity,visibility]",
              tech ? "pointer-events-none invisible opacity-0 duration-450" : cx("duration-900", i === cur ? "opacity-100" : "opacity-0"),
            )}
            muted
            playsInline
            preload={i === 0 ? "auto" : "metadata"}
            poster={s.poster}
            src={s.video}
            onEnded={() => {
              if (i === curRef.current && !techRef.current) go(i + 1);
            }}
          />
        ))}
        <div
          className={cx(
            "pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0)_45%,rgba(255,255,255,.28)_78%,rgba(255,255,255,.4)_100%)] transition-opacity duration-900",
            dark || tech ? "opacity-0" : "opacity-100",
          )}
        />
        <div
          className={cx(
            "pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0)_38%,rgba(0,0,0,.3)_68%,rgba(0,0,0,.58)_100%)] transition-opacity duration-900",
            dark && !tech ? "opacity-100" : "opacity-0",
          )}
        />

        {/* 브랜드 글·컨트롤 */}
        <div
          className={cx(
            "absolute bottom-27 left-15 z-2 transition-[opacity,visibility] duration-450",
            "max-pc:right-5 max-pc:bottom-22 max-pc:left-5 mo-short:bottom-19",
            hideInTech(tech),
          )}
        >
          <div className={cx("transition-[opacity,translate] duration-350", textOut && "translate-y-2.5 opacity-0")}>
            <p
              className={cx(
                "mb-2.5 text-display leading-[1.2] font-bold tracking-body transition-colors duration-600 max-pc:mb-2 max-pc:text-[28px]",
                dark ? "text-white" : "text-ink",
              )}
            >
              {slide.eyebrow}
            </p>
            <h1
              className={cx(
                "text-hero-lead leading-[1.4] font-normal tracking-body transition-colors duration-600 max-pc:text-label",
                dark ? "text-white/92" : "text-ink",
              )}
            >
              {t(slide.title)}
            </h1>
          </div>
          <a
            href={slide.url}
            target="_blank"
            rel="noopener"
            className={cx(
              "group mt-[clamp(16px,1.042vw,20px)] inline-flex items-center gap-1.5 text-link font-normal tracking-body text-white transition-[opacity,translate] duration-350",
              "max-pc:mt-3.5 max-pc:text-label",
              textOut && "translate-y-2.5 opacity-0",
            )}
          >
            <span className={cx(underlineGroup, "py-0.5")}>{t(slide.cta)}</span>
            <ExtIcon className={extIconGroup} />
          </a>

          <div className="mt-11 flex items-center gap-5.5 max-pc:mt-6.5 max-pc:gap-4.5 mo-short:mt-5">
            <div className="flex items-center">
              {brandSlides.map((s, i) => {
                const on = i === cur;
                return (
                  <button
                    key={s.key}
                    aria-label={`${i + 1}번 슬라이드`}
                    onClick={() => go(i)}
                    className={cx(
                      "relative ml-2.25 h-1.75 shrink-0 overflow-hidden rounded-sm p-0 transition-[width,background-color] duration-450 ease-std first:ml-0 max-pc:ml-2",
                      on ? "w-16 cursor-default bg-white/50 max-pc:w-12" : "w-1.75 bg-white/55",
                    )}
                  >
                    <i ref={(el) => { indFills.current[i] = el; }} className="absolute inset-0 rounded-sm bg-white will-change-transform" style={{ transform: "translate3d(-100%,0,0)" }} />
                  </button>
                );
              })}
            </div>
            <div className="flex gap-1.5">
              {[
                { label: "이전", d: "M8 1.5 2 8l6 6.5", n: -1 },
                { label: "다음", d: "M2 1.5 8 8l-6 6.5", n: 1 },
              ].map((a) => (
                <button
                  key={a.label}
                  aria-label={a.label}
                  onClick={() => go(curRef.current + a.n)}
                  className="grid size-5.5 place-items-center rounded-full text-white/75 transition-colors duration-200 hover:text-white"
                >
                  <svg width="8" height="13" viewBox="0 0 10 16" fill="none" stroke="currentColor" strokeWidth="1.8"><path d={a.d} /></svg>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 하단 로고 띠: 지금 브랜드 = 사이트 링크(↗), 나머지 = 그 슬라이드로 이동 */}
        <div
          className={cx(
            "absolute inset-x-0 bottom-0 z-2 h-17.5 backdrop-blur-[14px] backdrop-saturate-[1.1] transition-[background-color,opacity,visibility] duration-600 max-pc:h-14",
            dark ? "bg-black/30" : "bg-white/42",
            hideInTech(tech),
          )}
        >
          <ul className="relative -left-3.5 mx-auto grid h-full max-w-355 grid-cols-4 items-center justify-items-center max-pc:left-0 max-pc:px-1.5">
            {brandSlides.map((s, i) => {
              const on = i === cur;
              return (
                <li key={s.key} className={cx("transition-opacity duration-600", on ? "opacity-100" : "opacity-28 hover:opacity-75")}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener"
                    onClick={(e) => {
                      if (i !== curRef.current) {
                        e.preventDefault();
                        go(i);
                      }
                    }}
                    className={cx(
                      "group relative block rounded-[10px] px-3.5 py-2 transition-transform duration-250 hover:-translate-y-0.5 max-pc:px-2 max-pc:py-1.5",
                      !on && "active:scale-96",
                    )}
                  >
                    <Image
                      src={s.logo.src}
                      width={s.logo.w}
                      height={s.logo.h}
                      alt={s.logo.alt}
                      className={cx(
                        "block transition-[filter] duration-600 max-pc:h-auto max-pc:max-h-6.75 max-pc:w-auto max-pc:max-w-17.5",
                        dark && "[filter:brightness(0)_invert(1)_opacity(.9)]",
                      )}
                    />
                    {on && (
                      <ExtIcon
                        size={10}
                        strokeWidth={2.6}
                        className={cx(
                          "absolute top-1 right-0 -translate-x-0.75 translate-y-0.75 opacity-0 transition-[opacity,translate] duration-250 group-hover:translate-0 group-hover:opacity-80 max-pc:hidden",
                          dark ? "text-white" : "text-ink",
                        )}
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        {/* ───────── 테크 솔루션 ───────── */}
        <div
          aria-label={t(nav.tech)}
          className={cx(
            "absolute inset-0 z-1 overflow-hidden bg-[radial-gradient(ellipse_70%_65%_at_60%_47%,#141416_0%,#0b0b0c_55%,#060606_100%)] transition-[opacity,visibility] duration-500",
            "max-pc:flex max-pc:flex-col max-pc:justify-center-safe max-pc:px-[max(20px,calc(50%-320px))] max-pc:pt-6 max-pc:pb-20 mo-short:pt-3.5 mo-short:pb-17",
            tech ? "visible opacity-100" : "invisible opacity-0",
          )}
        >
          <DitherBackground active={tech} />

          {/* 챕터 시작 때 가운데 뜨는 큰 로고 */}
          {techChapters.map((c, k) => {
            const on = k === ch && stage.intro;
            return (
              <Image
                key={c.key}
                src={c.intro.src}
                width={c.intro.w}
                height={c.intro.h}
                alt={c.name}
                className={cx(
                  "absolute top-[47.6%] left-1/2 -translate-x-1/2 [transition:opacity_.7s_ease,translate_1s_var(--ease-soft),scale_1s_var(--ease-soft)] max-pc:top-[46%]",
                  c.intro.cls === "lq" ? "w-82.5 max-w-[30%] max-pc:max-w-[40%]" : c.intro.cls === "nv" ? "w-100 max-w-[34%] max-pc:max-w-[46%]" : "w-121.25 max-w-[42%] max-pc:max-w-[56%]",
                  on && stage.play
                    ? "-translate-y-[58%] scale-98 opacity-0"
                    : on
                      ? "-translate-y-1/2 scale-100 opacity-100"
                      : "-translate-y-1/2 scale-95 opacity-0",
                )}
              />
            );
          })}

          {/* 글 */}
          <div
            className={cx(
              "absolute top-[45%] left-[11%] z-3 grid w-[22%] min-w-80 [transition:opacity_.7s_ease_.15s,translate_.9s_var(--ease-soft)_.15s]",
              "max-pc:relative max-pc:top-auto max-pc:left-auto max-pc:order-1 max-pc:w-auto max-pc:min-w-0",
              stage.play
                ? "translate-x-0 -translate-y-1/2 opacity-100 max-pc:translate-y-0"
                : "-translate-x-6 -translate-y-1/2 opacity-0 max-pc:translate-x-0 max-pc:translate-y-3",
            )}
          >
            {techChapters.map((c, k) => {
              const on = k === shownCh;
              return (
                <div
                  key={c.key}
                  className={cx(
                    "[grid-area:1/1]",
                    on
                      ? "pointer-events-auto translate-y-0 opacity-100 [transition:opacity_.45s_ease_.12s,translate_.6s_var(--ease-soft)_.12s]"
                      : "pointer-events-none translate-y-3 opacity-0 [transition:opacity_.45s_ease,translate_.6s_var(--ease-soft)]",
                  )}
                >
                  <p className="text-display leading-[1.2] font-bold tracking-body text-white max-pc:text-2xl">{c.name}</p>
                  <h1 className="mt-3 text-display-sub leading-[1.42] font-medium tracking-heading text-white/92 max-pc:mt-2 max-pc:text-body-lg mo-short:text-base">
                    <Lines text={t(c.title)} />
                  </h1>
                  <p className="mt-5.5 text-desc leading-[1.4] font-medium tracking-body break-keep text-white/86 max-pc:mt-3 max-pc:text-sm max-pc:leading-normal max-pc:[&_br]:hidden mo-short:mt-2 mo-short:text-caption">
                    <Lines text={t(c.desc)} />
                  </p>
                  <a
                    href={c.url}
                    target="_blank"
                    rel="noopener"
                    className="group mt-[clamp(18px,1.25vw,24px)] inline-flex items-center gap-1.5 text-link font-normal tracking-body text-white max-pc:mt-3.5 max-pc:text-label mo-short:mt-2.5"
                  >
                    <span className={cx(underlineGroup, "py-0.5")}>{t(c.cta)}</span>
                    <ExtIcon className={extIconGroup} />
                  </a>
                </div>
              );
            })}
          </div>

          {/* 화면 카드 */}
          <div
            className={cx(
              "absolute top-[45.3%] left-[34.3%] aspect-1366/954 h-[min(calc(55.1vw*954/1366),72%)] w-auto overflow-hidden rounded-[28px] bg-white shadow-card [transition:opacity_.8s_ease,translate_1.1s_var(--ease-soft)]",
              "max-pc:relative max-pc:top-auto max-pc:left-auto max-pc:order-2 max-pc:mt-6 max-pc:h-auto max-pc:w-full max-pc:flex-none max-pc:rounded-2xl max-pc:shadow-card-mobile mo-short:mt-3.5",
              stage.play
                ? "translate-x-0 -translate-y-1/2 opacity-100 max-pc:translate-y-0"
                : "translate-x-15 -translate-y-1/2 opacity-0 max-pc:translate-x-0 max-pc:translate-y-6",
            )}
          >
            {techChapters.map((c, k) => (
              <video
                key={c.key}
                ref={(el) => { tvids.current[k] = el; }}
                className={cx(
                  "absolute inset-0 block size-full object-cover object-top-left transition-opacity duration-550",
                  k === shownCh ? "opacity-100" : "opacity-0",
                )}
                muted
                playsInline
                preload="metadata"
                poster={c.poster}
                src={c.video}
                onEnded={() => {
                  if (k === chRef.current && techRef.current) setCh((k + 1) % techChapters.length);
                }}
              />
            ))}
          </div>

          {/* 왼쪽 진행 표시 (모바일: 카드 아래 가로) */}
          <div
            className={cx(
              "absolute top-[45%] left-15 z-3 flex -translate-y-1/2 flex-col items-center gap-3.5",
              "max-pc:relative max-pc:top-auto max-pc:left-auto max-pc:order-3 max-pc:mt-5.5 max-pc:translate-y-0 max-pc:flex-row max-pc:gap-4.5 max-pc:self-start mo-short:mt-3.5",
            )}
          >
            <TechArrow dir="up" disabled={ch <= 0} label="이전 서비스" onClick={() => goCh(chRef.current - 1)} />
            <div
              ref={tdotsRef}
              role="progressbar"
              aria-label="영상 진행"
              className="relative flex flex-col items-center gap-2.25 max-pc:order-first max-pc:flex-row"
            >
              {techChapters.map((c, k) => {
                const on = k === ch;
                return (
                  <button
                    key={c.key}
                    aria-label={c.name}
                    onClick={(e) => onTechIndClick(k, e)}
                    className={cx(
                      "relative block w-1.75 shrink-0 overflow-hidden rounded-sm p-0 transition-[height,width,background-color] duration-450 ease-std",
                      on
                        ? "h-16 bg-white/50 max-pc:h-1.75 max-pc:w-12"
                        : "h-1.75 bg-white/55 hover:bg-white/80",
                    )}
                  >
                    <i
                      ref={(el) => { tindFills.current[k] = el; }}
                      className="absolute inset-0 rounded-sm bg-white will-change-transform transform-[translate3d(0,calc((var(--p,0)-1)*100%),0)] max-pc:transform-[translate3d(calc((var(--p,0)-1)*100%),0,0)]"
                    />
                  </button>
                );
              })}
            </div>
            <TechArrow dir="down" disabled={ch >= techChapters.length - 1} label="다음 서비스" onClick={() => goCh(chRef.current + 1)} />
          </div>
        </div>

        {/* 테크 솔루션 하단 로고 띠 */}
        <div
          aria-label={t(nav.tech)}
          className={cx(
            "absolute inset-x-0 bottom-0 z-2 h-17.5 bg-black/30 backdrop-blur-[14px] backdrop-saturate-[1.1] transition-[opacity,visibility] duration-450 max-pc:h-14",
            tech ? "visible opacity-100" : "pointer-events-none invisible opacity-0",
          )}
        >
          <ul className="relative mx-auto grid h-full max-w-402 grid-cols-3 items-center justify-items-center max-pc:px-1.5">
            {techChapters.map((c, k) => {
              const on = k === ch;
              return (
                <li
                  key={c.key}
                  className={cx("cursor-pointer transition-opacity duration-400", on ? "opacity-100" : "opacity-32 hover:opacity-70")}
                >
                  <a
                    href={c.url}
                    target="_blank"
                    rel="noopener"
                    onClick={(e) => {
                      if (k !== chRef.current) {
                        e.preventDefault();
                        goCh(k);
                      }
                    }}
                    className={cx(
                      "group relative block rounded-[10px] px-3.5 py-2 transition-transform duration-250 hover:-translate-y-0.5 max-pc:px-2 max-pc:py-1.5",
                      !on && "active:scale-96",
                    )}
                  >
                    <Image
                      src={c.band.src}
                      width={c.band.w}
                      height={c.band.h}
                      alt={c.name}
                      className="block max-pc:h-auto max-pc:max-h-3.75 max-pc:w-auto max-pc:max-w-21"
                    />
                    {on && (
                      <ExtIcon
                        size={10}
                        strokeWidth={2.6}
                        className="absolute top-1 right-0 -translate-x-0.75 translate-y-0.75 text-white opacity-0 transition-[opacity,translate] duration-250 group-hover:translate-0 group-hover:opacity-80 max-pc:hidden"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </>
  );
}

/** 테크 솔루션 위/아래 화살표 (모바일에선 좌/우로 돌아감) */
function TechArrow({
  dir,
  disabled,
  label,
  onClick,
}: {
  dir: "up" | "down";
  disabled: boolean;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className={cx(
        "grid size-5.5 place-items-center rounded-full text-white/75 transition-[opacity,scale,color] duration-200 hover:text-white active:scale-94",
        "disabled:pointer-events-none disabled:invisible disabled:opacity-0 max-pc:disabled:visible max-pc:disabled:opacity-30",
        "max-pc:[&_svg]:-rotate-90",
        dir === "up" && "max-pc:-mr-3",
      )}
    >
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d={dir === "up" ? "M6 15l6-6 6 6" : "M6 9l6 6 6-6"} />
      </svg>
    </button>
  );
}
