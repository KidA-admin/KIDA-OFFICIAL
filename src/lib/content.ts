import type { Copy } from "./i18n";

/* ───────── 공통 메뉴 ───────── */

export const nav = {
  brand: { kr: "브랜드 운영", en: "Brand Operation" },
  tech: { kr: "테크 솔루션", en: "Tech Solutions" },
  about: { kr: "회사 소개", en: "About" },
  contact: { kr: "문의하기", en: "Contact" },
  openMenu: { kr: "메뉴 열기", en: "Open menu" },
  closeMenu: { kr: "메뉴 닫기", en: "Close menu" },
} satisfies Record<string, Copy>;

/* ───────── 메인 · 브랜드 운영 슬라이드 ───────── */

export type BrandSlide = {
  key: string;
  eyebrow: string;
  title: Copy;
  cta: Copy;
  url: string;
  video: string;
  poster: string;
  /** 하단 로고 띠 */
  logo: { src: string; w: number; h: number; alt: string };
  /** 글자 색: 영상이 어두우면 dark */
  tone: "dark" | "light";
};

export const brandSlides: BrandSlide[] = [
  {
    key: "tsarbomba",
    eyebrow: "TSAR BOMBA",
    title: { kr: "전 세계 500만 명 이상이 선택한 브랜드", en: "Chosen by over 5 million people worldwide" },
    cta: { kr: "공식몰 바로가기", en: "Visit Official Store" },
    url: "https://tsarbomba.co.kr/",
    video: "/hero/tsarbomba.mp4",
    poster: "/hero/tsarbomba.jpg",
    logo: { src: "/brand/tsarbomba.png", w: 86, h: 43, alt: "TSAR BOMBA" },
    tone: "dark",
  },
  {
    key: "ingersoll",
    eyebrow: "Ingersoll",
    title: { kr: "1892년 미국에서 시작된 헤리티지", en: "An American heritage since 1892" },
    cta: { kr: "공식몰 바로가기", en: "Visit Official Store" },
    url: "https://ingersoll.kr/",
    video: "/hero/ingersoll.mp4",
    poster: "/hero/ingersoll.jpg",
    logo: { src: "/brand/ingersoll.png", w: 95, h: 35, alt: "Ingersoll 1892" },
    tone: "dark",
  },
  {
    key: "henson",
    eyebrow: "HENSON SHAVING",
    title: { kr: "캐나다 항공우주 기술로 완성한 정밀 면도기", en: "Precision razors built with Canadian aerospace engineering" },
    cta: { kr: "공식몰 바로가기", en: "Visit Official Store" },
    url: "https://hensonshaving.kr/",
    video: "/hero/henson.mp4",
    poster: "/hero/henson.jpg",
    logo: { src: "/brand/henson.png", w: 90, h: 30, alt: "Henson Shaving" },
    tone: "dark",
  },
  {
    key: "saniderm",
    eyebrow: "SANIDERM",
    title: { kr: "전세계 50개국이 선택한 필름 드레싱", en: "The film dressing trusted in 50 countries" },
    cta: { kr: "스토어 바로가기", en: "Visit Store" },
    url: "https://smartstore.naver.com/deepskin",
    video: "/hero/saniderm.mp4",
    poster: "/hero/saniderm.jpg",
    logo: { src: "/brand/saniderm.png", w: 132, h: 34, alt: "Saniderm Tattoo Care" },
    tone: "dark",
  },
];

/* ───────── 메인 · 테크 솔루션 챕터 ───────── */

export type TechChapter = {
  key: string;
  name: string;
  /** 제목. 줄바꿈은 \n */
  title: Copy;
  /** 설명. 데스크톱 줄바꿈은 \n */
  desc: Copy;
  cta: Copy;
  url: string;
  video: string;
  poster: string;
  /** 챕터 시작 때 가운데 뜨는 큰 로고 (lq/nv는 크기 조정용 클래스) */
  intro: { src: string; cls: string; w: number; h: number };
  /** 하단 로고 띠 */
  band: { src: string; w: number; h: number };
};

