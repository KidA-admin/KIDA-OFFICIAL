import { NextResponse, type NextRequest } from "next/server";
import { LANG_COOKIE } from "@/lib/i18n";

const YEAR_IN_SECONDS = 60 * 60 * 24 * 365;

/*
 * 첫 방문 언어 정하기.
 * - 직접 고른 언어(쿠키)가 있으면 그대로
 * - 없으면 접속 국가로: 한국이거나 국가를 알 수 없으면(로컬 개발 등) 한국어, 그 외는 영어
 */
export function middleware(request: NextRequest) {
  if (request.cookies.get(LANG_COOKIE)) {
    return NextResponse.next();
  }

  // Vercel 이 접속 IP로 국가 코드를 넣어 준다 (로컬에는 없음)
  const country = (request.headers.get("x-vercel-ip-country") ?? "").toUpperCase();
  const lang = country && country !== "KR" ? "en" : "kr";

  // 이번 요청을 그리는 서버도 이 값을 보도록 요청 쿠키에도 넣는다 (없으면 첫 화면만 한국어로 뜸)
  request.cookies.set(LANG_COOKIE, lang);
  const response = NextResponse.next({ request: { headers: request.headers } });
  response.cookies.set(LANG_COOKIE, lang, {
    maxAge: YEAR_IN_SECONDS,
    path: "/",
    sameSite: "lax",
  });
  return response;
}

export const config = {
  // 페이지 요청에만 (정적 파일·API 제외)
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
