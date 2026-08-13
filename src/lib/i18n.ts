export type Lang = "kr" | "en";

export type Copy = { kr: string; en: string };
export type HtmlCopy = { kr: string; en: string; isHtml: true };

export const t = (copy: Copy | HtmlCopy, lang: Lang) => copy[lang];

export const nav: Record<"company" | "services" | "contact", Copy> = {
  company: { kr: "회사소개", en: "Company" },
  services: { kr: "서비스", en: "Services" },
  contact: { kr: "문의하기", en: "Contact" },
};

export const hero = {
  message: {
    kr: "우리는 <span class='accent'>가능성</span>을 발견하고,<br/>스스로 성장하는 <span class='accent'>브랜드</span>를 만듭니다",
    en: "We discover <span class='accent'>possibility</span><br/>and build <span class='accent'>brands</span> that grow",
    isHtml: true as const,
  },
  desc: {
    kr: "키드에이는 새로운 가능성을 독립적인 사업으로 성장시키는 기업입니다",
    en: "Kid A grows new possibilities into independent businesses",
  },
  services: [
    { kr: "저조도 HDR 솔루션", en: "Low-light HDR Solution" },
    { kr: "디지털 보증", en: "Digital Warranty" },
    { kr: "브랜드 운영", en: "Brand Operation" },
    { kr: "시계 편집숍", en: "Watch Select Shop" },
  ] as Copy[],
  explore: { kr: "서비스 둘러보기", en: "Explore Services" },
};

export type CarouselLogo = { src: string; alt: string; w: number; h: number };

export const carouselCards: {
  href: string;
  category: Copy;
  title: string;
  image?: string;
  cta: Copy;
  logos?: CarouselLogo[];
}[] = [
  {
    href: "#noctview",
    category: { kr: "이미지·영상 솔루션", en: "Image & Video Solution" },
    title: "Noctview",
    image: "/carousel-1.png",
    cta: { kr: "서비스 둘러보기", en: "Explore" },
    logos: [{ src: "/noctview-logo.svg", alt: "Noctview", w: 663, h: 133 }],
  },
  {
    href: "#brand-operation",
    category: { kr: "브랜드 운영", en: "Brand Operation" },
    title: "TSAR BOMBA · INGERSOLL",
    image: "/carousel-2.png",
    cta: { kr: "서비스 둘러보기", en: "Explore" },
    logos: [
      { src: "/tsarbomba-logo.svg", alt: "TSAR BOMBA", w: 93, h: 43 },
      { src: "/ingersoll-logo.svg", alt: "INGERSOLL", w: 99, h: 33 },
    ],
  },
  {
    href: "#timehaus",
    category: { kr: "시계 편집숍", en: "Watch Select Shop" },
    title: "TIMEHAUS",
    image: "/carousel-3.png",
    cta: { kr: "서비스 둘러보기", en: "Explore" },
    logos: [{ src: "/timehaus-logo.svg", alt: "TIMEHAUS", w: 156, h: 21 }],
  },
  {
    href: "#lynq",
    category: { kr: "디지털 보증", en: "Digital Warranty" },
    title: "LYNQ.",
    image: "/carousel-4.png",
    cta: { kr: "서비스 둘러보기", en: "Explore" },
    logos: [{ src: "/lynq-logo.svg", alt: "LYNQ", w: 122, h: 33 }],
  },
];

