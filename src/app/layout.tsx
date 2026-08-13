import type { Metadata, Viewport } from "next";
import { cookies } from "next/headers";
import { LanguageProvider } from "@/components/LanguageProvider";
import type { Lang } from "@/lib/i18n";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kid A — What Comes Next",
  description:
    "키드에이는 새로운 가능성을 독립적인 사업으로 성장시키는 기업입니다. Noctview · LYNQ · TIMEHAUS · TSAR BOMBA · INGERSOLL 1892.",
  metadataBase: new URL("https://kid-a.co.kr"),
  openGraph: {
    title: "Kid A — What Comes Next",
    description:
      "키드에이는 새로운 가능성을 독립적인 사업으로 성장시키는 기업입니다.",
    type: "website",
    locale: "ko_KR",
  },
  icons: { icon: "/kid-a-logo.svg" },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const preferred = cookieStore.get("preferred-lang")?.value;
  const initialLang: Lang = preferred === "en" ? "en" : "kr";

  return (
    <html lang={initialLang === "en" ? "en" : "ko"}>
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css"
        />
      </head>
      <body suppressHydrationWarning>
        <LanguageProvider initialLang={initialLang}>{children}</LanguageProvider>
      </body>
    </html>
  );
}
