"use client";

import { useEffect, useState } from "react";

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > window.innerHeight * 0.65);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTop = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <button
      type="button"
      aria-label="맨 위로 이동"
      onClick={scrollTop}
      className={`press fixed right-6 bottom-6 z-[80] grid h-[52px] w-[52px] place-items-center rounded-full border-0 bg-[var(--brand)] text-white shadow-[0_12px_30px_rgba(11,87,240,0.3)] transition duration-300 ${
        visible ? "opacity-100 visible translate-y-0" : "opacity-0 invisible translate-y-3.5"
      }`}
    >
      ↑
    </button>
  );
}
