import { NextResponse } from "next/server";
import { Resend } from "resend";
import { HONEYPOT_FIELD, parseContact } from "@/lib/contact-validation";

const INBOX = "creative@kid-a.co.kr";
const MAX_BODY_BYTES = 20_000; // 최대 글자 수를 다 채워도 넉넉한 크기

/* 같은 IP에서 짧은 시간에 너무 많이 보내면 막는다 (서버 인스턴스별 메모리라 '최선 노력' 수준) */
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear(); // 메모리 보호
  return recent.length > RATE_MAX;
}

/** HTML 메일에 넣기 전 특수문자 변환 (스크립트·태그 삽입 방지) */
function escape(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const fail = (status: number, error: string) => NextResponse.json({ error }, { status });

export async function POST(request: Request) {
  // 1) 다른 사이트에서 보낸 요청 차단 (브라우저가 붙이는 Origin 이 우리 주소와 같아야 함)
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (origin && host) {
    let originHost = "";
    try {
      originHost = new URL(origin).host;
    } catch {}
    if (originHost !== host) return fail(403, "Forbidden");
  }

  // 2) JSON 만, 크기 제한
  if (!request.headers.get("content-type")?.includes("application/json")) return fail(415, "Unsupported");
  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) return fail(413, "Too large");
  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return fail(400, "Invalid payload");
  }

  // 3) 봇: 숨은 칸이 채워져 있으면 성공한 척하고 버린다
  const hp = (body as Record<string, unknown> | null)?.[HONEYPOT_FIELD];
  if (typeof hp === "string" && hp.trim() !== "") return NextResponse.json({ ok: true });

  // 4) 반복 전송 제한
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (rateLimited(ip)) return fail(429, "Too many requests");

  // 5) 항목 검사 (길이·형식·선택지)
  const parsed = parseContact(body);
  if (!parsed.ok) return fail(400, `Invalid field: ${parsed.field}`);
  const { name, company, email, phone, interest, message } = parsed.data;

  const apiKey = process.env.RESEND_API_KEY;
  const domain = process.env.RESEND_EMAIL_DOMAIN;
  if (!apiKey || !domain) return fail(500, "Resend not configured");
  const resend = new Resend(apiKey);

  const html = `
    <div style="max-width:640px;font-family:Pretendard,system-ui,sans-serif;line-height:1.7;color:#111;overflow-wrap:anywhere;word-break:break-word">
      <h2 style="margin:0 0 16px">새 문의가 도착했습니다</h2>
      <table cellpadding="6" style="width:100%;table-layout:fixed;border-collapse:collapse;font-size:14px">
        <colgroup><col style="width:110px"><col></colgroup>
        <tr><td style="color:#777">이름 / 담당자</td><td><b>${escape(name)}</b></td></tr>
        <tr><td style="color:#777">회사 / 브랜드</td><td>${escape(company)}</td></tr>
        <tr><td style="color:#777">이메일</td><td><a href="mailto:${escape(email)}">${escape(email)}</a></td></tr>
        <tr><td style="color:#777">연락처</td><td>${escape(phone)}</td></tr>
        <tr><td style="color:#777">관심 영역</td><td>${escape(interest)}</td></tr>
      </table>
      <h3 style="margin:24px 0 8px">문의 내용</h3>
      <div style="white-space:pre-wrap;padding:16px;background:#f6f7fb;border-radius:12px">${escape(message)}</div>
    </div>
  `;

  const { data, error } = await resend.emails.send({
    from: `KID A 문의 <kid-a-contact@${domain}>`,
    to: [INBOX],
    replyTo: email,
    subject: `[KID A 문의] ${company} · ${interest}`, // 줄바꿈은 parseContact 에서 제거됨
    html,
  });

  if (error) {
    console.error("Resend error:", error);
    return fail(502, "Send failed"); // 내부 오류 내용은 밖으로 내보내지 않음
  }

  return NextResponse.json({ id: data?.id }, { status: 200 });
}
