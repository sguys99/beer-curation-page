# PRD: Beer Curation Service - Landing Page

> Version: 1.0
> Author: Kwang Myung Yu
> Created: 2026-04-13
> Status: Draft

---

## 1. Executive Summary

### Problem Statement

맥주 큐레이션 서비스를 처음 접하는 사용자에게 서비스의 가치를 직관적으로 전달하고, 향후 정식 서비스 출시 시 사전 관심을 확보할 수 있는 소개 페이지가 필요하다.

### Proposed Solution

일러스트 중심의 싱글 페이지 랜딩페이지를 구축하여, 서비스 컨셉과 핵심 기능을 시각적으로 소개하고 사용자의 관심을 유도한다. 실제 기능(설문, 추천 등)은 포함하지 않으며 순수 소개/홍보 목적으로 구성한다.

### Success Criteria

| KPI | 목표 |
|-----|------|
| 페이지 로드 시간 | LCP 2.0초 이내 |
| Lighthouse Performance | 90점 이상 |
| Lighthouse Accessibility | 100점 |
| 평균 스크롤 깊이 | 페이지 전체의 70% 이상 |
| CTA 클릭률 | 방문자의 10% 이상 |

---

## 2. User Experience & Functionality

### User Personas

| Persona | 설명 |
|---------|------|
| 우연한 방문자 | SNS나 링크를 통해 처음 접속한 사용자. 3초 안에 서비스가 뭔지 파악해야 이탈하지 않음. |
| 맥주 관심자 | 맥주에 관심이 있어 의도적으로 방문한 사용자. 서비스의 차별점과 구체적 기능이 궁금함. |

### User Stories

#### US-01: 서비스 첫인상

> As a 우연한 방문자, I want to 페이지에 접속하자마자 서비스가 무엇인지 파악하고 so that 더 알아볼지 판단할 수 있다.

**Acceptance Criteria:**
- Hero 섹션에서 서비스명, 한 줄 소개, 핵심 일러스트가 뷰포트 내에 보인다
- 스크롤 유도 요소(화살표 또는 애니메이션)가 있다
- 페이지 로드 후 1초 이내에 Hero 콘텐츠가 렌더링된다

#### US-02: 서비스 기능 이해

> As a 맥주 관심자, I want to 서비스가 제공하는 핵심 기능을 한눈에 파악하고 so that 이 서비스가 나에게 유용한지 판단할 수 있다.

**Acceptance Criteria:**
- 핵심 기능 3~4개를 일러스트 + 짧은 텍스트로 설명한다
- 각 기능 카드는 스크롤 시 순차적으로 등장한다 (fade-in 또는 slide-up)
- 한 기능당 텍스트는 제목(10자 이내) + 설명(30자 이내)로 구성한다

#### US-03: 서비스 이용 흐름 파악

> As a 맥주 관심자, I want to 서비스 이용 과정을 미리 볼 수 있어 so that 실제 사용 시 어떤 경험을 할지 기대할 수 있다.

**Acceptance Criteria:**
- "이용 방법" 섹션에서 3단계(설문 → 추천 → 탐색) 흐름을 일러스트로 보여준다
- 각 단계는 번호 + 아이콘/일러스트 + 한 줄 설명으로 구성한다
- 단계 간 연결이 시각적으로 표현된다 (화살표, 라인 등)

#### US-04: 관심 등록 (CTA)

> As a 방문자, I want to 서비스에 관심을 등록하고 so that 정식 출시 시 알림을 받을 수 있다.

**Acceptance Criteria:**
- 이메일 입력 필드 + "알림 받기" 버튼으로 구성된 CTA가 있다
- 이메일 형식 유효성 검증을 수행한다
- 등록 완료 시 감사 메시지를 표시한다
- CTA는 페이지 하단(Footer 직전)에 위치한다

### Non-Goals (범위 제외)

- 실제 맥주 추천/설문 기능
- 회원가입/로그인
- 맥주 데이터베이스 연동
- 리뷰/평점 시스템
- 다국어 지원
- 블로그/콘텐츠 섹션
- 관리자 페이지

---

## 3. Page Structure (싱글 페이지 섹션 구성)

위에서 아래로 스크롤하는 단일 페이지 구조:

