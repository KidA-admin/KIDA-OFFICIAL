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
    <header className="fixed inset-x-0 top-0 z-[1000] h-[var(--header-h)] border-b border-[var(--line)] bg-white/90 backdrop-blur-lg">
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
            className="grid grid-cols-2 items-center w-[78px] max-md:w-[72px] p-[3px] rounded-full border border-[#d9d9d7] bg-[#efefed] transition hover:border-[var(--brand)] focus-within:border-[var(--brand)]"
          >
            <button
              type="button"
              onClick={() => setLang("kr")}
              className={`h-7 rounded-full border-0 bg-transparent text-sm font-extrabold transition ${
                lang === "kr"
                  ? "bg-white text-[#111] shadow-[0_2px_7px_rgba(0,0,0,0.13)]"
                  : "text-[#888]"
              }`}
            >
              KR
            </button>
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`h-7 rounded-full border-0 text-sm font-extrabold transition ${
                lang === "en"
                  ? "bg-[var(--brand)] text-white shadow-[0_5px_14px_rgba(11,87,240,0.3)]"
                  : "bg-transparent text-[#888]"
              }`}
            >
              EN
            </button>
          </div>
          <nav
            aria-label="주요 메뉴"
            className={`main-nav flex items-center gap-[30px] max-md:hidden ${
              menuOpen ? "!flex" : ""
            }`}
          >
            {links.map((link) => {
              const isActive = active && `#${active}` === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={`nav-link relative py-6 text-base font-[750] ${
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
            aria-label="메뉴 열기"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="menu-button press hidden max-md:grid h-[42px] w-[42px] place-items-center rounded-full border border-[var(--line)] bg-white"
          >
            {menuOpen ? "×" : "☰"}
          </button>
        </div>
      </div>
      <style jsx>{`
        .nav-link::after {
          content: "";
          position: absolute;
          left: 0;
          right: 100%;
          bottom: 13px;
          height: 2px;
          background: var(--brand);
          transition: right 0.35s var(--ease);
        }
        .nav-link:hover::after,
        .nav-link.is-active::after {
          right: 0;
        }
        @media (max-width: 768px) {
          .main-nav {
            position: fixed;
            inset: var(--header-h) 0 0;
            display: none;
            place-content: center;
            flex-direction: column;
            gap: 34px;
            background: #fff;
          }
          .main-nav.\\!flex {
            display: flex;
          }
          .main-nav a {
            font-size: 32px;
            padding: 8px;
          }
        }
      `}</style>
    </header>
  );
}
