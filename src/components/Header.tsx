"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useLanguage } from "./LanguageProvider";
import { nav } from "@/lib/i18n";
import { T } from "./T";

const links = [
  { href: "#company", copy: nav.company },
  { href: "#services", copy: nav.services },
  { href: "#contact", copy: nav.contact },
] as const;

export function Header() {
  const { lang, setLang } = useLanguage();
  const [active, setActive] = useState<string>("");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const ids = ["company", "services", "contact"];
    const nodes = ids
      .map((id) => document.getElementById(id))
      .filter((node): node is HTMLElement => node !== null);
    const onScroll = () => {
      let current = "";
      for (const section of nodes) {
        if (section.getBoundingClientRect().top < window.innerHeight * 0.35) {
          current = section.id;
        }
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("is-menu-open", menuOpen);
    return () => document.body.classList.remove("is-menu-open");
  }, [menuOpen]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-[1000] h-[var(--header-h)] border-b color-border-default bg-white/90 backdrop-blur-lg">
        <div className="flex h-full items-center justify-between px-[var(--edge)]">
          <a href="#top" aria-label="Kid A 첫 화면" className="flex items-center">
            <Image
              src="/kid-a-logo.svg"
              alt="Kid A"
              width={86}
              height={40}
              className="h-auto w-[86px] max-md:w-[74px]"
              priority
            />
          </a>
          <div className="flex items-center gap-[34px] max-md:gap-3">
            <div
              aria-label="언어 선택"
              className="grid grid-cols-2 items-center w-[78px] max-md:w-[72px] p-[3px] rounded-full border color-border-default color-bg-action-on-primary transition hover:color-border-point focus-within:color-border-point"
            >
              <button
                type="button"
                onClick={() => setLang("kr")}
                className={`h-7 rounded-full border-0 bg-transparent font-b1-b-14 transition ${
                  lang === "kr"
                    ? "bg-white color-strong shadow-[0_2px_7px_rgba(0,0,0,0.13)]"
                    : "color-muted"
                }`}
              >
                KR
              </button>
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`h-7 rounded-full border-0 font-b1-b-14 transition ${
                  lang === "en"
                    ? "color-bg-point color-on-primary shadow-[0_5px_14px_rgba(0,80,240,0.3)]"
                    : "bg-transparent color-muted"
                }`}
              >
                EN
              </button>
            </div>
            <nav
              aria-label="주요 메뉴"
              className="main-nav flex items-center gap-[30px]"
            >
              {links.map((link) => {
                const isActive = active && `#${active}` === link.href;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className={`nav-link relative py-6 font-b1-b-14 ${
                      isActive ? "is-active" : ""
                    }`}
                  >
                    <T copy={link.copy} />
                  </a>
                );
              })}
            </nav>
            <button
              type="button"
              aria-label={menuOpen ? "메뉴 닫기" : "메뉴 열기"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu-panel"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="menu-button press hidden h-[42px] w-[42px] place-items-center rounded-full border color-border-default bg-white"
            >
              {menuOpen ? "×" : "☰"}
            </button>
          </div>
        </div>
      </header>

      <div
        className={`mobile-backdrop ${menuOpen ? "is-open" : ""}`}
        onClick={() => setMenuOpen(false)}
        aria-hidden="true"
      />
      <aside
        id="mobile-menu-panel"
        className={`mobile-panel ${menuOpen ? "is-open" : ""}`}
        aria-label="모바일 메뉴"
        aria-hidden={!menuOpen}
      >
        <nav className="mobile-nav">
          {links.map((link) => {
            const isActive = active && `#${active}` === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`mobile-link ${isActive ? "is-active" : ""}`}
              >
                <T copy={link.copy} />
              </a>
            );
          })}
        </nav>
      </aside>

      <style jsx>{`
        .nav-link::after {
          content: "";
          position: absolute;
          left: 0;
          right: 100%;
          bottom: 13px;
          height: 2px;
          background: var(--color-text-point);
          transition: right 0.35s var(--ease);
        }
        .nav-link:hover::after,
        .nav-link.is-active::after {
          right: 0;
        }
        .mobile-backdrop {
          position: fixed;
          inset: var(--header-h) 0 0;
          background: rgba(0, 0, 0, 0.45);
          opacity: 0;
          visibility: hidden;
          transition: opacity 0.3s ease, visibility 0.3s ease;
          z-index: 998;
        }
        .mobile-backdrop.is-open {
          opacity: 1;
          visibility: visible;
        }
        .mobile-panel {
          position: fixed;
          top: var(--header-h);
          right: 0;
          bottom: 0;
          width: min(320px, 82vw);
          background: #fff;
          box-shadow: -14px 0 42px rgba(0, 0, 0, 0.12);
          transform: translateX(100%);
          transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
          z-index: 999;
          padding: 32px 28px;
          display: flex;
          flex-direction: column;
          overflow-y: auto;
        }
        .mobile-panel.is-open {
          transform: translateX(0);
        }
        .mobile-nav {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .mobile-link {
          padding: 16px 4px;
          font-size: 22px;
          font-weight: 700;
          color: #111;
          border-bottom: 1px solid #ececec;
          transition: color 0.2s ease;
        }
        .mobile-link:hover,
        .mobile-link.is-active {
          color: var(--color-text-point);
        }
        .menu-button {
          display: none;
        }
        @media (max-width: 1100px) {
          .main-nav {
            display: none;
          }
          .menu-button {
            display: grid;
          }
        }
      `}</style>
    </>
  );
}