export const techChapters: TechChapter[] = [
  {
    key: "shofins",
    name: "SHOFINS",
    title: { kr: "해외 구매대행,\n전 세계 쇼핑을 한곳에", en: "Global shopping,\nall in one place" },
    desc: {
      kr: "조마샵, 이베이, 라쿠텐 등 다양한 쇼핑몰의 상품을 \n원화로 바로 결제하고, 현지 주문부터 국내 배송까지 \n한 화면에서 확인하세요.",
      en: "Buy from Jomashop, eBay, Rakuten and more, \npay in KRW, and track every step from overseas order \nto delivery in Korea on one screen.",
    },
    cta: { kr: "쇼핀즈 바로가기", en: "Visit SHOFINS" },
    url: "https://www.shofins.com/",
    video: "/tech/shofins.mp4",
    poster: "/tech/shofins.jpg",
    intro: { src: "/tech/shofins-intro.png", cls: "", w: 719, h: 118 },
    band: { src: "/tech/shofins-band.png", w: 133, h: 22 },
  },
  {
    key: "lynq",
    name: "LYNQ",
    title: { kr: "보증부터 A/S까지,\n제품의 모든 순간을 하나로", en: "From warranty to after-sales,\nevery moment of a product in one place" },
    desc: {
      kr: "주문과 동시에 디지털 보증서를 발급하고, \nA/S 접수부터 소유권 이전까지 제품의 이력을 \n한 화면에서 관리하세요.",
      en: "Issue a digital warranty the moment an order is placed, \nand manage a product's history, from repair requests \nto ownership transfer, on one screen.",
    },
    cta: { kr: "링크 바로가기", en: "Visit LYNQ" },
    url: "https://lynq-official-web.vercel.app/",
    video: "/tech/lynq.mp4",
    poster: "/tech/lynq.jpg",
    intro: { src: "/tech/lynq-intro.png", cls: "lq", w: 490, h: 131 },
    band: { src: "/tech/lynq-band.png", w: 82, h: 22 },
  },
  {
    key: "noctview",
    name: "Noctview",
    title: { kr: "빛은 번져도,\n순간은 선명하게", en: "Even as light blurs,\nthe moment stays sharp" },
    desc: {
      kr: "사진과 영상 속 빛 번짐과 노이즈를 줄이고, \n어둠과 역광에 가려진 원본의 디테일을 \nAI로 자연스럽게 되살립니다.",
      en: "Reduce glare and noise in photos and videos, \nand let AI naturally restore the details \nhidden by darkness and backlight.",
    },
    cta: { kr: "녹트뷰 바로가기", en: "Visit Noctview" },
    url: "https://noctview.com/",
    video: "/tech/noctview.mp4",
    poster: "/tech/noctview.jpg",
    intro: { src: "/tech/noctview-intro.png", cls: "nv", w: 779, h: 140 },
    band: { src: "/tech/noctview-band.png", w: 122, h: 22 },
  },
];

/* ───────── 회사 소개 ───────── */

export const about = {
  title: {
    kr: "키드에이는 데이터와 시장 현상을 기반으로 문제와 \n기회를 발견하고, 이를 바탕으로 자체 솔루션을 \n개발하거나 해외 브랜드를 국내에 도입해 운영합니다.",
    en: "Kid A uncovers problems and opportunities in data \nand market signals, then builds its own solutions \nor brings global brands to Korea and runs them.",
  },
  brandLinks: [
    { name: "TSAR BOMBA", url: "https://tsarbomba.co.kr/" },
    { name: "INGERSOLL", url: "https://ingersoll.kr/" },
    { name: "HENSON SHAVING", url: "https://hensonshaving.kr/" },
    { name: "SANIDERM", url: "https://smartstore.naver.com/deepskin" },
  ],
  techLinks: [
    { name: "SHOFINS", url: "https://www.shofins.com/" },
    { name: "LYNQ", url: "https://lynq-official-web.vercel.app/" },
    { name: "NOCTVIEW", url: "https://noctview.com/" },
  ],
} as const;

/* ───────── 문의하기 ───────── */

