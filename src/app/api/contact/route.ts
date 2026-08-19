import { NextResponse } from "next/server";
import { Resend } from "resend";

const INBOX = "creative@kid-a.co.kr";

function escape(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body) {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }

  const { name, company, email, phone, interest, project } = body as Record<
    string,
    string | undefined
  >;

  if (!name || !company || !email || !phone || !interest || !project) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const domain = process.env.RESEND_EMAIL_DOMAIN;
  if (!apiKey || !domain) {
    return NextResponse.json(
      { error: "Resend not configured" },
      { status: 500 },
    );
  }
  const resend = new Resend(apiKey);

  const html = `
    <div style="font-family:Pretendard,system-ui,sans-serif;line-height:1.7;color:#111">
      <h2 style="margin:0 0 16px">새 문의가 도착했습니다</h2>
      <table cellpadding="6" style="border-collapse:collapse;font-size:14px">
        <tr><td style="color:#777">이름 / 담당자</td><td><b>${escape(name)}</b></td></tr>
        <tr><td style="color:#777">회사 / 브랜드</td><td>${escape(company)}</td></tr>
        <tr><td style="color:#777">이메일</td><td><a href="mailto:${escape(email)}">${escape(email)}</a></td></tr>
        <tr><td style="color:#777">연락처</td><td>${escape(phone)}</td></tr>
        <tr><td style="color:#777">관심 영역</td><td>${escape(interest)}</td></tr>
      </table>
      <h3 style="margin:24px 0 8px">문의 내용</h3>
      <div style="white-space:pre-wrap;padding:16px;background:#f6f7fb;border-radius:12px">${escape(project)}</div>
    </div>
  `;

  const { data, error } = await resend.emails.send({
    from: `KID A 문의 <kid-a-contact@${domain}>`,
    to: [INBOX],
    replyTo: email,
    subject: `[KID A 문의] ${company} · ${interest}`,
    html,
  });

  if (error) {
    console.error("Resend error:", error);
    return NextResponse.json({ error: error.message }, { status: 502 });
  }

  return NextResponse.json({ id: data?.id }, { status: 200 });
}
