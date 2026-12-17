import type { Viewport } from "next";
import { LanguageProvider } from "@/components/common/LanguageProvider";
import { baseMetadata, baseViewport, getInitialLang, PRETENDARD_CSS } from "@/lib/site";
import { FIT_SCRIPT } from "@/lib/fit";
import "../globals.css";

/*
 * 회사 소개·문의하기(검정 배경) 전용 루트 레이아웃.
 * 데스크톱에선 페이지가 스크롤 없이 한 화면에 들어가도록 html/body 높이를 화면에 고정한다.
 */

export const metadata = baseMetadata;
export const viewport: Viewport = { ...baseViewport, themeColor: "#111111" };

export default async function SubLayout({ children }: { children: React.ReactNode }) {
  const lang = await getInitialLang();
  return (
    <html lang={lang === "en" ? "en" : "ko"} className="bg-night pc:h-full pc:overflow-hidden">
      <head>
        <link rel="stylesheet" href={PRETENDARD_CSS} />
      </head>
      <body
        className="flex min-h-screen flex-col bg-night font-sans break-keep text-white pc:h-full pc:min-h-0 pc:overflow-hidden"
        suppressHydrationWarning
      >
        <LanguageProvider initialLang={lang}>{children}</LanguageProvider>
        {/* 본문을 그리기 전에 화면 맞춤 축소를 먼저 적용 (src/lib/fit.ts) */}
        <script dangerouslySetInnerHTML={{ __html: FIT_SCRIPT }} />
      </body>
    </html>
  );
}
