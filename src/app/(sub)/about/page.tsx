import type { Metadata } from "next";
import { AboutPage } from "@/components/sub/AboutPage";

export const metadata: Metadata = { title: "회사 소개" };

export default function Page() {
  return <AboutPage />;
}
