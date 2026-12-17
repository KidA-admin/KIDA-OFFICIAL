import type { Metadata, Viewport } from "next";
import { cookies } from "next/headers";
import { LANG_COOKIE, parseLang } from "./i18n";

export const SITE_URL = "https://kid-a.co.kr";

export const PRETENDARD_CSS =
  "https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css";

const description =
  "키드에이는 데이터와 시장 현상을 기반으로 문제와 기회를 발견하고, 자체 솔루션을 개발하거나 해외 브랜드를 국내에 도입해 운영합니다. TSAR BOMBA · INGERSOLL · HENSON SHAVING · SANIDERM · SHOFINS · LYNQ · NOCTVIEW";

export const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "KID A", template: "%s | KID A" },
  description,
  openGraph: { title: "KID A", description, type: "website", locale: "ko_KR" },
  icons: { icon: "/brand/kida-logo-black.png" },
};

export const baseViewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

/** 쿠키(직접 고른 언어 또는 middleware가 IP로 정한 값)에서 첫 언어 읽기 */
export async function getInitialLang() {
  const store = await cookies();
  return parseLang(store.get(LANG_COOKIE)?.value);
}