export const method = {
  title: [
    { kr: "가능성을", en: "Discover", accent: true },
    { kr: "탐색하고", en: "possibility", accent: true },
    { kr: "경험으로", en: "into experience", accent: false },
    { kr: "완성합니다", en: "that lasts", accent: false },
  ] as (Copy & { accent: boolean })[],
  mission: {
    en: "MISSION",
    title: {
      kr: "독립적인 비즈니스로 성장시킵니다",
      en: "We grow independent businesses",
    },
    body: {
      kr: "시장과 고객 안에서 기회를 찾고 <br/>브랜드·서비스·플랫폼으로 구체화합니다.",
      en: "We find opportunities in markets and customer needs,then shape them into brands, services and platforms",
      isHtml: true as const,
    },
  },
  cards: [
    {
      title: { kr: "탐색", en: "EXPLORE" },
      pill: { kr: "현장에 깊이 들어가다", en: "Go deep into the field" },
      body: {
        kr: "시장과 고객의 맥락 속에서 제품과  <br/>기술의 본질을 이해합니다.",
        en: "We understand the essence of products and<br/>technology in the context of markets and customers",
        isHtml: true as const,
      },
    },
    {
      title: { kr: "정의", en: "REFRAME" },
      pill: { kr: "가능성을 새롭게 정의하다", en: "Reframe possibility" },
      body: {
        kr: "익숙한 시장을 새로운 관점으로 바라보며 <br/> 아직 발견되지 않은 기회를 찾아냅니다.",
        en: "We look at familiar markets from new perspectives<br/>to find undiscovered opportunities",
        isHtml: true as const,
      },
    },
    {
      title: { kr: "확장", en: "EXPAND" },
      pill: { kr: "서비스로 구현하다", en: "Realize as a service" },
      body: {
        kr: "익숙한 시장을 새로운 관점으로 바라보며  <br/>아직 발견되지 않은 기회를 찾아냅니다.",
        en: "We look at familiar markets from new perspectives<br/>to find undiscovered opportunities",
        isHtml: true as const,
      },
    },
  ],
};

export const serviceIntro = {
  kr: "하나의 기준과 ",
  en: "One standard, ",
  accent: { kr: "다양한 가능성", en: "many possibilities" },
};

export const possibility = {
  title: {
    kr: "가능성을 <span class='accent'>탐색</span>하고, 가치를 <span class='accent'>정의</span>하며,<br/>미래를 <span class='accent'>확장</span>하다",
    en: "<span class='accent'>Explore</span> possibility, <span class='accent'>Reframe</span> value,<br/><span class='accent'>Expand</span> the future",
    isHtml: true as const,
  },
  desc: {
    kr: "서로 다른 영역에서 시작해, 하나의 성장 구조로 연결됩니다.",
    en: "Starting from different fields, connected as one growth structure.",
  },
  divisionLabel: "DIVISION",
  phases: [
    {
      name: { kr: "탐색", en: "Explore" },
      sub: { kr: "새로운 가능성의 시작", en: "Beginning of new possibility" },
    },
    {
      name: { kr: "정의", en: "Reframe" },
      sub: { kr: "경험으로 연결하여 재정의", en: "Redefining through experience" },
    },
    {
      name: { kr: "확장", en: "Expand" },
      sub: { kr: "발견한 기회를 구현", en: "Realizing discovered opportunity" },
    },
  ],
  rows: [
    {
      brand: { kr: "녹트뷰", en: "Noctview" },
      explore: {
        kr: "어둠 속 가려진 시야와 정보",
        en: "Vision and information hidden in darkness",
      },
      reframe: {
        kr: "안 보이던 것이 선명해지는 시야",
        en: "A clearer view of what was invisible",
      },
      expand: {
        kr: "이미지 & 영상 솔루션",
        en: "Image & video solution",
      },
    },
    {
      brand: { kr: "링크", en: "LYNQ" },
      explore: {
        kr: "흩어진 보증과 제품 이력",
        en: "Scattered warranties and product history",
      },
      reframe: {
        kr: "구매 이후에도 이어지는 신뢰",
        en: "Trust that continues after purchase",
      },
      expand: {
        kr: "디지털 보증서 · 리세일 · A/S 인프라",
        en: "Digital warranty · Resale · Aftercare infrastructure",
      },
    },
    {
      brand: { kr: "타임하우스", en: "TIMEHAUS" },
      explore: {
        kr: "브랜드를 선택하는 새로운 기준",
        en: "New standards for choosing brands",
      },
      reframe: {
        kr: "폭 넓은 시계 브랜드를 만나는 방식",
        en: "A way to encounter diverse watch brands",
      },
      expand: {
        kr: "다양한 시계 브랜드 경험 플랫폼",
        en: "Diverse watch brand experience platform",
      },
    },
    {
      brand: { kr: "브랜드 운영", en: "Brand Operation" },
      explore: {
        kr: "브랜드의 가능성 발견",
        en: "Discovering the brand's possibility",
      },
      reframe: {
        kr: "브랜드 운영의 새로운 기준을 정의",
        en: "Defining new standards for brand operation",
      },
      expand: {
        kr: "브랜드를 지속 가능한 성장으로 연결",
        en: "Connecting the brand to sustainable growth",
      },
    },
  ],
};

