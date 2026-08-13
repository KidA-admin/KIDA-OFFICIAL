import { NextResponse, type NextRequest } from "next/server";

const COOKIE_NAME = "preferred-lang";
const YEAR_IN_SECONDS = 60 * 60 * 24 * 365;

export function middleware(request: NextRequest) {
  // Respect existing preference — user's explicit choice always wins
  if (request.cookies.get(COOKIE_NAME)) {
    return NextResponse.next();
  }

  // Vercel auto-injects x-vercel-ip-country from the requester's IP
  const country = (request.headers.get("x-vercel-ip-country") ?? "").toUpperCase();
  const lang = country === "KR" ? "kr" : "en";

  const response = NextResponse.next();
  response.cookies.set(COOKIE_NAME, lang, {
    maxAge: YEAR_IN_SECONDS,
    path: "/",
    sameSite: "lax",
  });
  return response;
}

export const config = {
  // Match all page routes, skip static assets and API
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
