import { ContactPage } from "@/components/sub/ContactPage";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "문의하기",
  description: "브랜드 국내 운영·유통, 테크 솔루션(SHOFINS · LYNQ · NOCTVIEW), 제휴·협업 제안 등 키드에이에 문의를 남겨 주세요.",
  path: "/contact",
});

export default function Page() {
  return <ContactPage />;
}
