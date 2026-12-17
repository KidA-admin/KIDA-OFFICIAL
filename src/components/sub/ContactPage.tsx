"use client";

import { useEffect, useRef, useState } from "react";
import { company, contact } from "@/lib/content";
import { cx } from "@/lib/cx";
import { CONTACT_LIMITS, HONEYPOT_FIELD, okEmail, okTel } from "@/lib/contact-validation";
import { useLanguage } from "@/components/common/LanguageProvider";
import { Checkbox, Field, FieldError, Input, Select, Textarea } from "@/components/common/form";
import { SubShell, wrap } from "./SubShell";

type FieldKey = "name" | "company" | "email" | "phone" | "interest" | "message";
type Values = Record<FieldKey, string> & { agree: boolean };

const EMPTY: Values = { name: "", company: "", email: "", phone: "", interest: "", message: "", agree: false };

/** 숫자만 입력해도 010-1234-5678 / 02-123-4567 형태로 */
function formatTel(value: string) {
  const d = value.replace(/\D/g, "").slice(0, 11);
  if (d.length < 4) return d;
  if (d.startsWith("02")) return d.length < 6 ? `${d.slice(0, 2)}-${d.slice(2)}` : `${d.slice(0, 2)}-${d.slice(2, -4)}-${d.slice(-4)}`;
  return d.length < 8 ? `${d.slice(0, 3)}-${d.slice(3)}` : `${d.slice(0, 3)}-${d.slice(3, -4)}-${d.slice(-4)}`;
}

function isValid(key: FieldKey | "agree", v: Values) {
  if (key === "agree") return v.agree;
  const s = v[key].trim();
  if (!s) return false;
  if (key === "email") return okEmail(s);
  if (key === "phone") return okTel(s);
  return true;
}

const ORDER: (FieldKey | "agree")[] = ["name", "company", "email", "phone", "interest", "message", "agree"];

