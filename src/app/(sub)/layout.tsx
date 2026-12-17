import type { Viewport } from "next";
import { SubDocument } from "@/components/sub/SubDocument";
import { baseMetadata, baseViewport, getInitialLang } from "@/lib/site";
import "../globals.css";

/* 회사 소개·문의하기(검정 배경) 전용 루트 레이아웃 */

export const metadata = baseMetadata;
export const viewport: Viewport = { ...baseViewport, themeColor: "#111111" };

export default async function SubLayout({ children }: { children: React.ReactNode }) {
  const lang = await getInitialLang();
  return <SubDocument lang={lang}>{children}</SubDocument>;
}
