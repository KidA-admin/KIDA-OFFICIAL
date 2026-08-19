"use client";

import { useState, type FormEvent } from "react";
import { ChevronDown } from "lucide-react";
import { contact } from "@/lib/i18n";
import { useLanguage } from "./LanguageProvider";
import { T, TH } from "./T";

export function Contact() {
  const { t } = useLanguage();
  const [status, setStatus] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;
    const formEl = event.currentTarget;
    const form = new FormData(formEl);
    const payload = {
      name: String(form.get("name") ?? ""),
      company: String(form.get("company") ?? ""),
      email: String(form.get("email") ?? ""),
      phone: String(form.get("phone") ?? ""),
      interest: String(form.get("interest") ?? ""),
      project: String(form.get("project") ?? ""),
    };

    setSubmitting(true);
    setStatus("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const { error } = await res.json().catch(() => ({ error: "" }));
        throw new Error(error || "전송에 실패했습니다.");
      }
      setStatus("");
      formEl.reset();
    } catch (err) {
      setStatus(err instanceof Error ? err.message : "전송에 실패했습니다.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="grid min-h-[860px] scroll-mt-[var(--header-h)] grid-cols-[0.82fr_1.18fr] max-md:grid-cols-1"
    >
      <div
        className="flex flex-col p-[110px_var(--edge)_80px] max-md:min-h-[620px] max-md:p-[80px_24px]"
        style={{ background: "linear-gradient(145deg,#fff,#eef3ff)" }}
      >
        <h2 className="contact-title m-0 font-h1-b-72 max-md:font-h3-b-48">
          <span>
            <T copy={contact.title.line1} />
          </span>
          <br />
          <span className="accent">
            <T copy={contact.title.line2} />
          </span>
        </h2>
        <TH copy={contact.desc} as="p" className="contact-intro" />
        <div className="grid gap-6 mt-auto max-md:mt-10">
          <div>
            <b className="block color-point">
              <T copy={contact.emailLabel} />
            </b>
            <a href="mailto:creative@kid-a.co.kr" className="underline">
              creative@kid-a.co.kr
            </a>
          </div>
          <div>
            <b className="block color-point">
              <T copy={contact.addressLabel} />
            </b>
            <span>
              <T copy={contact.address} />
            </span>
          </div>
        </div>
      </div>

      <div className="flex flex-col justify-center p-[80px_var(--edge)] max-md:p-[80px_24px]">
        <h3 className="m-0 font-h4-b-32">
          <T copy={contact.formTitle} />
        </h3>
        <p className="text-[#777]">
          <T copy={contact.formDesc} />
        </p>
        <form
          onSubmit={onSubmit}
          className="contact-form grid grid-cols-2 gap-5 mt-[30px] max-md:grid-cols-1"
        >
          <div className="field full col-span-2 max-md:col-span-1">
            <label htmlFor="name" className="font-b1-b-14">
              <T copy={contact.fields.name} />
            </label>
            <input
              id="name"
              name="name"
              required
              placeholder={t(contact.fields.namePlaceholder)}
              className="field-input"
            />
          </div>
          <div className="field">
            <label htmlFor="company" className="font-b1-b-14">
              <T copy={contact.fields.company} />
            </label>
            <input
              id="company"
              name="company"
              required
              placeholder={t(contact.fields.companyPlaceholder)}
              className="field-input"
            />
          </div>
          <div className="field">
            <label htmlFor="email" className="font-b1-b-14">
              <T copy={contact.fields.email} />
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              placeholder="you@brand.com"
              className="field-input"
            />
          </div>
          <div className="field">
            <label htmlFor="phone" className="font-b1-b-14">
              <T copy={contact.fields.phone} />
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              inputMode="tel"
              required
              placeholder="010-1234-5678"
              className="field-input"
            />
          </div>
          <div className="field">
            <label htmlFor="interest" className="font-b1-b-14">
              <T copy={contact.fields.interest} />
            </label>
            <div className="select-wrap">
              <select id="interest" name="interest" required defaultValue="" className="field-input">
                <option value="" disabled>
                  {t(contact.fields.interestPlaceholder)}
                </option>
                {contact.interests.map((interest, i) => (
                  <option key={i} value={t(interest)}>
                    {t(interest)}
                  </option>
                ))}
              </select>
              <ChevronDown className="select-arrow" aria-hidden="true" />
            </div>
          </div>
          <div className="field full col-span-2 max-md:col-span-1">
            <label htmlFor="project" className="font-b1-b-14">
              <T copy={contact.fields.project} />
            </label>
            <textarea
              id="project"
              name="project"
              required
              placeholder={t(contact.fields.projectPlaceholder)}
              className="field-input min-h-[175px] resize-y"
            />
          </div>
          <label className="col-span-2 flex items-center gap-3 text-[#777] max-md:col-span-1">
            <input type="checkbox" required className="w-5 h-5 accent-[var(--color-text-point)]" />
            <span>
              <T copy={contact.fields.consent} />
            </span>
          </label>
          <button
            type="submit"
            disabled={submitting}
            className="press col-span-2 border-0 rounded-full color-bg-point text-white py-[18px] font-b1-b-14 transition duration-300 hover:bg-[#003fc0] hover:shadow-[0_14px_34px_rgba(0,80,240,0.26)] disabled:opacity-60 disabled:cursor-not-allowed max-md:col-span-1"
          >
            {submitting ? "전송 중…" : <T copy={contact.fields.submit} />}
          </button>
          <p
            className="col-span-2 min-h-[24px] m-0 color-point font-b1-b-14 max-md:col-span-1"
            role="status"
            aria-live="polite"
          >
            {status}
          </p>
        </form>
        <style jsx>{`
          .contact-title {
            display: grid;
            gap: 10px;
            line-height: 0.96;
          }
          .contact-title br {
            display: none;
          }
          :global(.contact-intro) {
            max-width: 760px;
            margin: 30px 0 0;
            color: #6f6f6f;
            font-size: clamp(16px, 1.05vw, 18px);
            line-height: 1.9;
          }
          .field {
            display: grid;
            gap: 8px;
          }
          .field-input {
            width: 100%;
            border: 1px solid #d0d0cd;
            border-radius: 14px;
            background: #fff;
            padding: 17px 16px;
            outline: 0;
            transition: 0.3s;
          }
          .field-input:hover {
            border-color: rgba(0, 80, 240, 0.65);
            box-shadow: 0 0 0 3px rgba(0, 80, 240, 0.06);
          }
          .field-input:focus {
            border-color: var(--color-text-point);
            box-shadow: 0 0 0 4px rgba(0,80,240, 0.09);
          }
          .select-wrap {
            position: relative;
          }
          .select-wrap select {
            padding-right: 48px;
            appearance: none;
          }
          .select-wrap :global(.select-arrow) {
            position: absolute;
            top: 50%;
            right: 18px;
            width: 18px;
            height: 18px;
            color: #333;
            pointer-events: none;
            transform: translateY(-50%);
          }
          @media (max-width: 767px) {
            .contact-title {
              gap: 6px;
              line-height: 1;
            }
            :global(.contact-intro) {
              margin-top: 24px;
              font-size: 16px;
              line-height: 1.8;
            }
          }
        `}</style>
      </div>
    </section>
  );
}
