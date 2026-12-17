"use client";

import { useEffect, useRef } from "react";
import type { Lang } from "@/lib/i18n";
import { cx } from "@/lib/cx";
import { useLanguage } from "./LanguageProvider";
import { GlobeIcon } from "./icons";

const OPTIONS: { v: Lang; label: string }[] = [
  { v: "kr", label: "KOR" },
  { v: "en", label: "ENG" },
];

/**
 * 헤더의 지구본 언어 선택 드롭다운.
 * darkMenu: 펼친 목록을 어두운 색으로 (메인 테크 솔루션 화면)
 */
export function LangSelect({
  open,
  onOpenChange,
  darkMenu = false,
  className,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  darkMenu?: boolean;
  className?: string;
}) {
  const { lang, setLang } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const current = OPTIONS.find((o) => o.v === lang) ?? OPTIONS[0];

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) onOpenChange(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onOpenChange(false);
    };
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onOpenChange]);

  return (
    <div ref={ref} className="relative">
      <button
        className={cx(
          "flex items-center gap-1.5 text-label font-semibold transition-colors duration-350 max-pc:gap-1.25 max-pc:text-sm max-pc:[&_svg]:size-4.25",
          className,
        )}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={(e) => {
          e.stopPropagation();
          onOpenChange(!open);
        }}
      >
        <GlobeIcon />
        <span>{current.label}</span>
      </button>
      <ul
        role="listbox"
        className={cx(
          "absolute top-[calc(100%+12px)] left-1/2 z-30 min-w-26 list-none rounded-xl p-1.5 transition-[opacity,translate,visibility] duration-180 ease-out",
          "-translate-x-1/2 max-pc:-right-2 max-pc:left-auto max-pc:translate-x-0",
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1.5 opacity-0",
          darkMenu
            ? "bg-panel shadow-dropdown-dark"
            : "bg-white shadow-dropdown",
        )}
      >
        {OPTIONS.map((o) => {
          const selected = o.v === lang;
          return (
            <li
              key={o.v}
              role="option"
              aria-selected={selected}
              onClick={() => {
                setLang(o.v);
                onOpenChange(false);
              }}
              className={cx(
                "flex cursor-pointer items-center justify-between gap-2.5 rounded-lg px-3 py-2.25 text-sm transition-colors duration-150",
                darkMenu
                  ? "hover:bg-white/8 hover:text-white"
                  : "hover:bg-surface-hover hover:text-night",
                selected
                  ? cx(
                      "font-bold after:h-1.5 after:w-2.5 after:border-b-2 after:border-l-2 after:border-current after:transform-[rotate(-45deg)_translate(1px,-2px)]",
                      darkMenu ? "text-white" : "text-night",
                    )
                  : cx("font-medium", darkMenu ? "text-gray-350" : "text-gray-700"),
              )}
            >
              {o.label}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
