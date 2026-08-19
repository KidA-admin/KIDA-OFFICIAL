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
    kr: "브랜드의 <span class='accent'>가능성</span>을<br/><span class='accent'>현실의 성장</span>으로 연결합니다.",
    en: "We discover <span class='accent'>possibility</span><br/>and build <span class='accent'>brands</span> that grow",
    isHtml: true as const,
  },
  desc: {
    kr: "브랜드를 직접 운영하며 시장과 고객을 경험하고, 그 과정에서 축적한 실행력을 바탕으로 브랜드의 성장을 함께 만들어갑니다.",
    en: "Kid A grows new possibilities into independent businesses",
  },
  services: [
    { kr: "디지털 보증", en: "Digital Warranty" },
    { kr: "브랜드 유통·운영", en: "Brand Operation" },
    { kr: "이미지·영상 솔루션", en: "Low-light HDR Solution" },
  ] as Copy[],
  explore: { kr: "서비스 둘러보기", en: "Explore Services" },
};

export type CarouselLogo = { src: string; alt: string; w: number; h: number };

export type CarouselTag = { label: Copy; bg: string; text: string };

export type CarouselTheme = {
  cardBg: string;
  text: string;
  muted: string;
  accent: string;
  imageBg: string;
};

export const carouselCards: {
  href: string;
  category: Copy;
  title: string;
  accent: Copy;
  description: Copy;
  chips: CarouselTag[];
  theme: CarouselTheme;
  cta: Copy;
  image?: string;
  logos?: CarouselLogo[];
}[] = [
  {
    href: "#noctview",
    category: { kr: "이미지·영상 솔루션", en: "Image & Video Solution" },
    title: "Noctview",
    accent: {
      kr: "어둠의 한계를 넘어,\n선명한 시야로",
      en: "Beyond darkness,\ninto clarity",
    },
    description: {
      kr: "저조도 환경에서 가려진 시야와 정보를 더 선명하게 복원합니다.",
      en: "An image & video solution that extends visibility in low-light environments.",
    },
    chips: [
      {
        label: { kr: "이미지·영상 솔루션", en: "Image & Video" },
        bg: "#ede4ff",
        text: "#4a2fc9",
      },
      {
        label: { kr: "Low-light HDR", en: "Low-light HDR" },
        bg: "#4a2fc9",
        text: "#ffffff",
      },
    ],
    theme: {
      cardBg: "#ffffff",
      text: "#150b38",
      muted: "#5f5580",
      accent: "#6b4ce6",
      imageBg:
        "linear-gradient(135deg, #f2ebff 0%, #d0bcff 100%)",
    },
    cta: { kr: "서비스 둘러보기", en: "Explore" },
    image: "/carousel-1.png",
    logos: [{ src: "/noctview-logo-black.svg", alt: "Noctview", w: 663, h: 133 }],
  },
  {
    href: "#brand-operation",
    category: { kr: "브랜드 유통·운영", en: "Brand Operation" },
    title: "TSAR BOMBA · INGERSOLL · SANIDERM",
    accent: {
      kr: "브랜드의 정체성을 지키며\n오래 성장시킵니다",
      en: "We grow brands\nwhile keeping their identity",
    },
    description: {
      kr: "브랜드의 가치를 국내 시장과 고객에게 연결합니다.",
      en: "We operate distribution, content and customer experience while protecting each brand's identity.",
    },
    chips: [
      {
        label: { kr: "브랜드 유통·운영", en: "Brand Operation" },
        bg: "#fce7dd",
        text: "#8a3427",
      },
      {
        label: { kr: "TSAR BOMBA · INGERSOLL · SANIDERM", en: "TSAR BOMBA · INGERSOLL · SANIDERM" },
        bg: "#8a3427",
        text: "#ffffff",
      },
    ],
    theme: {
      cardBg: "#ffffff",
      text: "#1b1310",
      muted: "#6b5b53",
      accent: "#b0553f",
      imageBg:
        "linear-gradient(135deg, #f9ece3 0%, #f0ccb8 100%)",
    },
    cta: { kr: "서비스 둘러보기", en: "Explore" },
    image: "/carousel-2.png",
    logos: [
      { src: "/tsarbomba-logo-black.svg", alt: "TSAR BOMBA", w: 93, h: 43 },
      { src: "/ingersoll-logo-black.svg", alt: "INGERSOLL", w: 99, h: 33 },
      { src: "/saniderm-logo-black.svg", alt: "SANIDERM", w: 99, h: 33 }
    ],
  },
  {
    href: "#lynq",
    category: { kr: "디지털 보증", en: "Digital Warranty" },
    title: "LYNQ.",
    accent: {
      kr: "구매 이후에도\n이어지는 신뢰",
      en: "Trust that continues\nafter purchase",
    },
    description: {
      kr: "제품과 고객, 보증과 관리 이력을 하나로 연결합니다.",
      en: "Digital warranty and product history connect trust after purchase.",
    },
    chips: [
      {
        label: { kr: "디지털 보증", en: "Digital Warranty" },
        bg: "#ffe4d9",
        text: "#ef3b00",
      },
      {
        label: { kr: "리세일 · A/S", en: "Resale · Aftercare" },
        bg: "#ef3b00",
        text: "#ffffff",
      },
    ],
    theme: {
      cardBg: "#ffffff",
      text: "#1a0e0a",
      muted: "#6b5a52",
      accent: "#ef3b00",
      imageBg:
        "linear-gradient(135deg, #ffece2 0%, #ffc6ac 100%)",
    },
    cta: { kr: "서비스 둘러보기", en: "Explore" },
    image: "/carousel-4.png",
    logos: [{ src: "/lynq-logo-color.svg", alt: "LYNQ", w: 122, h: 33 }],
  },
];