export const noctview = {
  category: { kr: "이미지·영상 솔루션", en: "Image & Video Solution" },
  title: { kr: "녹트뷰", en: "NOCTVIEW" },
  desc: {
    kr: "저조도 환경에서 시야와 정보의 활용 가능성을 확장하는 이미지 & 영상 솔루션",
    en: "An image and video solution that expands visual information in low-light environments",
  },
  accent: {
    kr: "어둠의 한계를 넘어, 선명한 시야로",
    en: "Beyond darkness, into clarity",
  },
  siteUrl: "https://www.noctview.com/",
  siteLogo: "/noctview-logo-black.svg",
  compare: {
    before: { kr: "보정 전 · 저조도", en: "Before · Low light" },
    after: { kr: "보정 후 · NOCTVIEW", en: "After · NOCTVIEW" },
  },
  how: {
    title: { kr: "어떻게 동작하나요?", en: "How does it work?" },
    desc: {
      kr: "빛과 디테일을 분리한 뒤, 다시 균형을 맞춥니다.",
      en: "We separate light and detail, then rebalance them.",
    },
    steps: [
      {
        label: { kr: "원본", en: "Original" },
        image: "/noctview-detail-1.png",
        alt: "원본 저조도 이미지",
      },
      {
        label: { kr: "디테일 맵", en: "Detail Map" },
        image: "/noctview-detail-2.png",
        alt: "추출된 디테일 맵",
      },
      {
        label: { kr: "결과", en: "Result" },
        image: "/noctview-detail-3.png",
        alt: "최종 보정 결과",
      },
    ],
  },
  values: [
    {
      title: { kr: "경험", en: "Experience" },
      body: {
        kr: "저조도 환경에서 이미지를 다루며 기존 기술의 한계를 직접 경험했습니다",
        en: "We experienced the limits of existing technology while working with low-light imagery",
      },
    },
    {
      title: { kr: "발견", en: "Discovery" },
      body: {
        kr: "기존 기술만으로 포착하기 어려웠던 영역을 확인할 가능성을 발견했습니다",
        en: "We found ways to reveal areas conventional technology could not capture",
      },
    },
    {
      title: { kr: "확장", en: "Expansion" },
      body: {
        kr: "어두운 환경에서도 정보를 선명하게 확인하도록 시야를 확장합니다",
        en: "We expand visibility so information remains clear even in darkness",
      },
    },
  ],
};

