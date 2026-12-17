"use client";

import { useEffect } from "react";
import Link from "next/link";
import { cx } from "@/lib/cx";
import { nav } from "@/lib/content";
import { useLanguage } from "./LanguageProvider";
import { ChevronRight } from "./icons";

/** 모바일 햄버거 버튼 (열리면 X 모양) */
export function MenuButton({ open, onToggle }: { open: boolean; onToggle: () => void }) {
  const { t } = useLanguage();
  const bar =
    "before:absolute before:left-0 before:h-[1.6px] before:w-4.5 before:rounded-[1px] before:bg-current before:transition-[rotate,top] before:duration-300 before:ease-soft " +
    "after:absolute after:left-0 after:h-[1.6px] after:w-4.5 after:rounded-[1px] after:bg-current after:transition-[rotate,top] after:duration-300 after:ease-soft";
  return (
    <button
      className="-mr-2 hidden size-9 place-items-center text-inherit max-pc:grid"
      type="button"
      aria-label={t(open ? nav.closeMenu : nav.openMenu)}
      aria-expanded={open}
      onClick={onToggle}
    >
      <i
        className={cx(
          "relative block h-[1.6px] w-4.5 rounded-[1px] transition-colors duration-200",
          bar,
          open
            ? "bg-transparent before:top-0 before:rotate-45 after:top-0 after:-rotate-45"
            : "bg-current before:-top-1.5 after:top-1.5",
        )}
      />
    </button>
  );
}

export type MenuItem = { href: string; label: string; current?: boolean };

/**
 * 모바일 전체 화면 메뉴 (헤더 아래로 펼쳐짐).
 * 열려 있는 동안 페이지 스크롤을 막는다.
 */
export function MobileMenu({
  open,
  onClose,
  items,
  dark,
  dimInactive = true,
}: {
  open: boolean;
  onClose: () => void;
  items: MenuItem[];
  dark: boolean;
  /** 어두운 메뉴에서 현재 페이지가 아닌 항목을 흐리게 (서브 페이지) */
  dimInactive?: boolean;
}) {
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onResize = () => {
      if (innerWidth > 900) onClose();
    };
    addEventListener("resize", onResize);
    return () => removeEventListener("resize", onResize);
  }, [onClose]);

  return (
    <nav
      aria-label="메뉴"
      className={cx(
        "fixed inset-x-0 top-14 bottom-0 z-20 hidden px-5 py-2 transition-[opacity,translate,visibility] duration-300 ease-soft max-pc:block",
        open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0",
        dark ? "bg-night" : "bg-white",
      )}
    >
      {items.map((it) => (
        <Link
          key={it.href}
          href={it.href}
          aria-current={it.current ? "page" : undefined}
          onClick={onClose}
          className={cx(
            "flex h-16 items-center justify-between border-b text-xl font-semibold",
            dark ? "border-line-dark" : "border-line text-ink",
            dark && (it.current || !dimInactive ? "text-white" : "text-gray-350"),
          )}
        >
          {it.label}
          <ChevronRight className="opacity-50" />
        </Link>
      ))}
    </nav>
  );
}
