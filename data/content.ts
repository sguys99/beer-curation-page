export const siteConfig = {
  name: "Beer Curation",
  tagline: "당신의 취향에 딱 맞는 맥주를 찾아드립니다",
  description:
    "AI 기반 맥주 큐레이션 서비스. 간단한 취향 설문으로 나에게 맞는 맥주를 추천받으세요.",
};

export const navLinks = [
  { label: "소개", href: "#features" },
  { label: "이용 방법", href: "#how-it-works" },
  { label: "맥주 도감", href: "#showcase" },
  { label: "사전 등록", href: "#cta" },
];

export const features = [
  {
    title: "취향 분석",
    description: "간단한 설문으로 당신의 맥주 취향을 분석해요",
    icon: "ClipboardList" as const,
  },
  {
    title: "AI 추천",
    description: "AI가 딱 맞는 맥주를 골라드려요",
    icon: "Sparkles" as const,
  },
  {
    title: "맥주 도감",
    description: "다양한 맥주의 상세 정보를 탐색하세요",
    icon: "BookOpen" as const,
  },
  {
    title: "리뷰 & 평점",
    description: "나만의 맥주 리뷰를 남겨보세요",
    icon: "Star" as const,
  },
];

export const steps = [
  {
    number: 1,
    title: "취향 설문",
    description: "몇 가지 질문에 답해주세요",
  },
  {
    number: 2,
    title: "AI 맥주 추천",
    description: "취향에 맞는 맥주를 골라드려요",
  },
  {
    number: 3,
    title: "맥주 탐색 & 리뷰",
    description: "새로운 맥주를 만나보세요",
  },
];

export const beerStyles = [
  {
    name: "IPA",
    description: "홉의 강렬한 아로마와 씁쓸한 매력",
    color: "#E8A317",
    bgColor: "#FEF3C7",
  },
  {
    name: "Lager",
    description: "깔끔하고 청량한 클래식의 정석",
    color: "#D4A017",
    bgColor: "#FFF8E1",
  },
  {
    name: "Stout",
    description: "깊고 묵직한 다크 로스트의 풍미",
    color: "#3E2723",
    bgColor: "#EFEBE9",
  },
  {
    name: "Wheat",
    description: "부드럽고 프루티한 밀맥주의 매력",
    color: "#F9A825",
    bgColor: "#FFFDE7",
  },
  {
    name: "Sour",
    description: "톡 쏘는 산미와 상큼한 반전",
    color: "#E65100",
    bgColor: "#FFF3E0",
  },
  {
    name: "Pilsner",
    description: "황금빛 거품과 섬세한 밸런스",
    color: "#C6A300",
    bgColor: "#FFF9C4",
  },
];
