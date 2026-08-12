# Kid A

키드에이 원페이지 홍보 사이트 — Next.js 15 (App Router) · TypeScript · Tailwind CSS v4.

## 개발

```bash
npm install
npm run dev
```

http://localhost:3000 접속.

## 배포

Vercel과 연결된 GitHub 리포지토리에 푸시하면 자동 배포됩니다. 최초 배포는 [vercel.com/new](https://vercel.com/new)에서 이 리포지토리를 import 하세요.

## 구조

```
src/
  app/
    layout.tsx     # 루트 레이아웃 + LanguageProvider 주입
    page.tsx       # 원페이지 조립
    globals.css    # Tailwind + CSS 변수
  components/
    Header.tsx           # 고정 헤더, KR/EN 토글, 스크롤 스파이
    Hero.tsx             # 히어로 카피 + 서비스 캐러셀
    Method.tsx           # sticky 좌측 타이틀 + 카드 스택
    ServiceIntro.tsx     # "하나의 기준과 다양한 가능성" 인트로
    Noctview.tsx         # 전/후 이미지 비교 슬라이더
    Lynq.tsx             # 타임라인 + 폰 목업
    Timehaus.tsx         # 에디토리얼 그리드
    BrandOperation.tsx   # 브랜드 스위처
    Contact.tsx          # 문의 폼 (mailto 서브밋)
    Footer.tsx
    ScrollProgress.tsx
    BackToTop.tsx
    ServiceCarousel.tsx
    Reveal.tsx           # 인터섹션 옵저버 래퍼
    LanguageProvider.tsx # 한/영 컨텍스트
    T.tsx                # 번역 텍스트 헬퍼
  lib/
    i18n.ts        # 모든 카피(한/영)
```

## 향후 작업

- 각 섹션의 실제 이미지/영상을 `public/`에 추가하고 CSS 그라디언트 자리에 `<Image>`로 교체
- Pretendard를 `next/font/local`로 셀프호스팅해서 폰트 CDN 의존 제거
- 문의 폼을 Vercel Serverless Function + 이메일 발송(Resend 등)으로 대체 가능