```
┌─────────────────────────────────┐
│  Navigation Bar                 │
│  - 로고 / 섹션 앵커 링크        │
├─────────────────────────────────┤
│  Section 1: Hero                │
│  - 서비스명 + 태그라인           │
│  - 메인 일러스트 (맥주 큐레이션) │
│  - CTA 버튼 ("자세히 보기" ↓)   │
├─────────────────────────────────┤
│  Section 2: Features            │
│  - 핵심 기능 3~4개              │
│  - 일러스트 + 제목 + 설명       │
│  - 카드 또는 그리드 레이아웃     │
├─────────────────────────────────┤
│  Section 3: How It Works        │
│  - 3단계 이용 흐름               │
│  - Step 1: 취향 설문             │
│  - Step 2: AI 맥주 추천          │
│  - Step 3: 맥주 탐색 & 리뷰     │
├─────────────────────────────────┤
│  Section 4: Beer Showcase       │
│  - 대표 맥주 스타일 소개         │
│  - 일러스트 + 스타일명 + 한줄설명│
│  - 가로 스크롤 또는 캐러셀       │
├─────────────────────────────────┤
│  Section 5: CTA                 │
│  - "곧 만나요" 메시지            │
│  - 이메일 알림 등록 폼           │
├─────────────────────────────────┤
│  Footer                         │
│  - 저작권 / 소셜 링크           │
└─────────────────────────────────┘
```

### 섹션별 상세 명세

#### Navigation Bar
- 스크롤 시 상단 고정 (sticky)
- 배경 blur 효과 (glassmorphism)
- 섹션 클릭 시 smooth scroll로 이동
- 모바일: 햄버거 메뉴

#### Section 1: Hero
- 전체 뷰포트 높이 (100vh)
- 서비스명: "Beer Curation" (큰 타이포그래피)
- 태그라인: "당신의 취향에 딱 맞는 맥주를 찾아드립니다"
- 메인 일러스트: 다양한 맥주잔이 모여있는 따뜻한 분위기의 일러스트
- 스크롤 다운 유도 애니메이션 (bounce arrow)

#### Section 2: Features
- 3~4개 기능 카드 그리드 (데스크탑 3~4열, 모바일 1열)
- 기능 예시:
  - "취향 분석" - 간단한 설문으로 당신의 맥주 취향을 분석해요
  - "AI 추천" - AI가 딱 맞는 맥주를 골라드려요
  - "맥주 도감" - 다양한 맥주의 상세 정보를 탐색하세요
  - "리뷰 & 평점" - 나만의 맥주 리뷰를 남겨보세요
- 각 카드에 고유 일러스트 아이콘

#### Section 3: How It Works
- 가로 타임라인 레이아웃 (데스크탑), 세로 스텝 (모바일)
- Step 1 → Step 2 → Step 3 연결 라인
- 각 스텝별 일러스트 + 번호 뱃지
- 스크롤 연동 등장 애니메이션

#### Section 4: Beer Showcase
- 대표 맥주 스타일 5~6종 소개 (IPA, Lager, Stout, Wheat, Sour, Pilsner)
- 각 스타일별 일러스트 + 이름 + 한 줄 특징
- 가로 스크롤 캐러셀 (드래그 가능)
- 자동 재생 옵션 (hover 시 정지)

#### Section 5: CTA
- 배경 그라데이션 또는 일러스트 배경
- "곧 찾아올 맥주 큐레이션 서비스, 먼저 만나보세요"
- 이메일 입력 + 버튼 (인라인 폼)
- 등록 완료 시 confetti 또는 체크 애니메이션

#### Footer
- 최소 구성: 저작권 표시, GitHub 링크
- 다크 배경

---

## 4. Technical Specifications

### Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 15 (App Router), TypeScript |
| Styling | Tailwind CSS |
| UI Components | shadcn/ui |
| Animation | Framer Motion |
| Illustration | 직접 제작 또는 오픈소스 일러스트 (unDraw, Storyset 등) |
| Icons | Lucide Icons |
| Deployment | Vercel |

### Architecture