export const lynq = {
  category: { kr: "디지털 보증서 플랫폼", en: "Digital Warranty Platform" },
  title: { kr: "링크", en: "LYNQ" },
  desc: {
    kr: "제품의 인증 정보와 고객 경험을 연결하는 디지털 보증서 플랫폼",
    en: "A digital warranty platform connecting product authentication and customer experience",
  },
  accent: {
    kr: "판매 이후에도 이어지는 신뢰",
    en: "Trust that continues after purchase",
  },
  siteUrl: "https://lynq.co.kr/",
  siteLogo: "/lynq-logo-color.svg",
  steps: [
    {
      title: { kr: "구매", en: "Purchase" },
      body: {
        kr: "구매와 동시에 디지털 보증서 발급",
        en: "Issue a digital warranty at purchase",
      },
    },
    {
      title: { kr: "보증", en: "Warranty" },
      body: {
        kr: "보증 정보가 제품·고객과 연결",
        en: "Connect warranty, product and customer",
      },
    },
    {
      title: { kr: "소유권 이전", en: "Ownership Transfer" },
      body: {
        kr: "소유권 이전 시 이력이 그대로 승계",
        en: "Carry history through ownership transfer",
      },
    },
    {
      title: { kr: "관리 및 A/S", en: "Care & Service" },
      body: {
        kr: "고객 관리와 A/S까지 하나의 흐름으로",
        en: "Connect care and service in one flow",
      },
    },
  ],
  values: [
    {
      title: { kr: "경험", en: "Experience" },
      body: {
        kr: "제품을 판매하고 고객에 대응하는 과정을 직접 수행했습니다",
        en: "We directly handled product sales and customer response",
      },
    },
    {
      title: { kr: "발견", en: "Discovery" },
      body: {
        kr: "판매 이후에도 브랜드와 고객의 관계를 더 오래 이어갈 방법이 필요하다는 점을 발견했습니다",
        en: "We saw the need for a lasting relationship beyond the sale",
      },
    },
    {
      title: { kr: "확장", en: "Expansion" },
      body: {
        kr: "인증 정보와 구매 이력, 사후 관리 경험을 디지털 환경에 연결합니다",
        en: "We connect authentication, purchase history and aftercare digitally",
      },
    },
  ],
  connected: {
    kicker: { kr: "하나로 연결된 기록", en: "Connected Record" },
    title: {
      kr: "제품과 함께 기록이 이어집니다",
      en: "Records that follow the product",
    },
    desc: {
      kr: "구매부터 사용, A/S, 소유권 이전까지 하나의 제품 이력으로 연결됩니다.",
      en: "From purchase to use, service and transfer — one continuous product history.",
    },
    items: [
      {
        title: { kr: "제품 ID와 보증", en: "Product ID & Warranty" },
        body: {
          kr: "구매자에게만 머무는 문서가 아니라 제품 자체의 첫 기록이 됩니다.",
          en: "Not just a document for the buyer, but the product's first record.",
        },
      },
      {
        title: { kr: "라이프 사이클 활성화", en: "Lifecycle Activation" },
        body: {
          kr: "점검과 수리 기록이 제품 ID에 축적되어 관리 상태를 증명합니다.",
          en: "Inspection and repair records accumulate on the product ID, proving care.",
        },
      },
      {
        title: { kr: "다음 소유자에게 전달", en: "Handoff to Next Owner" },
        body: {
          kr: "보증과 공식 기록이 제품의 라이프사이클에 남아, 소유자가 바뀌어도 신뢰할 수 있습니다.",
          en: "Warranty and official records remain in the product's lifecycle, trustworthy across owners.",
        },
      },
    ],
  },
  difference: {
    kicker: { kr: "차별점", en: "Difference" },
    title: {
      kr: "소유자가 바뀌어도 기록은 남습니다",
      en: "Records remain even when owners change",
    },
    desc: {
      kr: "기존 디지털 보증서는 소유자가 바뀌는 순간 이력이 끊깁니다.",
      en: "Traditional digital warranties break the moment ownership changes.",
    },
    before: {
      label: { kr: "기존 디지털 보증서", en: "Existing Digital Warranty" },
      caption: {
        kr: "소유자가 바뀌면 기록이 끊깁니다.",
        en: "Records break when ownership changes.",
      },
    },
    after: {
      label: { kr: "LYNQ", en: "LYNQ" },
      caption: {
        kr: "소유자 B도 제품의 라이프 사이클을 확인합니다.",
        en: "Owner B can also see the product lifecycle.",
      },
    },
    ownerA: { kr: "소유자 A", en: "Owner A" },
    ownerB: { kr: "소유자 B", en: "Owner B" },
  },
};

