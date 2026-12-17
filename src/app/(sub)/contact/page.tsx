import type { Metadata } from "next";
import { ContactPage } from "@/components/sub/ContactPage";

export const metadata: Metadata = { title: "문의하기" };

export default function Page() {
  return <ContactPage />;
}