```
/
├── app/
│   ├── layout.tsx          -- 루트 레이아웃 (폰트, 메타데이터)
│   ├── page.tsx            -- 랜딩페이지 (싱글 페이지)
│   └── globals.css         -- 글로벌 스타일
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   ├── sections/
│   │   ├── HeroSection.tsx
│   │   ├── FeaturesSection.tsx
│   │   ├── HowItWorksSection.tsx
│   │   ├── BeerShowcase.tsx
│   │   └── CtaSection.tsx
│   └── ui/                 -- shadcn/ui 컴포넌트
├── lib/
│   └── utils.ts
├── public/
│   └── illustrations/      -- 일러스트 에셋
└── data/
    └── content.ts          -- 텍스트/콘텐츠 상수
```

### Design Tokens

| Token | Value |
|-------|-------|
| Primary Color | Amber/Gold 계열 (#F59E0B, #D97706) |
| Background | Warm White (#FFFBF0) |
| Text Primary | Dark Brown (#3E2723) |
| Text Secondary | Medium Brown (#6D4C41) |
| Accent | Deep Amber (#B45309) |
| Font - Heading | Pretendard Bold |
| Font - Body | Pretendard Regular |
| Border Radius | 12px (카드), 8px (버튼) |
| Section Padding | 80px (데스크탑), 48px (모바일) |

### Responsive Breakpoints

| Breakpoint | Width | Layout |
|-----------|-------|--------|
| Mobile | < 768px | 단일 열, 세로 스텝, 햄버거 메뉴 |
| Tablet | 768px ~ 1024px | 2열 그리드, 축소된 여백 |
| Desktop | > 1024px | 3~4열 그리드, 전체 레이아웃 |

### Animation Specs

| Element | Animation | Trigger |
|---------|-----------|---------|
| Hero 텍스트 | fade-in + slide-up | 페이지 로드 |
| Hero 일러스트 | fade-in (0.3s delay) | 페이지 로드 |
| Feature 카드 | fade-in + slide-up (순차 0.1s delay) | 스크롤 진입 (viewport 80%) |
| How It Works 스텝 | fade-in + slide-right (순차) | 스크롤 진입 |
| Beer Showcase | 가로 드래그/스와이프 | 사용자 인터랙션 |
| CTA 폼 | fade-in + scale | 스크롤 진입 |
| Scroll Down 화살표 | bounce (무한 반복) | 항상 |

### Performance 요구사항

- 일러스트는 SVG 또는 WebP 포맷 사용
- Next.js Image 컴포넌트로 이미지 최적화
- 폰트는 `next/font`로 로딩 (FOUT 방지)
- 뷰포트 밖 섹션은 lazy load
- 전체 번들 사이즈 200KB 이하 (gzip 기준, 일러스트 제외)

### SEO & Meta

```
title: "Beer Curation - 당신의 취향에 딱 맞는 맥주를 찾아드립니다"
description: "AI 기반 맥주 큐레이션 서비스. 간단한 취향 설문으로 나에게 맞는 맥주를 추천받으세요."
og:image: /og-image.png (1200x630)
```

---

## 5. Risks & Roadmap

### Phased Rollout

#### Phase 1: MVP 랜딩페이지 (1주)

- 프로젝트 셋업 (Next.js + Tailwind + shadcn/ui)
- 전체 섹션 마크업 및 레이아웃
- 반응형 디자인 적용
- 일러스트 에셋 배치 (오픈소스 활용)
- Vercel 배포

#### Phase 2: Polish (3일)

- Framer Motion 스크롤 애니메이션 적용
- CTA 이메일 폼 연동 (Supabase 또는 간단한 API)
- OG Image 및 SEO 메타 태그
- Lighthouse 성능 최적화

#### Phase 3: 확장 (추후)

- 커스텀 일러스트 제작 교체
- 다크모드 지원
- A/B 테스트 (CTA 문구/위치)
- 정식 서비스 페이지로 연결

### Technical Risks

| Risk | Impact | Mitigation |
|------|--------|------------|
| 일러스트 에셋 통일성 부족 | 디자인 완성도 저하 | 단일 오픈소스 팩 사용 (Storyset 등) |
| 과도한 애니메이션 | 저사양 기기에서 프레임 드랍 | `prefers-reduced-motion` 대응, GPU 가속 활용 |
| 이미지 용량 | 로딩 속도 저하 | SVG 우선 사용, WebP 변환, lazy load |
| 모바일 캐러셀 UX | 터치 인터랙션 부자연스러움 | embla-carousel 등 검증된 라이브러리 사용 |