export const timehaus = {
  category: { kr: "온라인 시계 편집숍", en: "Online Watch Select Shop" },
  title: { kr: "타임하우스", en: "TIMEHAUS" },
  desc: {
    kr: "시계와 고객의 취향을 연결하는 온라인 시계 편집숍",
    en: "An online watch select shop connecting watches and personal taste",
  },
  accent: {
    kr: "시계를 선택하는 새로운 기준",
    en: "A new standard for choosing watches",
  },
  siteUrl: "https://timehaus.co.kr/",
  siteLabel: "TIMEHAUS",
  siteLogo: "/timehaus-logo-black.svg",
  editorial: [
    {
      wide: true,
      image: "/timehaus-1.png",
      title: {
        kr: "이달의 메종<br/>CITIZEN",
        en: "Maison of the Month<br/>CITIZEN",
        isHtml: true as const,
      },
      body: {
        kr: "빛으로 움직이는 기술과 정교한 설계를 중심으로, 시티즌의 대표 컬렉션을 새롭게 큐레이션했습니다",
        en: "A fresh curation of Citizen's signature collection, built around light-powered technology and precise design",
      },
    },
    {
      wide: false,
      image: "/timehaus-2.png",
      title: {
        kr: "가벼운 계절을 위한<br/>여름 시계",
        en: "Summer Watches<br/>for a Lighter Season",
        isHtml: true as const,
      },
      body: {
        kr: "여름의 옷차림과 일상에 자연스럽게 어울리는 워치를 한자리에서 만나보세요",
        en: "Discover watches that naturally complement summer style and daily life",
      },
    },
    {
      wide: false,
      image: "/timehaus-3.png",
      title: {
        kr: "주말을 위한<br/>스포츠 워치",
        en: "Sport Watches<br/>for the Weekend",
        isHtml: true as const,
      },
      body: {
        kr: "가벼운 외출과 활동적인 주말에 자연스럽게 어울리는 스포츠 워치를 만나보세요",
        en: "Meet sport watches made for active weekends and casual outings",
      },
    },
    {
      wide: true,
      image: "/timehaus-4.png",
      title: {
        kr: "일상을 정돈하는<br/>드레스 워치",
        en: "Dress Watches<br/>for Everyday Focus",
        isHtml: true as const,
      },
      body: {
        kr: "단정한 셔츠부터 가벼운 재킷까지, 매일의 오피스 룩을 완성하는 드레스 워치를 소개합니다",
        en: "Discover dress watches that complete the everyday office look",
      },
    },
  ],
  values: [
    {
      title: { kr: "경험", en: "Experience" },
      body: {
        kr: "다양한 시계를 유통하며 제품과 고객이 만나는 지점을 경험했습니다",
        en: "We experienced where watches and customers meet through distribution",
      },
    },
    {
      title: { kr: "발견", en: "Discovery" },
      body: {
        kr: "제품과 고객이 만날 수 있는 하나의 통로가 필요하다는 점을 발견했습니다",
        en: "We found the need for one place where products and customers connect",
      },
    },
    {
      title: { kr: "확장", en: "Expansion" },
      body: {
        kr: "시계를 선별해 소개하고, 고객이 자신의 기준으로 제품을 발견하도록 돕습니다",
        en: "We curate watches and help customers discover products by their own standards",
      },
    },
  ],
};

export const brandOperation = {
  kicker: {
    kr: "TSAR BOMBA · INGERSOLL",
    en: "TSAR BOMBA · INGERSOLL",
  },
  title: { kr: "브랜드 운영", en: "Brand Operation" },
  desc: {
    kr: "브랜드의 정체성을 지키며 국내 유통·콘텐츠·고객 경험을 함께 운영합니다.<br/>고유한 자리를 지키는 유통이 오래가는 성장을 만듭니다.",
    en: "We operate distribution, content and customer experience while protecting each brand's identity.<br/>Distribution that protects a brand's distinct position creates lasting growth.",
    isHtml: true as const,
  },
  partners: [
    {
      name: "TSAR BOMBA",
      logo: "/tsarbomba-logo-black.svg",
      href: "https://tsarbomba.co.kr/",
      w: 168,
      h: 78,
    },
    {
      name: "Ingersoll",
      logo: "/ingersoll-logo-black.svg",
      href: "https://ingersoll.co.kr/",
      w: 203,
      h: 67,
    },
    {
      name: "Saniderm",
      logo: "/saniderm-logo-black.svg",
      href: null as string | null,
      w: 203,
      h: 45,
    },
  ],
  featured: {
    id: "tsar",
    name: "TSAR BOMBA",
    logo: "/tsarbomba-logo.svg",
    image: "/brand-operation-section.png",
    title: {
      kr: "강한 조형 위에,<br/>나만의 조합을 완성합니다",
      en: "Build your own combination<br/>on a bold form",
      isHtml: true as const,
    },
    body: {
      kr: "헤드·베젤·크라운·스트랩을 조합하는 교체형 구조와 과감한 소재 대비로 자신만의 스타일을 설계합니다.",
      en: "Design your own style with an interchangeable structure and bold material contrasts.",
    },
    tags: [
      { kr: "교체형 시스템", en: "Interchangeable" },
      { kr: "카본 · 세라믹", en: "Carbon · Ceramic" },
    ] as Copy[],
    linkLabel: { kr: "차르봄바 스토어 보러가기", en: "Visit TSAR BOMBA store" },
    siteUrl: "https://tsarbomba.co.kr/",
  },
};

