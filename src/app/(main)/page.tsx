import { MainPage } from "@/components/main/MainPage";
import { organizationJsonLd } from "@/lib/site";

export default function Home() {
  return (
    <>
      {/* 검색엔진용 회사 정보 */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }} />
      <MainPage />
    </>
  );
}