export function ContactPage() {
  const { t } = useLanguage();
  const [v, setV] = useState<Values>(EMPTY);
  const [bad, setBad] = useState<Partial<Record<FieldKey | "agree", boolean>>>({});
  const [noticeOpen, setNoticeOpen] = useState(false);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const refs = useRef<Partial<Record<FieldKey | "agree", HTMLElement | null>>>({});
  const noticeRef = useRef<HTMLDListElement>(null);
  const moreRef = useRef<HTMLButtonElement>(null);
  const doneRef = useRef<HTMLHeadingElement>(null);

  // 오류 문구·안내가 바뀌면 데스크톱 화면 맞춤(SubShell)을 다시 계산
  useEffect(() => {
    dispatchEvent(new Event("resize"));
  }, [bad, sent]);

  // '자세히' 안내: 바깥을 누르면 닫힘
  useEffect(() => {
    if (!noticeOpen) return;
    const onClick = (e: MouseEvent) => {
      const el = e.target as Node;
      if (!noticeRef.current?.contains(el) && !moreRef.current?.contains(el)) setNoticeOpen(false);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [noticeOpen]);

  const check = (key: FieldKey | "agree", values = v) => {
    const ok = isValid(key, values);
    setBad((b) => ({ ...b, [key]: !ok }));
    return ok;
  };

  const update = (key: FieldKey | "agree", value: string | boolean) => {
    const next = { ...v, [key]: value } as Values;
    setV(next);
    // 이미 오류 표시된 칸은 고치는 즉시 다시 확인. 선택·체크는 바로 확인
    if (bad[key] || key === "interest" || key === "agree") check(key, next);
  };

  const onSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const honeypot = new FormData(e.currentTarget).get(HONEYPOT_FIELD);
    const nextBad = Object.fromEntries(ORDER.map((k) => [k, !isValid(k, v)]));
    setBad(nextBad);
    const firstBad = ORDER.find((k) => nextBad[k]);
    if (firstBad) {
      refs.current[firstBad]?.focus();
      return;
    }

    setSending(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: v.name.trim(),
          company: v.company.trim(),
          email: v.email.trim(),
          phone: v.phone.trim(),
          interest: v.interest,
          message: v.message.trim(),
          agree: v.agree,
          [HONEYPOT_FIELD]: honeypot ?? "",
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
    } catch {
      setSending(false);
      alert(t(contact.sendFail));
      return;
    }
    setSending(false);
    setSent(true);
    setTimeout(() => doneRef.current?.focus(), 0);
  };

  const reset = () => {
    setV(EMPTY);
    setBad({});
    setSent(false);
  };

  /** 한 줄 입력칸 (공통 Field + Input) */
  const textField = (
    key: "name" | "company" | "email" | "phone",
    opts: { type?: string; wide?: boolean; error: string; autoComplete?: string; inputMode?: "numeric" },
  ) => (
    <Field id={key} label={t(contact.fields[key].label)} required error={opts.error} invalid={bad[key]} wide={opts.wide}>
      <Input
        ref={(el) => { refs.current[key] = el; }}
        id={key}
        name={key}
        type={opts.type ?? "text"}
        placeholder={t(contact.fields[key].placeholder)}
        autoComplete={opts.autoComplete}
        inputMode={opts.inputMode}
        maxLength={CONTACT_LIMITS[key]}
        required
        invalid={bad[key]}
        value={v[key]}
        onChange={(e) => update(key, key === "phone" ? formatTel(e.target.value) : e.target.value)}
        onBlur={() => check(key)}
      />
    </Field>
  );

  return (
    <SubShell current="contact">
      <div
        className={cx(
          wrap,
          "grid grid-cols-[minmax(0,49.3%)_minmax(0,50.7%)] pt-[clamp(24px,6.2vh,68px)] pb-[clamp(16px,4vh,80px)]",
          "max-pc:grid-cols-1 max-pc:gap-y-16 max-pc:pt-11 max-pc:pb-16",
        )}
      >
        {/* 왼쪽: 연락처 + 위치(지도는 오른쪽 '문의 보내기' 버튼 끝선까지) */}
        <div className="flex flex-col pr-[clamp(24px,4vw,72px)] max-pc:pr-0">
          <section>
            <h1 className="text-base leading-[1.4] font-normal text-white max-pc:text-label">{t(contact.contactTitle)}</h1>
            <ul className="mt-[clamp(12px,2vh,22px)] list-none max-pc:mt-5.5">
              {[
                { href: `mailto:${company.email}`, label: t(contact.emailLabel), value: company.email },
                { href: `tel:${company.tel}`, label: t(contact.telLabel), value: company.tel },
              ].map((c) => (
                <li key={c.href} className="not-first:mt-1.5">
                  <a
                    href={c.href}
                    className="inline-flex items-baseline gap-3.5 text-lg font-semibold tracking-body text-gray-300 transition-colors duration-250 hover:text-white max-pc:text-body-lg"
                  >
                    <small className="w-11 text-caption font-normal text-gray-500">{c.label}</small>
                    {c.value}
                  </a>
                </li>
              ))}
            </ul>
          </section>
          <section className="mt-[clamp(28px,5vh,56px)] flex flex-1 flex-col max-pc:mt-12">
            <h2 className="text-base leading-[1.4] font-normal text-white max-pc:text-label">{t(contact.locationTitle)}</h2>
            <p className="mt-[clamp(12px,2vh,22px)] text-xl leading-[1.4] font-semibold tracking-heading text-gray-300 max-pc:mt-5.5 max-pc:text-lg">
              {t(company.address)}
            </p>
            <figure className="mt-[clamp(10px,1.3vh,14px)] block min-h-60 w-full flex-1 overflow-hidden rounded-2xl bg-surface-hover max-pc:mt-3.5 max-pc:aspect-605/532 max-pc:min-h-0 max-pc:flex-none">
              <iframe
                src={company.mapSrc}
                title={t(company.mapTitle)}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                className="block size-full border-0"
              />
            </figure>
          </section>
        </div>

        {/* 오른쪽: 문의 양식 */}
        <section aria-labelledby="ft" className="relative">
          <h2 id="ft" className="text-base leading-[1.4] font-normal text-white max-pc:text-label">{t(contact.formTitle)}</h2>

          {!sent ? (
            <form
              noValidate
              onSubmit={onSubmit}
              className="mt-[clamp(12px,2vh,22px)] grid grid-cols-2 gap-x-4 gap-y-[clamp(20px,2.5vh,26px)] max-pc:mt-5.5 max-pc:grid-cols-1 max-pc:gap-4.5"
            >
              {/* 봇 차단용 숨은 칸: 사람에게는 보이지 않고, 채워져 오면 서버가 버린다 */}
              <div aria-hidden="true" className="absolute left-[-9999px] h-px w-px overflow-hidden">
                <label htmlFor={HONEYPOT_FIELD}>Website</label>
                <input id={HONEYPOT_FIELD} name={HONEYPOT_FIELD} type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
              </div>

              {textField("name", { wide: true, error: t(contact.errors.required), autoComplete: "name" })}
              {textField("company", { error: t(contact.errors.required), autoComplete: "organization" })}
              {textField("email", { type: "email", error: t(contact.errors.email), autoComplete: "email" })}
              {textField("phone", { type: "tel", error: t(contact.errors.phone), autoComplete: "tel", inputMode: "numeric" })}

              <Field id="interest" label={t(contact.fields.interest.label)} required error={t(contact.errors.interest)} invalid={bad.interest}>
                <Select
                  ref={(el) => { refs.current.interest = el; }}
                  id="interest"
                  name="interest"
                  required
                  invalid={bad.interest}
                  placeholder={t(contact.fields.interest.placeholder)}
                  options={contact.interests.map((o) => ({ value: t(o), label: t(o) }))}
                  value={v.interest}
                  onValueChange={(val) => update("interest", val)}
                />
              </Field>

              <Field id="message" label={t(contact.fields.message.label)} required error={t(contact.errors.required)} invalid={bad.message} wide>
                <Textarea
                  ref={(el) => { refs.current.message = el; }}
                  id="message"
                  name="message"
                  placeholder={t(contact.fields.message.placeholder)}
                  maxLength={CONTACT_LIMITS.message}
                  required
                  invalid={bad.message}
                  value={v.message}
                  onChange={(e) => update("message", e.target.value)}
                  onBlur={() => check("message")}
                />
              </Field>

              {/* 개인정보 동의 */}
              <div className="col-span-full mt-1 pc:relative">
                <Checkbox
                  ref={(el) => { refs.current.agree = el; }}
                  name="agree"
                  required
                  invalid={bad.agree}
                  aria-describedby="agree-e"
                  checked={v.agree}
                  onChange={(e) => update("agree", e.target.checked)}
                  label={t(contact.agree)}
                  after={
                    <button
                      ref={moreRef}
                      type="button"
                      aria-expanded={noticeOpen}
                      aria-controls="notice"
                      onClick={() => setNoticeOpen((o) => !o)}
                      className="align-top text-caption leading-5.5 text-gray-500 underline underline-offset-3 hover:text-white"
                    >
                      {t(noticeOpen ? contact.less : contact.more)}
                    </button>
                  }
                />
                <FieldError id="agree-e" show={bad.agree} className="mt-2 ml-8.5 pc:ml-8.5">
                  {t(contact.errors.agree)}
                </FieldError>
                <dl
                  ref={noticeRef}
                  id="notice"
                  className={cx(
                    "mt-3 ml-8.5 rounded-xl bg-white/4 px-4 py-3.5 text-caption leading-[1.7] text-gray-400",
                    "pc:absolute pc:inset-x-0 pc:bottom-[calc(100%+10px)] pc:z-5 pc:m-0 pc:border pc:border-white/12 pc:bg-panel pc:shadow-popover",
                    "[&_dt]:font-medium [&_dt]:text-white [&_dt:not(:first-of-type)]:mt-1.5",
                    noticeOpen ? "block" : "hidden",
                  )}
                >
                  {contact.notice.flatMap((n) => [
                    <dt key={`${n.dt.kr}-t`}>{t(n.dt)}</dt>,
                    <dd key={`${n.dt.kr}-d`}>{t(n.dd)}</dd>,
                  ])}
                  <dt>{t(contact.refuseTitle)}</dt>
                  <dd>
                    {t(contact.refuseBefore)}
                    <a href="#privacy" data-privacy className="text-gray-300 underline underline-offset-3">
                      {t(contact.refuseLink)}
                    </a>
                    {t(contact.refuseAfter)}
                  </dd>
                </dl>
              </div>

              <button
                type="submit"
                disabled={sending}
                className="col-span-full mt-1.5 flex h-14 items-center justify-center gap-2 rounded-xl bg-white text-base font-semibold text-night transition-[opacity,scale] duration-200 hover:opacity-88 active:scale-99 disabled:cursor-default disabled:opacity-50"
              >
                {t(sending ? contact.sending : contact.send)}
              </button>
            </form>
          ) : (
            <div role="status" className="mt-5.5 rounded-2xl border border-white/16 px-8 py-10">
              <h3 ref={doneRef} tabIndex={-1} className="text-xl font-semibold tracking-heading text-white outline-none">
                {t(contact.doneTitle)}
              </h3>
              <p className="mt-2.5 text-label leading-[1.6] text-gray-400">{t(contact.doneBody)}</p>
              <button type="button" onClick={reset} className="mt-5.5 text-sm text-gray-300 underline underline-offset-3">
                {t(contact.again)}
              </button>
            </div>
          )}
        </section>
      </div>
    </SubShell>
  );
}