export const contact = {
  title: {
    line1: { kr: "브랜드의 가능성을", en: "Build your brand's" },
    line2: { kr: "함께 만듭니다", en: "next possibility" },
  },
  desc: {
    kr: "필요한 내용을 남겨주시면 확인 후 회신드립니다",
    en: "Leave the details and we will get back to you",
  },
  emailLabel: { kr: "이메일", en: "Email" },
  addressLabel: { kr: "주소", en: "Address" },
  address: {
    kr: "서울특별시 강동구 강동대로53길 22, 두울빌딩 401호",
    en: "401 Doo-ul Bldg., 22 Gangdong-daero 53-gil, Gangdong-gu, Seoul",
  },
  formTitle: {
    kr: "새로운 가능성에 대해 이야기해 주세요",
    en: "Tell us about the next possibility",
  },
  formDesc: {
    kr: "서로 다른 모습으로 시작된 사업이지만, 그 출발점에는 언제나 하나의 질문이 있습니다",
    en: "Every business begins with one shared question",
  },
  fields: {
    name: { kr: "이름 / 담당자 *", en: "Name / Contact *" },
    company: { kr: "회사 / 브랜드 *", en: "Company / Brand *" },
    email: { kr: "이메일 *", en: "Email *" },
    phone: { kr: "연락처 *", en: "Phone *" },
    interest: { kr: "관심 영역 *", en: "Area of Interest *" },
    project: { kr: "프로젝트 / 목표 *", en: "Project / Goal *" },
    interestPlaceholder: { kr: "선택해 주세요", en: "Please select" },
    projectPlaceholder: {
      kr: "함께 이루고 싶은 목표와 필요한 내용을 자유롭게 적어주세요",
      en: "Share your goals and the details you would like us to know",
    },
    namePlaceholder: { kr: "홍길동", en: "Jane Doe" },
    companyPlaceholder: { kr: "회사명 또는 브랜드명", en: "Company or brand name" },
    consent: {
      kr: "문의 처리를 위한 개인정보 수집 및 이용에 동의합니다",
      en: "I agree to the collection and use of personal information",
    },
    submit: { kr: "문의 보내기", en: "Send Inquiry" },
    status: {
      kr: "입력한 내용이 담긴 메일 작성 화면을 엽니다",
      en: "Opening your email draft",
    },
  },
  interests: [
    { kr: "이미지·영상 솔루션", en: "Image & Video Solution" },
    { kr: "디지털 보증", en: "Digital Warranty" },
    { kr: "브랜드 운영", en: "Brand Operation" },
    { kr: "시계 편집숍", en: "Watch Select Shop" },
  ] as Copy[],
};

export const footer = {
  desc: {
    kr: "경험 속에서 다음의 가능성을 발견하고, 그 가능성을 새로운 현실로 확장합니다",
    en: "We discover possibilities in experience and expand them into new realities",
  },
  inquiry: { kr: "프로젝트 문의", en: "Project Inquiry" },
  contactCta: { kr: "문의하기", en: "Contact" },
  sitesLabel: "Our Sites",
  sites: [
    { name: "Noctview", href: "https://www.noctview.com/" },
    { name: "LYNQ.", href: "https://lynq.co.kr/" },
    { name: "TSAR BOMBA", href: "https://tsarbomba.co.kr/" },
    { name: "INGERSOLL", href: "https://ingersoll.co.kr/" },
    { name: "TIMEHAUS", href: "https://timehaus.co.kr/" },
  ],
  toTop: { kr: "맨 위로 ↑", en: "Back to top ↑" },
};
