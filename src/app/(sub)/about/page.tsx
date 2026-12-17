import { AboutPage } from "@/components/sub/AboutPage";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "회사 소개",
  description: "키드에이는 데이터와 시장 현상을 기반으로 문제와 기회를 발견하고, 자체 솔루션을 개발하거나 해외 브랜드를 국내에 도입해 운영합니다.",
  path: "/about",
});

export default function Page() {
  return <AboutPage />;
}
