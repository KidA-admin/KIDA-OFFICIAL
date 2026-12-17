import { contact } from "./content";

/*
 * 문의 양식 검증 규칙. 브라우저(ContactPage)와 서버(/api/contact)가 같은 규칙을 쓴다.
 * 브라우저 검사는 사용자 편의용이고, 실제 방어는 서버 검사가 담당한다 (브라우저 검사는 우회할 수 있음).
 */

/** 항목별 최대 글자 수 */
export const CONTACT_LIMITS = {
  name: 50,
  company: 100,
  email: 254,
  phone: 20,
  message: 5000,
} as const;

/** 봇 차단용 숨은 칸 이름. 사람은 볼 수 없어 비워 두고, 자동 입력 봇은 채운다 */
export const HONEYPOT_FIELD = "website";

export const okEmail = (v: string) => /^[^\s@<>()"',;:\\]+@[^\s@<>()"',;:\\]+\.[^\s@<>()"',;:\\]{2,}$/.test(v);
export const okTel = (v: string) => /^[0-9+\-() ]+$/.test(v) && v.replace(/\D/g, "").length >= 9;

/** 고를 수 있는 관심 영역 (한국어·영어 표기 모두 허용) */
export const INTEREST_VALUES = new Set(contact.interests.flatMap((o) => [o.kr, o.en]));

export type ContactPayload = {
  name: string;
  company: string;
  email: string;
  phone: string;
  interest: string;
  message: string;
};

/** 줄바꿈·제어문자 제거 (메일 제목 등 한 줄 값에 쓴다) */
const oneLine = (v: string) => v.replace(/[\u0000-\u001f\u007f]+/g, " ").trim();
/** 제어문자 제거 (줄바꿈·탭은 유지) */
const multiLine = (v: string) => v.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "").trim();

/**
 * 서버용: 받은 값을 검사하고 정리한 결과를 돌려준다.
 * 실패하면 어떤 항목이 문제인지 field 로 알려준다.
 */
export function parseContact(
  body: unknown,
): { ok: true; data: ContactPayload } | { ok: false; field: string } {
  if (!body || typeof body !== "object") return { ok: false, field: "body" };
  const b = body as Record<string, unknown>;
  const str = (k: string) => (typeof b[k] === "string" ? (b[k] as string) : "");

  const data: ContactPayload = {
    name: oneLine(str("name")),
    company: oneLine(str("company")),
    email: oneLine(str("email")),
    phone: oneLine(str("phone")),
    interest: oneLine(str("interest")),
    message: multiLine(str("message")),
  };

  if (!data.name || data.name.length > CONTACT_LIMITS.name) return { ok: false, field: "name" };
  if (!data.company || data.company.length > CONTACT_LIMITS.company) return { ok: false, field: "company" };
  if (data.email.length > CONTACT_LIMITS.email || !okEmail(data.email)) return { ok: false, field: "email" };
  if (data.phone.length > CONTACT_LIMITS.phone || !okTel(data.phone)) return { ok: false, field: "phone" };
  if (!INTEREST_VALUES.has(data.interest)) return { ok: false, field: "interest" };
  if (!data.message || data.message.length > CONTACT_LIMITS.message) return { ok: false, field: "message" };
  if (b.agree !== true) return { ok: false, field: "agree" };
  return { ok: true, data };
}