export const method = {
  title: [
    { kr: "직접 운영하고,", en: "We operate directly,", accent: true },
    { kr: "고객과 연결하며,", en: "connect with customers,", accent: true },
    { kr: "성장의 방법을", en: "and find ways", accent: false },
    { kr: "찾습니다", en: "to grow", accent: false },
  ] as (Copy & { accent: boolean })[],
  intro: {
    kr: "키드에이는 브랜드를 직접 운영하며 시장과 고객의 반응을 경험합니다.<br/><br/>제품을 판매하고 브랜드를 운영하며 고객의 목소리를 듣고, 그 과정에서 브랜드와 고객에게 필요한 변화와 새로운 가능성을 발견합니다.",
    en: "KID A operates brands directly and learns from real market and customer responses.<br/><br/>By selling products, running brands and listening to customers, we discover the changes and new possibilities that brands and customers need.",
    isHtml: true as const,
  },
  mission: {
    en: "MISSION",
    title: {
      kr: "브랜드의 가치를 고객 경험과 성장으로 연결합니다",
      en: "We connect brand value to customer experience and growth",
    },
    body: {
      kr: "브랜드가 가진 정체성과 가치를 지키면서 시장과 고객에게 효과적으로 전달될 수 있는 방법을 함께 만들어갑니다.<br/>단순한 유통이나 판매에 그치지 않고 브랜드 운영 전반에서 지속 가능한 성장 구조를 구축합니다.",
      en: "We protect each brand's identity and value while finding effective ways to communicate them to markets and customers.<br/>Beyond distribution and sales, we build sustainable growth structures across the entire brand operation.",
      isHtml: true as const,
    },
  },
  cards: [
    {
      title: { kr: "운영", en: "OPERATE" },
      pill: { kr: "시장 안에서 직접 경험합니다", en: "Experience the market directly" },
      body: {
        kr: "브랜드의 유통과 판매, 콘텐츠, 고객 경험을 직접 운영하며<br/>시장과 고객이 실제로 어떻게 반응하는지 확인합니다.",
        en: "We directly operate distribution, sales, content and customer experience<br/>to understand how markets and customers actually respond.",
        isHtml: true as const,
      },
    },
    {
      title: { kr: "연결", en: "CONNECT" },
      pill: { kr: "브랜드와 고객의 목소리를 잇습니다", en: "Connect brands and customers" },
      body: {
        kr: "브랜드가 전달하고자 하는 가치와 고객이 기대하는 제품과 서비스를 연결합니다.<br/>지속적인 소통을 통해 만족과 신뢰를 쌓아갑니다.",
        en: "We connect the value a brand wants to convey with the products and services customers expect,<br/>building satisfaction and trust through ongoing communication.",
        isHtml: true as const,
      },
    },
    {
      title: { kr: "발견", en: "DISCOVER" },
      pill: { kr: "필요한 변화와 기회를 찾습니다", en: "Find change and opportunity" },
      body: {
        kr: "브랜드를 직접 운영하고 고객과 소통하는 과정에서 제품과 서비스에 필요한 변화와 새로운 기회를 발견합니다.<br/>현장에서 얻은 경험과 고객의 목소리를 바탕으로 운영에 필요한 변화와 새로운 기회를 찾아갑니다.",
        en: "By operating brands directly and communicating with customers, we discover changes and new opportunities for products and services.<br/>Field experience and customer voices guide the changes and opportunities needed in operation.",
        isHtml: true as const,
      },
    },
    {
      title: { kr: "확장", en: "EXPAND" },
      pill: { kr: "발견한 가능성을 서비스로 구현합니다", en: "Turn possibility into services" },
      body: {
        kr: "운영 과정에서 발견한 문제와 필요를 해결할 방법을 새로운 서비스와 플랫폼으로 구체화합니다.<br/>브랜드의 성장을 지원하는 동시에 고객에게 더 나은 경험을 제공할 수 있는 방법을 만들어갑니다.",
        en: "We turn problems and needs discovered through operation into new services and platforms.<br/>These solutions support brand growth while creating better customer experiences.",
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
    kr: "브랜드 운영에서 얻은 경험을<br/><span class='accent'>새로운 가치와 서비스</span>로 확장합니다.",
    en: "We expand the experience gained from brand operation<br/>into <span class='accent'>new value and services</span>.",
    isHtml: true as const,
  },
  desc: {
    kr: "시장과 고객을 직접 경험하고, 필요한 것을 발견해 실행 가능한 사업으로 발전시킵니다.",
    en: "We experience markets and customers directly, discover what is needed and develop it into viable businesses.",
  },
  body: {
    kr: "키드에이의 사업은 서로 다른 영역으로 확장되어 있지만, 브랜드와 고객이 만나는 현장에서 시작되었다는 공통점을 가지고 있습니다.<br/>브랜드를 운영하며 축적한 경험과 고객의 목소리를 바탕으로 제품의 구매 이후 경험부터 브랜드 성장, 새로운 기술과 서비스까지 사업 영역을 확장합니다.",
    en: "KID A's businesses span different fields, but all begin where brands meet customers.<br/>Experience gained through brand operation and customer voices expands into post-purchase experiences, brand growth, new technologies and services.",
    isHtml: true as const,
  },
  divisionLabel: "DIVISION",
  phases: [
    {
      name: { kr: "연결", en: "Connect" },
      sub: { kr: "브랜드와 고객, 제품과 경험을 연결", en: "Connect brands, customers, products and experiences" },
      desc: { kr: "고객이 브랜드를 처음 접하는 순간부터 구매 이후까지 하나의 흐름으로 이어지는 구조를 만듭니다.", en: "Create one continuous journey from first brand contact through post-purchase." },
    },
    {
      name: { kr: "운영", en: "Operate" },
      sub: { kr: "시장 안에서 브랜드를 직접 운영", en: "Operate brands directly in the market" },
      desc: { kr: "유통·판매·콘텐츠·고객 경험을 직접 운영하며 브랜드가 성장할 수 있는 기반을 만듭니다.", en: "Operate distribution, sales, content and customer experience to build a foundation for brand growth." },
    },
    {
      name: { kr: "확장", en: "Expand" },
      sub: { kr: "발견한 기회를 구현", en: "Realizing discovered opportunity" },
      desc: { kr: "기존 사업에서 발견한 문제와 가능성을 새로운 기술과 서비스로 발전시킵니다.", en: "Develop problems and possibilities found in existing businesses into new technologies and services." },
    },
  ],
  rows: [
    {
      brand: { kr: "링크", en: "LYNQ" },
      explore: {
        label: { kr: "발견", en: "Discovery" },
        text: { kr: "보증 정보와 제품 이력, A/S 기록이 각각 분리되어 관리되는 문제", en: "Warranty, product history and service records managed separately" },
      },
      reframe: {
        label: { kr: "해결", en: "Solution" },
        text: { kr: "제품을 중심으로 인증·보증·관리·소유권 정보를 연결", en: "Connect authentication, warranty, care and ownership around the product" },
      },
      expand: {
        label: { kr: "확장", en: "Expansion" },
        text: { kr: "디지털 보증 · 제품 이력 · 소유권 이전 · A/S 인프라", en: "Digital warranty · Product history · Ownership transfer · Service infrastructure" },
      },
    },
    {
      brand: { kr: "브랜드 유통·운영", en: "BRAND OPERATION" },
      explore: {
        label: { kr: "운영", en: "Operation" },
        text: { kr: "브랜드의 국내 유통·판매·콘텐츠·고객 접점을 직접 운영", en: "Directly operate domestic distribution, sales, content and customer touchpoints" },
      },
      reframe: {
        label: { kr: "경험", en: "Experience" },
        text: { kr: "시장과 고객의 반응을 브랜드 운영에 지속적으로 반영", en: "Continuously reflect market and customer responses in brand operation" },
      },
      expand: {
        label: { kr: "성장", en: "Growth" },
        text: { kr: "브랜드의 정체성을 유지하면서 지속 가능한 국내 성장 기반 구축 · TSAR BOMBA · INGERSOLL · SANIDERM", en: "Build sustainable domestic growth while preserving brand identity · TSAR BOMBA · INGERSOLL · SANIDERM" },
      },
    },
    {
      brand: { kr: "녹트뷰", en: "NOCTVIEW" },
      explore: {
        label: { kr: "발견", en: "Discovery" },
        text: { kr: "저조도·역광 환경에서 확인하기 어려운 이미지와 영상의 시각 정보", en: "Visual information difficult to identify in low-light and backlit imagery" },
      },
      reframe: {
        label: { kr: "기술", en: "Technology" },
        text: { kr: "빛과 디테일을 분석해 필요한 시각 정보를 복원", en: "Analyze light and detail to restore necessary visual information" },
      },
      expand: {
        label: { kr: "확장", en: "Expansion" },
        text: { kr: "이미지 & 영상 솔루션", en: "Image & video solution" },
      },
    },
  ],
};

export const noctview = {
  category: { kr: "이미지·영상 솔루션", en: "Image & Video Solution" },
  title: { kr: "녹트뷰", en: "NOCTVIEW" },
  desc: {
    kr: "저조도 환경에서 확인하기 어려운 시각 정보를 복원하는 이미지·영상 솔루션",
    en: "An image and video solution that restores visual information obscured in low-light environments",
  },
  accent: {
    kr: "어둠의 한계를 넘어, 선명한 시야로",
    en: "Beyond darkness, into clarity",
  },
  siteUrl: "https://www.noctview.com/",
  siteLogo: "/noctview-logo-black.svg",
  overview: {
    kr: "어두운 환경이나 복잡한 빛 조건에서는 카메라에 기록된 이미지에서도 중요한 시각 정보가 충분히 드러나지 않을 수 있습니다.<br/>녹트뷰는 이미지와 영상 속 빛과 디테일을 분석하여 기존 이미지에서 확인하기 어려웠던 시각 정보를 복원합니다.",
    en: "In dark environments or complex lighting conditions, important visual information may remain hidden even in recorded images.<br/>NOCTVIEW analyzes light and detail in images and video to restore visual information that was previously difficult to identify.",
    isHtml: true as const,
  },
  compare: {
    before: { kr: "보정 전 · 저조도", en: "Before · Low light" },
    after: { kr: "보정 후 · NOCTVIEW", en: "After · NOCTVIEW" },
  },
  how: {
    title: { kr: "어떻게 동작하나요?", en: "How does it work?" },
    desc: {
      kr: "이미지의 빛과 디테일을 분석해 시각 정보를 복원합니다.",
      en: "We analyze light and detail to restore visual information.",
    },
    steps: [
      {
        label: { kr: "원본", en: "Original" },
        image: "/noctview-detail-1.png",
        alt: "원본 저조도 이미지",
      },
      {
        label: { kr: "분석", en: "Analysis" },
        image: "/noctview-detail-2.png",
        alt: "추출된 디테일 맵",
      },
      {
        label: { kr: "복원 결과", en: "Restored Result" },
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
      desc: { kr: "제품과 구매 정보의 첫 기록이 생성됩니다.", en: "The first product and purchase record is created." },
    },
    {
      title: { kr: "보증", en: "Warranty" },
      body: {
        kr: "보증 정보가 제품과 고객에게 연결됩니다",
        en: "Warranty information connects to the product and customer",
      },
      desc: { kr: "제품별 보증 정보를 확인하고 관리할 수 있습니다.", en: "Warranty information can be checked and managed by product." },
    },
    {
      title: { kr: "소유권 이전", en: "Ownership Transfer" },
      body: {
        kr: "제품과 함께 기록이 이어집니다",
        en: "Records continue with the product",
      },
      desc: { kr: "소유자가 변경되어도 제품에 축적된 기록은 계속 이어집니다.", en: "Accumulated product records continue even when ownership changes." },
    },
    {
      title: { kr: "관리 및 A/S", en: "Care & Service" },
      body: {
        kr: "제품 관리와 A/S 기록을 하나의 흐름으로",
        en: "Product care and service records in one flow",
      },
      desc: { kr: "구매 이후 발생하는 제품 관리 정보를 지속적으로 축적합니다.", en: "Post-purchase care information is continuously accumulated." },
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
      kr: "제품의 라이프사이클을 하나의 기록으로",
      en: "One record for the product lifecycle",
    },
    desc: {
      kr: "구매부터 사용, 관리, A/S, 소유권 이전까지 제품과 함께 변화하는 정보를 지속적으로 축적합니다.",
      en: "From purchase and use to care, service and ownership transfer, information evolves and accumulates with the product.",
    },
    items: [
      {
        title: { kr: "제품 ID와 보증", en: "Product ID & Warranty" },
        body: {
          kr: "보증서는 구매자에게만 머무르는 문서가 아니라 제품에 연결되는 보증 기록이 됩니다.",
          en: "The warranty becomes a record connected to the product, not a document limited to the buyer.",
        },
      },
      {
        title: { kr: "제품의 라이프사이클 기록", en: "Product Lifecycle Record" },
        body: {
          kr: "점검과 수리 등 제품 관리 이력을 제품 ID에 축적하여 제품의 상태와 관리 기록을 지속적으로 확인할 수 있습니다.",
          en: "Inspection and repair history accumulates on the product ID so its condition and care records remain available.",
        },
      },
      {
        title: { kr: "다음 소유자에게도 이어지는 기록", en: "Records Continue to the Next Owner" },
        body: {
          kr: "소유권이 변경되더라도 제품에 연결된 공식 기록을 이어가며 제품의 이력을 확인할 수 있도록 합니다.",
          en: "Official records connected to the product continue after ownership changes, preserving access to its history.",
        },
      },
    ],
  },
  difference: {
    kicker: { kr: "차별점", en: "Difference" },
    title: {
      kr: "구매자 중심의 보증을 넘어, 제품을 중심으로 기록합니다",
      en: "Beyond buyer-centered warranties, records center on the product",
    },
    desc: {
      kr: "LYNQ는 보증 정보를 최초 구매 시점의 일회성 기록에 머무르게 하지 않고 제품의 라이프사이클과 연결하는 것을 목표로 합니다. 구매 → 보증 → 관리 → A/S → 소유권 이전을 하나의 제품 ID로 연결합니다.",
      en: "LYNQ connects warranty information to the product lifecycle rather than leaving it as a one-time purchase record. Purchase → Warranty → Care → Service → Ownership transfer all connect through one product ID.",
    },
    before: {
      label: { kr: "구매자 중심 보증", en: "Buyer-centered Warranty" },
      caption: {
        kr: "최초 구매 시점의 일회성 기록에 머무릅니다.",
        en: "It remains a one-time record at the initial purchase.",
      },
    },
    after: {
      label: { kr: "LYNQ", en: "LYNQ" },
      caption: {
        kr: "제품 ID를 중심으로 라이프사이클 기록이 이어집니다.",
        en: "Lifecycle records continue around the product ID.",
      },
    },
    ownerA: { kr: "소유자 A", en: "Owner A" },
    ownerB: { kr: "소유자 B", en: "Owner B" },
  },
};

export const brandOperation = {
  kicker: {
    kr: "브랜드 유통 및 운영",
    en: "Brand Distribution & Operation",
  },
  title: { kr: "브랜드 유통·운영", en: "Brand Operation" },
  desc: {
    kr: "브랜드의 정체성을 지키며 시장과 고객을 연결합니다.<br/>유통에서 판매, 콘텐츠, 고객 경험까지 직접 운영하며 브랜드가 시장 안에서 지속적으로 성장할 수 있는 기반을 만듭니다.",
    en: "We protect brand identity while connecting brands with markets and customers.<br/>From distribution and sales to content and customer experience, we operate directly to build a foundation for sustainable growth.",
    isHtml: true as const,
  },
  areas: [
    { title: { kr: "유통", en: "Distribution" }, body: { kr: "브랜드와 제품에 적합한 국내 판매 채널을 구축하고 운영합니다.", en: "Build and operate domestic sales channels suited to each brand and product." } },
    { title: { kr: "판매", en: "Sales" }, body: { kr: "온라인을 중심으로 제품 판매와 채널 운영을 직접 수행합니다.", en: "Directly manage product sales and channels, centered on online commerce." } },
    { title: { kr: "콘텐츠", en: "Content" }, body: { kr: "브랜드의 정체성과 제품의 특성이 시장과 고객에게 정확하게 전달되도록 콘텐츠를 운영합니다.", en: "Operate content that communicates brand identity and product characteristics accurately." } },
    { title: { kr: "고객 경험", en: "Customer Experience" }, body: { kr: "제품 문의부터 구매, 사용, A/S까지 고객과 브랜드가 만나는 접점을 관리합니다.", en: "Manage every brand-customer touchpoint from inquiry and purchase to use and service." } },
    { title: { kr: "피드백", en: "Feedback" }, body: { kr: "판매 데이터와 고객의 목소리를 다시 브랜드 운영에 반영합니다.", en: "Feed sales data and customer voices back into brand operation." } },
  ],
  partners: [
    {
      id: "tsar",
      name: "TSAR BOMBA",
      logo: "/tsarbomba-logo-black.svg",
      w: 168,
      h: 78,
    },
    {
      id: "ingersoll",
      name: "Ingersoll",
      logo: "/ingersoll-logo-black.svg",
      w: 203,
      h: 67,
    },
    {
      id: "saniderm",
      name: "Saniderm",
      logo: "/saniderm-logo-black.svg",
      w: 203,
      h: 45,
    },
  ],
  featured: [
    {
      id: "tsar",
      name: "TSAR BOMBA",
      logo: "/tsarbomba-logo-black.svg",
      image: "/brand-operation-tsarbomba.png",
      title: {
        kr: "자유롭게 조합하고 교체하여,<br/>나만의 시계를 완성합니다",
        en: "Combine and interchange freely<br/>to complete your own watch",
        isHtml: true as const,
      },
      body: {
        kr: "교체형 컬렉션에서는 헤드·베젤·크라운·스트랩을 자유롭게 조합하고, 카본·세라믹 등 다양한 소재와 독창적인 디자인으로 자신만의 스타일을 완성할 수 있습니다.",
        en: "The interchangeable collection lets you freely combine heads, bezels, crowns and straps, completing your own style with materials such as carbon and ceramic.",
      },
      tags: [
        { kr: "교체형 시스템", en: "Interchangeable" },
        { kr: "카본 · 세라믹 · 스테인리스스틸 · 바이오세라믹", en: "Carbon · Ceramic · Stainless steel · Bioceramic" },
      ] as Copy[],
      linkLabel: { kr: "차르봄바 스토어 보러가기", en: "Visit TSAR BOMBA store" },
      siteUrl: "https://tsarbomba.co.kr/",
    },
    {
      id: "ingersoll",
      name: "INGERSOLL",
      logo: "/ingersoll-logo-black.svg",
      image: "/brand-operation-ingersoll.png",
      title: { kr: "130년이 넘는 헤리티지와 변하지 않는 가치를 오늘의 고객에게 전달합니다", en: "More than 130 years of heritage and enduring value for today's customers", isHtml: true as const },
      body: { kr: "오랜 시간 이어온 브랜드의 역사와 디자인 가치를 오늘의 시장과 고객에게 맞는 방식으로 소개하고 운영합니다.", en: "We introduce and operate the brand's long history and design value in ways suited to today's market and customers." },
      tags: [
        { kr: "130년 이상의 헤리티지", en: "Over 130 years of heritage" },
        { kr: "클래식 워치 · 브랜드 운영", en: "Classic watches · Brand operation" },
      ] as Copy[],
      linkLabel: { kr: "잉거솔 스토어 보러가기", en: "Visit INGERSOLL store" },
      siteUrl: "https://ingersoll.co.kr/",
    },
    {
      id: "saniderm",
      name: "SANIDERM",
      logo: "/saniderm-logo-black.svg",
      image: "/brand-operation-saniderm.png",
      title: { kr: "30년 이상 축적된 신뢰, 전 세계 50개국이 선택한 인증 필름 드레싱", en: "Over 30 years of trust, chosen in 50 countries worldwide", isHtml: true as const },
      body: { kr: "30년 이상 축적된 신뢰와 기술력으로 전 세계 50개국에서 선택받은 인증 필름 드레싱 세니덤을 국내에 소개하고, 안정적인 유통과 고객 접점을 구축·운영합니다.", en: "We introduce SANIDERM's certified film dressing, trusted across 50 countries for over 30 years, and build stable distribution and customer touchpoints in Korea." },
      tags: [
        { kr: "글로벌 인증 필름 드레싱", en: "Globally certified film dressing" },
        { kr: "국내 유통 · 고객 접점 운영", en: "Korean distribution · Customer experience" },
      ] as Copy[],
      linkLabel: { kr: "세니덤 스토어 보러가기", en: "Visit SANIDERM store" },
      siteUrl: "https://smartstore.naver.com/deepskin/products/13663479141",
    },
  ],
};

export const closing = {
  desc: {
    kr: "서로 다른 모습으로 시작된 사업이지만, 그 출발점에는 언제나 하나의 질문이 있습니다.",
    en: "Every business may begin differently, but each starts with the same question.",
  },
  contactCta: { kr: "문의하기", en: "Contact" },
  servicesCta: { kr: "서비스 보기", en: "View Services" },
};

export const contact = {
  title: {
    line1: { kr: "브랜드의 다음 이야기를", en: "Let's begin your brand's" },
    line2: { kr: "함께 시작합니다", en: "next story together" },
  },
  desc: {
    kr: "브랜드가 가진 가능성을 이해하고, 시장과 고객에 맞는 성장의 방향을 고민합니다.<br/>운영과 유통, 고객 경험부터 새로운 사업 기회까지 브랜드가 지속적으로 성장할 수 있는 방법을 만들어갑니다.<br/>함께 이야기하고 싶은 내용을 남겨주세요. 확인 후 회신드리겠습니다.",
    en: "We understand each brand's potential and consider the right direction for its market and customers.<br/>From operation, distribution and customer experience to new business opportunities, we build paths for sustainable growth.<br/>Leave what you would like to discuss and we will get back to you.",
    isHtml: true as const,
  },
  emailLabel: { kr: "이메일", en: "Email" },
  addressLabel: { kr: "주소", en: "Address" },
  address: {
    kr: "서울특별시 강동구 강동대로53길 22, 두울빌딩 401호",
    en: "401 Doo-ul Bldg., 22 Gangdong-daero 53-gil, Gangdong-gu, Seoul",
  },
  formTitle: {
    kr: "함께 이야기하고 싶은 내용을 남겨주세요",
    en: "Tell us what you would like to discuss",
  },
  formDesc: {
    kr: "브랜드의 국내 운영과 유통, 서비스 협력부터 새로운 프로젝트까지 제안하거나 이야기하고 싶은 내용을 남겨주시면 확인 후 연락드리겠습니다.",
    en: "From domestic brand operation and distribution to service partnerships and new projects, leave your proposal and we will contact you after review.",
  },
  fields: {
    name: { kr: "이름 / 담당자 *", en: "Name / Contact *" },
    company: { kr: "회사 / 브랜드 *", en: "Company / Brand *" },
    email: { kr: "이메일 *", en: "Email *" },
    phone: { kr: "연락처 *", en: "Phone *" },
    interest: { kr: "관심 영역 *", en: "Area of Interest *" },
    project: { kr: "문의 내용 *", en: "Inquiry *" },
    interestPlaceholder: { kr: "선택해 주세요", en: "Please select" },
    projectPlaceholder: {
      kr: "문의 또는 제안 내용을 자유롭게 작성해 주세요.",
      en: "Write your inquiry or proposal freely.",
    },
    namePlaceholder: { kr: "홍길동", en: "Jane Doe" },
    companyPlaceholder: { kr: "회사명 또는 브랜드명", en: "Company or brand name" },
    consent: {
      kr: "문의 처리를 위한 개인정보 수집 및 이용에 동의합니다",
      en: "I agree to the collection and use of personal information",
    },
    submit: { kr: "문의 보내기", en: "Send Inquiry" },
    status: {
      kr: "문의가 전송되었습니다. 곧 회신드리겠습니다.",
      en: "Your inquiry has been sent. We'll reply shortly.",
    },
  },
  interests: [
    { kr: "디지털 보증", en: "Digital Warranty" },
    { kr: "브랜드 유통·운영", en: "Brand Distribution & Operation" },
    { kr: "이미지·영상 솔루션", en: "Image & Video Solution" },
    { kr: "사업 및 제휴 문의", en: "Business & Partnership" },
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
    {
      name: "LYNQ.",
      href: "https://lynq.co.kr/",
      logo: "/lynq-logo.svg",
      w: 82,
      h: 26,
    },
    {
      name: "TSAR BOMBA",
      href: "https://tsarbomba.co.kr/",
      logo: "/tsarbomba-logo.svg",
      w: 93,
      h: 34,
    },
    {
      name: "INGERSOLL",
      href: "https://ingersoll.co.kr/",
      logo: "/ingersoll-logo.svg",
      w: 99,
      h: 33,
    },
    {
      name: "SANIDERM",
      href: "https://smartstore.naver.com/deepskin/products/13663479141",
      logo: "/saniderm-logo-black.svg",
      w: 110,
      h: 24,
      invert: true,
    },
    {
      name: "Noctview",
      href: "https://www.noctview.com/",
      logo: "/noctview-logo.svg",
      w: 108,
      h: 22,
    },
  ],
  toTop: { kr: "맨 위로 ↑", en: "Back to top ↑" },
};
