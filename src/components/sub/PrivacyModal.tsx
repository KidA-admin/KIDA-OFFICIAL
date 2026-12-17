"use client";

import { useEffect, useRef } from "react";
import { cx } from "@/lib/cx";
import { PRIVACY_HTML, PRIVACY_HTML_EN } from "@/lib/privacy";
import { useLanguage } from "@/components/common/LanguageProvider";

/** 개인정보처리방침 모달 (ESC·바깥 클릭·닫기 버튼으로 닫힘, 열린 동안 Tab 포커스가 안에서만 돈다) */
export function PrivacyModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { lang } = useLanguage();
  const en = lang === "en";
  const sheetRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const back = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    if (bodyRef.current) bodyRef.current.scrollTop = 0;
    const focusTimer = setTimeout(() => closeRef.current?.focus(), 50);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && sheetRef.current) {
        const f = [...sheetRef.current.querySelectorAll<HTMLElement>("a,button")];
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(focusTimer);
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      back?.focus();
    };
  }, [open, onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pmt"
      aria-hidden={!open}
      onClick={(e) => {
        if (!sheetRef.current?.contains(e.target as Node)) onClose();
      }}
      className={cx(
        "fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-10 transition-[opacity,visibility] duration-300",
        "max-pc:items-stretch max-pc:p-0",
        open ? "visible opacity-100" : "invisible opacity-0",
      )}
    >
      <div
        ref={sheetRef}
        className={cx(
          "relative flex max-h-[min(86vh,1000px)] w-[min(820px,100%)] flex-col rounded-[20px] bg-white text-ink shadow-modal transition-[translate] duration-400 ease-soft",
          "max-pc:h-full max-pc:max-h-none max-pc:w-full max-pc:rounded-none",
          open ? "translate-y-0" : "translate-y-4.5 max-pc:translate-y-6",
        )}
      >
        <div className="flex items-center justify-between border-b border-line px-8 pt-6.5 pb-4.5 max-pc:px-5 max-pc:pt-4.5 max-pc:pb-3.5">
          <h2 id="pmt" className="text-xl font-bold tracking-heading">{en ? "Privacy Policy" : "개인정보처리방침"}</h2>
          <button
            ref={closeRef}
            type="button"
            aria-label={en ? "Close" : "닫기"}
            onClick={onClose}
            className="-mr-2.5 grid size-10 place-items-center rounded-full text-ink transition-colors duration-200 hover:bg-surface-hover"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
          </button>
        </div>
        <div
          ref={bodyRef}
          className={cx(
            "overflow-y-auto overscroll-contain px-8 pt-5.5 pb-9 text-sm leading-[1.75] text-gray-800 max-pc:px-5 max-pc:pt-4.5 max-pc:pb-10",
            "[&_h3]:mt-7.5 [&_h3]:mb-2.5 [&_h3]:text-base [&_h3]:font-bold [&_h3]:text-night [&_p+p]:mt-2",
            "[&_ol]:mt-2 [&_ol]:ml-5 [&_ol]:list-decimal [&_ul]:mt-1.5 [&_ul]:ml-5 [&_ul]:list-disc [&_li+li]:mt-1",
            "[&_table]:my-3 [&_table]:w-full [&_table]:border-collapse [&_table]:text-caption",
            "[&_td]:border [&_td]:border-line [&_td]:px-2.5 [&_td]:py-2.25 [&_td]:text-left [&_td]:align-top",
            "[&_th]:border [&_th]:border-line [&_th]:bg-surface-subtle [&_th]:px-2.5 [&_th]:py-2.25 [&_th]:text-left [&_th]:align-top [&_th]:font-semibold [&_th]:text-line-dark",
            "[&_a]:underline [&_a]:underline-offset-3",
          )}
          dangerouslySetInnerHTML={{ __html: en ? PRIVACY_HTML_EN : PRIVACY_HTML }}
        />
      </div>
    </div>
  );
}
