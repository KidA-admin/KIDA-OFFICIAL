import type { Metadata, Viewport } from "next";
import { NotFoundPage } from "@/components/sub/NotFoundPage";
import { SubDocument } from "@/components/sub/SubDocument";
import { baseMetadata, baseViewport, getInitialLang } from "@/lib/site";
import "./globals.css";

/*
 * 없는 주소로 들어왔을 때의 404 화면 (사이트 전체 공통).
 * 루트 레이아웃이 두 개(메인 / 회사 소개·문의하기)라 일반 not-found 대신 global-not-found 를 쓴다.
 */

export const metadata: Metadata = {
  ...baseMetadata,
  title: "페이지를 찾을 수 없습니다",
  robots: { index: false, follow: true },
};
export const viewport: Viewport = { ...baseViewport, themeColor: "#111111" };

export default async function GlobalNotFound() {
  const lang = await getInitialLang();
  return (
    <SubDocument lang={lang}>
      <NotFoundPage />
    </SubDocument>
  );
}
