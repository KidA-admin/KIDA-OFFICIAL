"use client";

/*
 * 공통 입력 컴포넌트 (어두운 화면용).
 * 새 폼을 만들 때도 input/textarea/select 를 직접 쓰지 말고 이것들을 조합한다.
 *
 *   <Field id="email" label="이메일" required error="이메일을 확인해 주세요." invalid={bad}>
 *     <Input id="email" type="email" invalid={bad} ... />
 *   </Field>
 */

import { useEffect, useId, useRef, useState } from "react";
import { cx } from "@/lib/cx";

/* ───────── 입력칸 공통 스타일 ───────── */

const control =
  "w-full rounded-xl border bg-white/3 px-4.5 text-base font-normal tracking-body text-white outline-none transition-[border-color,background-color] duration-200 placeholder:text-gray-600 focus:bg-white/6";

const controlBorder = (invalid?: boolean) =>
  invalid ? "border-danger" : "border-white/16 hover:border-white/30 focus:border-white";

/* ───────── Field: 라벨 + 입력칸 + 오류 문구 ───────── */

export function Field({
  id,
  label,
  required,
  error,
  invalid,
  wide,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  /** 오류 문구 (invalid 일 때만 보임) */
  error?: string;
  invalid?: boolean;
  /** 2열 폼에서 한 줄 전체 차지 */
  wide?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className={cx("flex min-w-0 flex-col gap-2.5 pc:relative", wide && "col-span-full")}>
      <label htmlFor={id} className="text-label font-medium text-white">
        {label}
        {required && <span className="ml-0.75 text-gray-500" aria-hidden="true">*</span>}
      </label>
      {children}
      {error && <FieldError id={`${id}-e`} show={invalid}>{error}</FieldError>}
    </div>
  );
}

/** 오류 문구. 데스크톱에선 칸 아래에 떠서 화면 높이가 출렁이지 않게 한다 */
export function FieldError({
  id,
  show,
  className,
  children,
}: {
  id: string;
  show?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <p
      id={id}
      className={cx(
        "text-caption text-danger-soft pc:absolute pc:top-full pc:left-0 pc:mt-1 pc:leading-[1.2]",
        show ? "block" : "hidden",
        className,
      )}
    >
      {children}
    </p>
  );
}

/* ───────── Input ───────── */

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  invalid?: boolean;
  ref?: React.Ref<HTMLInputElement>;
};

export function Input({ invalid, className, ...props }: InputProps) {
  return (
    <input
      aria-invalid={invalid || undefined}
      aria-describedby={props.id ? `${props.id}-e` : undefined}
      {...props}
      className={cx(control, "h-13", controlBorder(invalid), className)}
    />
  );
}

/* ───────── Textarea (크기 조절 막음) ───────── */

type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement> & {
  invalid?: boolean;
  ref?: React.Ref<HTMLTextAreaElement>;
};

export function Textarea({ invalid, className, ...props }: TextareaProps) {
  return (
    <textarea
      aria-invalid={invalid || undefined}
      aria-describedby={props.id ? `${props.id}-e` : undefined}
      {...props}
      className={cx(control, "h-auto min-h-42.5 resize-none py-3.75 leading-[1.6] pc:min-h-[clamp(110px,15vh,170px)]", controlBorder(invalid), className)}
    />
  );
}

/* ───────── Select (직접 그린 드롭다운) ─────────
 * 브라우저 기본 목록 대신 어두운 패널로 띄운다. 키보드: ↑↓ 이동, Enter·Space 선택, Esc 닫기, Home/End.
 * 폼 전송용으로 같은 name 의 hidden input 을 함께 둔다.
 */

type SelectProps = {
  id: string;
  name?: string;
  value: string;
  onValueChange: (value: string) => void;
  placeholder: string;
  options: { value: string; label: string }[];
  invalid?: boolean;
  required?: boolean;
  className?: string;
  ref?: React.Ref<HTMLButtonElement>;
};

