"use client";

import { Fragment, useCallback, useLayoutEffect, useRef, useState } from "react";

/*
 * 회사 소개 큰 문장: 실제 화면에서 줄바꿈되는 위치대로 줄을 나눠 한 줄씩 아래에서 올라오게 한다.
 * - 측정용 글자(보이지 않음)는 항상 그대로 두어 높이를 잡고, 그 위에 줄 단위 애니메이션 글자를 겹친다.
 * - 폭이 바뀌거나 폰트가 늦게 로드되면 줄을 다시 나눈다(이미 보인 뒤면 애니메이션 없이 바로).
 * - 문장이 바뀌면(언어 전환) 처음부터 다시 재생한다.
 */

const LINE_STEP = 0.12; // 줄마다 늦어지는 시간(초)

export function useLineReveal(text: string) {
  const measureRef = useRef<HTMLSpanElement>(null);
  const [lines, setLines] = useState<string[] | null>(null);
  const [shown, setShown] = useState(false);
  const [instant, setInstant] = useState(false);
  const shownRef = useRef(false);

  const measure = useCallback(() => {
    const words = measureRef.current?.querySelectorAll<HTMLElement>("[data-w]");
    if (!words?.length) return null;
    const out: string[][] = [];
    let top: number | null = null;
    words.forEach((w) => {
      if (top === null || Math.abs(w.offsetTop - top) > 4) {
        out.push([]);
        top = w.offsetTop;
      }
      out[out.length - 1].push(w.textContent ?? "");
    });
    return out.map((l) => l.join(" "));
  }, []);

  // 문장이 정해지면(첫 진입·언어 전환) 줄을 나누고 처음부터 재생
  useLayoutEffect(() => {
    shownRef.current = false;
    setShown(false);
    setInstant(false);
    setLines(measure());
    const t = setTimeout(() => {
      shownRef.current = true;
      setShown(true);
    }, 120);
    return () => clearTimeout(t);
  }, [text, measure]);

  // 폭 변경·폰트 로드 후 줄 다시 나누기
  useLayoutEffect(() => {
    const el = measureRef.current;
    if (!el) return;
    let w0 = el.clientWidth;
    let rt: ReturnType<typeof setTimeout>;
    const rebuild = () => {
      if (shownRef.current) setInstant(true);
      setLines(measure());
    };
    const onResize = () => {
      clearTimeout(rt);
      rt = setTimeout(() => {
        if (Math.abs(el.clientWidth - w0) > 1) {
          w0 = el.clientWidth;
          rebuild();
        }
      }, 150);
    };
    let alive = true;
    document.fonts?.ready.then(() => alive && rebuild());
    addEventListener("resize", onResize);
    return () => {
      alive = false;
      clearTimeout(rt);
      removeEventListener("resize", onResize);
    };
  }, [measure]);

  /** 제목 다음에 올라오는 덩어리(사업 목록)의 지연 시간 */
  const afterDelay = shown && !instant ? `${(lines?.length ?? 0) * LINE_STEP + 0.2}s` : undefined;

  return { measureRef, lines, shown, instant, afterDelay };
}

/** 제목 안에 넣는 본문. 제목 요소에는 relative 가 있어야 한다 */
export function LineRevealText({ text, reveal }: { text: string; reveal: ReturnType<typeof useLineReveal> }) {
  const { measureRef, lines, shown, instant } = reveal;
  return (
    <>
      <span className="sr-only">{text.replace(/\s+/g, " ")}</span>

      {/* 측정용 (높이를 잡고, 보이지는 않음) */}
      <span ref={measureRef} aria-hidden="true" className="invisible">
        {text.split("\n").map((seg, i) => (
          <Fragment key={i}>
            {i > 0 && <br />}
            {seg
              .split(/\s+/)
              .filter(Boolean)
              .map((w, j) => (
                <Fragment key={j}>
                  {j > 0 && " "}
                  <span data-w>{w}</span>
                </Fragment>
              ))}
          </Fragment>
        ))}
      </span>

      {/* 줄 단위로 올라오는 글자 */}
      {lines && (
        <span aria-hidden="true" className="absolute inset-x-0 top-0">
          {lines.map((l, k) => (
            <span key={k} className="-mb-[.12em] block overflow-hidden pb-[.12em]">
              <span
                className={[
                  "block whitespace-nowrap motion-reduce:translate-none motion-reduce:opacity-100 motion-reduce:transition-none",
                  // 숨길 때는 애니메이션 없이 바로(언어 전환 시 모든 줄이 같은 출발점에서 다시 올라오도록), 나타날 때만 움직임
                  shown ? "translate-y-0 opacity-100 [transition:translate_.9s_var(--ease-soft),opacity_.7s_ease]" : "translate-y-[105%] opacity-0",
                ].join(" ")}
                // 지연은 나타날 때만 (숨길 때 남아 있으면 그만큼 늦게 숨어 버림)
                style={{ transitionDelay: shown && !instant ? `${k * LINE_STEP}s` : undefined }}
              >
                {l}
              </span>
            </span>
          ))}
        </span>
      )}
    </>
  );
}
