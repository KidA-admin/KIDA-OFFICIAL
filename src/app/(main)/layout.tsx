import type { Viewport } from "next";
import { LanguageProvider } from "@/components/common/LanguageProvider";
import { baseMetadata, baseViewport, getInitialLang, PRETENDARD_CSS } from "@/lib/site";
import "../globals.css";

/*
 * 메인(흰 배경) 전용 루트 레이아웃.
 * 회사 소개·문의하기는 검정 배경이라 html/body 스타일이 달라서 (sub) 그룹으로 분리했다.
 */

export const metadata = baseMetadata;
export const viewport: Viewport = { ...baseViewport, themeColor: "#ffffff" };

export default async function MainLayout({ children }: { children: React.ReactNode }) {
  const lang = await getInitialLang();
  return (
    <html lang={lang === "en" ? "en" : "ko"} className="h-full">
      <head>
        <link rel="stylesheet" href={PRETENDARD_CSS} />
      </head>
      <body className="h-full bg-white font-sans text-ink" suppressHydrationWarning>
        <LanguageProvider initialLang={lang}>{children}</LanguageProvider>
      </body>
    </html>
  );
}
