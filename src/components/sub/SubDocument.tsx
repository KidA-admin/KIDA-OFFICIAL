import { LanguageProvider } from "@/components/common/LanguageProvider";
import type { Lang } from "@/lib/i18n";
import { FIT_SCRIPT } from "@/lib/fit";
import { PRETENDARD_CSS } from "@/lib/site";

/*
 * 검정 배경 화면(회사 소개·문의하기·404)의 html/body 틀.
 * 데스크톱에선 페이지가 스크롤 없이 한 화면에 들어가도록 html/body 높이를 화면에 고정한다.
 */
export function SubDocument({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html lang={lang === "en" ? "en" : "ko"} className="bg-night pc:h-full pc:overflow-hidden">
      {/* App Router 루트 html 이라 <head> 직접 사용 (규칙은 Pages Router 용) */}
      {/* eslint-disable-next-line @next/next/no-head-element */}
      <head>
        <link rel="stylesheet" href={PRETENDARD_CSS} />
      </head>
      <body
        className="flex min-h-svh flex-col bg-night font-sans break-keep text-white pc:h-full pc:min-h-0 pc:overflow-hidden"
        suppressHydrationWarning
      >
        <LanguageProvider initialLang={lang}>{children}</LanguageProvider>
        {/* 본문을 그리기 전에 화면 맞춤 축소를 먼저 적용 (src/lib/fit.ts) */}
        <script dangerouslySetInnerHTML={{ __html: FIT_SCRIPT }} />
      </body>
    </html>
  );
}