export function Select({ id, name, value, onValueChange, placeholder, options, invalid, required, className, ref }: SelectProps) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const wrapRef = useRef<HTMLDivElement>(null);
  const listId = useId();
  const selected = options.findIndex((o) => o.value === value);

  // 바깥을 누르면 닫힘
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  const show = () => {
    setActive(selected >= 0 ? selected : 0);
    setOpen(true);
  };
  const pick = (i: number) => {
    const o = options[i];
    if (o) onValueChange(o.value);
    setOpen(false);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    const last = options.length - 1;
    const move = (i: number) => {
      e.preventDefault();
      if (!open) return show();
      setActive(Math.min(last, Math.max(0, i)));
    };
    switch (e.key) {
      case "ArrowDown": return move(active + 1);
      case "ArrowUp": return move(active - 1);
      case "Home": return move(0);
      case "End": return move(last);
      case "Enter":
      case " ":
        e.preventDefault();
        return open ? pick(active) : show();
      case "Escape":
        if (open) {
          e.preventDefault();
          setOpen(false);
        }
        return;
      case "Tab":
        setOpen(false);
    }
  };

  return (
    <div ref={wrapRef} className="relative">
      <button
        ref={ref}
        id={id}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-activedescendant={open && active >= 0 ? `${listId}-${active}` : undefined}
        aria-invalid={invalid || undefined}
        aria-required={required || undefined}
        aria-describedby={`${id}-e`}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={onKeyDown}
        className={cx(
          control,
          "flex h-13 items-center justify-between gap-3 text-left",
          selected < 0 && "text-gray-600",
          open ? "border-white bg-white/6" : controlBorder(invalid),
          className,
        )}
      >
        <span className="truncate">{selected >= 0 ? options[selected].label : placeholder}</span>
        <svg
          className={cx("flex-none text-gray-300 transition-transform duration-200", open && "rotate-180")}
          width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>
      {name && <input type="hidden" name={name} value={value} />}

      <ul
        id={listId}
        role="listbox"
        aria-labelledby={id}
        className={cx(
          "absolute top-[calc(100%+8px)] right-0 z-30 w-max max-w-[min(28rem,calc(100vw-40px))] min-w-full list-none max-pc:w-full max-pc:max-w-none rounded-2xl border border-white/8 bg-panel p-2 shadow-dropdown-dark transition-[opacity,translate,visibility] duration-180 ease-out",
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1.5 opacity-0",
        )}
      >
        {options.map((o, i) => {
          const on = i === selected;
          return (
            <li
              key={o.value}
              id={`${listId}-${i}`}
              role="option"
              aria-selected={on}
              onPointerEnter={() => setActive(i)}
              onClick={() => pick(i)}
              className={cx(
                "flex cursor-pointer items-center justify-between gap-4 rounded-xl px-4 py-3 text-label leading-[1.4] break-keep tracking-body transition-colors duration-150",
                i === active && "bg-white/8",
                on ? "font-semibold text-white" : "font-medium text-gray-350",
              )}
            >
              <span className="min-w-0">{o.label}</span>
              {on && (
                <svg className="flex-none" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/* ───────── Checkbox ─────────
 * after: 문구 바로 뒤에 붙는 요소(예: '자세히' 버튼). 줄이 바뀌어도 체크박스가 아니라 문구 시작선에 맞춰 흐른다.
 */

type CheckboxProps = Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> & {
  invalid?: boolean;
  label: React.ReactNode;
  after?: React.ReactNode;
  ref?: React.Ref<HTMLInputElement>;
};

export function Checkbox({ invalid, label, after, className, id, ...props }: CheckboxProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  return (
    <div className={cx("flex items-start gap-3 text-sm leading-5.5 text-gray-300", className)}>
      <label className="relative flex-none cursor-pointer">
        <input id={inputId} type="checkbox" aria-invalid={invalid || undefined} {...props} className="peer sr-only" />
        <span
          className={cx(
            "grid size-5.5 place-items-center rounded-md border transition-[background-color,border-color] duration-200",
            "peer-checked:border-white peer-checked:bg-white peer-checked:[&_svg]:opacity-100",
            "peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-white",
            invalid ? "border-danger" : "border-white/30",
          )}
        >
          <svg className="text-night opacity-0 transition-opacity duration-150" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        </span>
      </label>
      <div className="min-w-0">
        <label htmlFor={inputId} className={cx("cursor-pointer", after ? "mr-2.5" : null)}>{label}</label>
        {after}
      </div>
    </div>
  );
}
