"use client";

import { useState, type FormEvent } from "react";
import { contact } from "@/lib/i18n";
import { useLanguage } from "./LanguageProvider";
import { T } from "./T";

export function Contact() {
  const { t, lang } = useLanguage();
  const [status, setStatus] = useState("");

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const subject = encodeURIComponent(
      `[KID A 문의] ${form.get("company")} · ${form.get("interest")}`,
    );
    const body = encodeURIComponent(
      `이름 / 담당자: ${form.get("name")}\n` +
        `회사 / 브랜드: ${form.get("company")}\n` +
        `이메일: ${form.get("email")}\n` +
        `연락처: ${form.get("phone")}\n` +
        `관심 영역: ${form.get("interest")}\n\n` +
        `프로젝트 / 목표\n${form.get("project")}`,
    );
    setStatus(t(contact.fields.status));
    window.location.href = `mailto:creative@kid-a.co.kr?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="contact"
      className="grid min-h-[860px] scroll-mt-[var(--header-h)] max-md:grid-cols-1"
      style={{ gridTemplateColumns: "0.82fr 1.18fr" }}
    >
      <div
        className="flex flex-col p-[110px_var(--edge)_80px] max-md:min-h-[620px] max-md:p-[80px_24px]"
        style={{ background: "linear-gradient(145deg,#fff,#eef3ff)" }}
      >
        <h2
          className="m-0 leading-tight"
          style={{ fontSize: "clamp(56px,6vw,82px)" }}
        >
          <span>
            <T copy={contact.title.line1} />
          </span>
          <br />
          <span className="accent">
            <T copy={contact.title.line2} />
          </span>
        </h2>
        <p className="text-[#777] mt-3">
          <T copy={contact.desc} />
        </p>
        <div className="grid gap-6 mt-auto max-md:mt-10">
          <div>
            <b className="block text-[var(--brand)]">
              <T copy={contact.emailLabel} />
            </b>
            <a href="mailto:creative@kid-a.co.kr" className="underline">
              creative@kid-a.co.kr
            </a>
          </div>
          <div>
            <b className="block text-[var(--brand)]">
              <T copy={contact.addressLabel} />
            </b>
            <span>
              <T copy={contact.address} />
            </span>
          </div>
        </div>
      </div>

      <div className="flex flex-col justify-center p-[80px_var(--edge)] max-md:p-[80px_24px]">
        <h3 className="m-0 text-[36px]">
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
            <label htmlFor="name" className="font-extrabold">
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
            <label htmlFor="company" className="font-extrabold">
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
            <label htmlFor="email" className="font-extrabold">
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
            <label htmlFor="phone" className="font-extrabold">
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
            <label htmlFor="interest" className="font-extrabold">
              <T copy={contact.fields.interest} />
            </label>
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
          </div>
          <div className="field full col-span-2 max-md:col-span-1">
            <label htmlFor="project" className="font-extrabold">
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
            <input type="checkbox" required className="w-5 h-5 accent-[var(--brand)]" />
            <span>
              <T copy={contact.fields.consent} />
            </span>
          </label>
          <button
            type="submit"
            className="press col-span-2 border-0 rounded-full bg-[var(--brand)] text-white py-[18px] font-[850] transition duration-300 hover:bg-[#0646ca] hover:shadow-[0_14px_34px_rgba(11,87,240,0.26)] max-md:col-span-1"
          >
            <T copy={contact.fields.submit} />
          </button>
          <p
            className="col-span-2 min-h-[24px] m-0 text-[var(--brand)] font-bold max-md:col-span-1"
            role="status"
            aria-live="polite"
          >
            {status}
          </p>
        </form>
        <style jsx>{`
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
          .field-input:focus {
            border-color: var(--brand);
            box-shadow: 0 0 0 4px rgba(11, 87, 240, 0.09);
          }
        `}</style>
      </div>
    </section>
  );
}