export const contact = {
  contactTitle: { kr: "연락처", en: "Contact" },
  emailLabel: { kr: "이메일", en: "Email" },
  telLabel: { kr: "전화", en: "Phone" },
  locationTitle: { kr: "위치", en: "Location" },
  formTitle: { kr: "문의하기", en: "Inquiry" },
  fields: {
    name: { label: { kr: "이름 / 담당자", en: "Name" }, placeholder: { kr: "홍길동", en: "Jane Doe" } },
    company: { label: { kr: "회사 / 브랜드", en: "Company / Brand" }, placeholder: { kr: "회사명 또는 브랜드명", en: "Company or brand name" } },
    email: { label: { kr: "이메일", en: "Email" }, placeholder: { kr: "you@brand.com", en: "you@brand.com" } },
    phone: { label: { kr: "연락처", en: "Phone" }, placeholder: { kr: "010-1234-5678", en: "010-1234-5678" } },
    interest: { label: { kr: "관심 영역", en: "Area of interest" }, placeholder: { kr: "선택해 주세요", en: "Please select" } },
    message: { label: { kr: "문의 내용", en: "Message" }, placeholder: { kr: "문의 또는 제안 내용을 자유롭게 작성해 주세요.", en: "Tell us about your inquiry or proposal." } },
  },
  interests: [
    { kr: "브랜드 국내 운영 · 유통", en: "Brand operation & distribution in Korea" },
    { kr: "테크 솔루션 (SHOFINS · LYNQ · NOCTVIEW)", en: "Tech solutions (SHOFINS · LYNQ · NOCTVIEW)" },
    { kr: "제휴 · 협업 제안", en: "Partnership & collaboration" },
    { kr: "기타", en: "Other" },
  ],
  errors: {
    required: { kr: "필수 입력 항목입니다.", en: "This field is required." },
    email: { kr: "이메일 주소를 확인해 주세요.", en: "Please check your email address." },
    phone: { kr: "연락처를 확인해 주세요.", en: "Please check your phone number." },
    interest: { kr: "관심 영역을 선택해 주세요.", en: "Please select an area of interest." },
    agree: { kr: "개인정보 수집 및 이용에 동의해 주세요.", en: "Please agree to the collection and use of personal information." },
  },
  agree: { kr: "문의 처리를 위한 개인정보 수집 및 이용에 동의합니다 (필수)", en: "I agree to the collection and use of my personal information to handle this inquiry (required)" },
  more: { kr: "자세히", en: "Details" },
  less: { kr: "접기", en: "Hide" },
  notice: [
    { dt: { kr: "수집 항목", en: "Items collected" }, dd: { kr: "이름 / 담당자, 회사 / 브랜드, 이메일, 연락처, 관심 영역, 문의 내용", en: "Name, company / brand, email, phone, area of interest, message" } },
    { dt: { kr: "수집 목적", en: "Purpose" }, dd: { kr: "문의 접수 및 답변, 처리 결과 안내", en: "Receiving and answering inquiries, and informing you of the outcome" } },
    { dt: { kr: "보유 기간", en: "Retention" }, dd: { kr: "문의 처리 완료 후 1년", en: "1 year after the inquiry is resolved" } },
  ],
  refuseTitle: { kr: "동의 거부", en: "Right to refuse" },
  refuseBefore: { kr: "동의하지 않으실 수 있으며, 이 경우 문의 접수가 어렵습니다. 자세한 내용은 ", en: "You may decline, but we will not be able to process your inquiry without it. See our " },
  refuseLink: { kr: "개인정보처리방침", en: "Privacy Policy" },
  refuseAfter: { kr: "을 확인해 주세요.", en: " for details." },
  send: { kr: "문의 보내기", en: "Send inquiry" },
  sending: { kr: "보내는 중…", en: "Sending…" },
  sendFail: {
    kr: "전송하지 못했습니다. 잠시 후 다시 시도하거나 creative@kid-a.co.kr로 메일 주세요.",
    en: "We couldn't send your inquiry. Please try again later or email creative@kid-a.co.kr.",
  },
  doneTitle: { kr: "문의를 남겨주셔서 감사합니다.", en: "Thank you for your inquiry." },
  doneBody: { kr: "확인 후 남겨주신 연락처로 답변드리겠습니다.", en: "We'll review it and get back to you shortly." },
  again: { kr: "새 문의 작성하기", en: "Write a new inquiry" },
};

/* ───────── 회사 정보 ───────── */

/* ───────── 404 ───────── */

export const notFound = {
  title: { kr: "요청하신 페이지를 \n찾을 수 없습니다.", en: "We couldn’t find \nthe page you’re looking for." },
  body: {
    kr: "주소가 잘못 입력되었거나, 페이지가 이동 또는 삭제되었을 수 있습니다.",
    en: "The address may be incorrect, or the page may have been moved or removed.",
  },
  home: { kr: "메인으로 가기", en: "Go to home" },
  contact: { kr: "문의하기", en: "Contact us" },
} satisfies Record<string, Copy>;

export const company = {
  email: "creative@kid-a.co.kr",
  tel: "070-5222-2335",
  address: { kr: "서울 강동구 강동대로53길 22, 401호 (05408)", en: "#401, 22, Gangdong-daero 53-gil, Gangdong-gu, Seoul (05408)" },
  mapTitle: {
    kr: "키드에이 위치 지도 (구글 지도): 서울 강동구 강동대로53길 22, 두울빌딩 401호",
    en: "Map to Kid A (Google Maps): #401, 22, Gangdong-daero 53-gil, Gangdong-gu, Seoul",
  },
  mapSrc:
    "https://www.google.com/maps?q=%EC%84%9C%EC%9A%B8%20%EA%B0%95%EB%8F%99%EA%B5%AC%20%EA%B0%95%EB%8F%99%EB%8C%80%EB%A1%9C53%EA%B8%B8%2022%20%EB%91%90%EC%9A%B8%EB%B9%8C%EB%94%A9&hl=ko&z=16&output=embed",
  copyright: "© 2026 KID A Co., Ltd. All Rights Reserved.",
};
