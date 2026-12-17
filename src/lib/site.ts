import type { Metadata, Viewport } from "next";
import { cookies } from "next/headers";
import { LANG_COOKIE, parseLang } from "./i18n";

/** 대표 주소 (kid-a.co.kr 은 www 로 넘어간다) */
export const SITE_URL = "https://www.kid-a.co.kr";
const SITE_NAME = "KID A";

export const PRETENDARD_CSS =
  "https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css";

const description =
  "키드에이는 데이터와 시장 현상을 기반으로 문제와 기회를 발견하고, 자체 솔루션을 개발하거나 해외 브랜드를 국내에 도입해 운영합니다. TSAR BOMBA · INGERSOLL · HENSON SHAVING · SANIDERM · SHOFINS · LYNQ · NOCTVIEW";

/**
 * 링크 공유 미리보기 이미지 (public/og.png, 1200×630).
 * 카카오 등은 이미지 주소별로 오래 저장해 두므로, 이미지를 바꾸면 v 값을 올려 새 주소로 인식하게 한다.
 */
const OG_VERSION = 2;
const ogImage = { url: `/og.png?v=${OG_VERSION}`, width: 1200, height: 630, alt: "KID A" };

/**
 * 페이지별 메타데이터. openGraph·twitter 는 하위 페이지에서 통째로 덮어써지므로
 * 페이지마다 이 함수로 만들어 공통 항목(이미지 등)이 빠지지 않게 한다.
 */
export function pageMetadata({ title, description: desc = description, path }: { title?: string; description?: string; path: string }): Metadata {
  const ogTitle = title ? `${title} | ${SITE_NAME}` : `${SITE_NAME} | 키드에이`;
  return {
    ...(title ? { title } : {}),
    description: desc,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: "ko_KR",
      alternateLocale: ["en_US"],
      url: path,
      title: ogTitle,
      description: desc,
      images: [ogImage],
    },
    twitter: { card: "summary_large_image", title: ogTitle, description: desc, images: [ogImage.url] },
  };
}

export const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${SITE_NAME} | 키드에이`, template: `%s | ${SITE_NAME}` },
  applicationName: SITE_NAME,
  keywords: ["키드에이", "KID A", "키드에이 주식회사", "브랜드 운영", "해외 브랜드 국내 유통", "TSAR BOMBA", "INGERSOLL", "HENSON SHAVING", "SANIDERM", "SHOFINS", "LYNQ", "NOCTVIEW"],
  authors: [{ name: "키드에이 주식회사", url: SITE_URL }],
  publisher: "키드에이 주식회사",
  formatDetection: { telephone: false, email: false, address: false },
  robots: { index: true, follow: true },
  // 검색엔진 소유 확인 (구글 서치 콘솔 · 네이버 서치어드바이저, https://www.kid-a.co.kr)
  verification: {
    google: "fhfBenBSttZCXLrzFGioWrL2i3UF8nii7mIPiG65wzg",
    other: { "naver-site-verification": "2f3b9ca74e0c1734a93f9034a3453e9ad5b1a184" },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "32x32 48x48" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
      { url: "/icon-512.png", type: "image/png", sizes: "512x512" },
    ],
    apple: { url: "/apple-touch-icon.png", sizes: "180x180" },
  },
  ...pageMetadata({ path: "/" }),
};

/** 검색엔진용 회사 정보 (JSON-LD). 메인 페이지에 넣는다 */
export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_NAME,
  alternateName: ["키드에이", "키드에이 주식회사"],
  url: SITE_URL,
  logo: `${SITE_URL}/icon-512.png`,
  email: "creative@kid-a.co.kr",
  telephone: "+82-70-5222-2335",
  address: {
    "@type": "PostalAddress",
    streetAddress: "강동대로53길 22, 401호",
    addressLocality: "강동구",
    addressRegion: "서울특별시",
    postalCode: "05408",
    addressCountry: "KR",
  },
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
