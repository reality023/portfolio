// 내용의 출처는 docs/resume.md 와 docs/notion-portfolio.md 둘뿐입니다. 없는 사실이나 수치는 넣지 않습니다.
// 두 문서가 다르면 이력서를 따르고, 어느 쪽이 맞는지 모르는 사실은 양쪽에 맞는 표현을 씁니다.
// 선택 항목은 값을 채우면 상세 화면에 해당 구역이 나타나고, 비우면 숨겨집니다.

/** 목록 한 줄. 하위 항목이 있으면 sub에 넣습니다. */
export type Bullet = string | { text: string; sub: string[] };

export type WorkItem = {
  title?: string;
  body: string;
  /** 본문 아래에 붙는 세부 항목 */
  points?: string[];
};

export type Project = {
  slug: string;
  /** work: 회사 프로젝트, side: 사이드 프로젝트 */
  kind: "work" | "side";
  /** 상세 페이지가 있는지. false면 메인의 카드에서 "한 일"까지 모두 보여주고 링크를 걸지 않습니다. */
  detail: boolean;
  title: string;
  summary: string;
  period: string;
  /** 메인 카드에 보이는 소속 (회사명 또는 사이드 프로젝트) */
  org: string;
  /** 상세 화면에 보이는 소속 */
  affiliation: string;
  role?: string;
  team?: string;
  /** 개요 카드에 더 보여줄 사실 (배포 방식, 사용자 구분 등) */
  facts?: { label: string; value: string }[];
  stack: string[];
  links?: { label: string; href: string }[];
  /** 커버 그라디언트의 기준 색상 (0–360) */
  hue: number;
  /** 커버에 그릴 목업의 종류. 없으면 커버를 그리지 않습니다. */
  cover?: "commerce" | "contract" | "video" | "challenge" | "memo";
  /** 커버 왼쪽 아래에 띄우는 사실 정보. 없으면 숨깁니다. */
  coverChip?: { value: string; label: string };
  /** 수치. note에는 수치의 조건(기간, 응답 수 등)을 적습니다. */
  metrics?: {
    label: string;
    value: number;
    prefix?: string;
    suffix?: string;
    note?: string;
  }[];
  background?: string[];
  problem?: string[];
  approach?: { title: string; body: string }[];
  /** 기술을 고른 이유 */
  decisions?: { title: string; body: string }[];
  /** "한 일". 메인의 작은 카드에서는 body만 보여줍니다. */
  work: WorkItem[];
  /** 묶음으로 나눈 작업·기능 목록 (기간별 작업, 앱과 관리자 페이지 등) */
  groups?: {
    title: string;
    eyebrow: string;
    items: { label: string; note?: string; bullets: Bullet[] }[];
  };
  /** 사용자 피드백과 그에 맞춘 개선 */
  feedback?: { issue: string; fix: string }[];
  outcome?: string[];
  retrospective?: string;
};

export const projects: Project[] = [
  {
    slug: "dearmyhome",
    kind: "work",
    detail: true,
    title: "DearMyHome",
    summary:
      "B2B 인테리어 자재 구매 커머스와 시공 일정 관리 플랫폼의 웹/앱 프론트엔드 전체를 개발했습니다.",
    period: "2022.12 – 2024.06",
    org: "(주) 라우드",
    affiliation: "(주) 라우드 · 회사 프로젝트",
    role: "웹/앱 프론트엔드 전체 개발",
    team: "백엔드 1명 · 프론트엔드 1명(본인)\n기획 변경 후: 백엔드 1명 · 프론트엔드 2명",
    facts: [
      { label: "Deploy", value: "웹 AWS S3 + CloudFront · 앱 React Native 웹뷰" },
    ],
    stack: ["AWS", "React", "Next.js", "Redux Toolkit"],
    links: [
      { label: "웹사이트", href: "https://www.dearmyhome.co.kr/" },
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.laud.laud_flutter",
      },
    ],
    hue: 28,
    cover: "commerce",
    coverChip: { value: "Web · App", label: "프론트엔드 전체 개발" },
    background: [
      "프론트엔드 개발자로 전환한 뒤 처음 작업한 프로젝트입니다.",
      "입사 당시에는 인테리어 업자를 위한 B2B 일정 관리 및 자재 주문 서비스였고, 프로젝트 막바지에 B2C 인테리어 견적 서비스로 기획이 바뀌었습니다.",
      "기획 변경 전에는 유저 페이지와 관리자 페이지의 프론트엔드를 모두 맡았고, 변경 후에는 관리자 페이지를 작업했습니다.",
    ],
    work: [
      {
        title: "프로젝트 독립 구조 설계 및 세팅",
        body: "일반 사용자용 웹 서비스와 고도화된 백오피스 관리자 페이지(Next.js)를 독립적인 프론트엔드 클라이언트 아키텍처로 구성했습니다.",
      },
      {
        title: "이커머스 및 커뮤니티 핵심 기능 개발",
        body: "장바구니, 주문/결제 인터페이스, 소셜 로그인(네이버, 구글, 애플, 카카오) 인증 연동, 공정별 시공 일정 관리를 위한 풀 캘린더 UI/UX 기능 전반을 구현했습니다.",
      },
      {
        title: "토스 페이먼츠 결제 연동",
        body: "Toss Payments SDK를 연동해 주문/결제 유저 플로우와 예외 처리를 구현했습니다.",
      },
      {
        title: "웹뷰 기반 하이브리드 앱 출시",
        body: "React Native 웹뷰 아키텍처를 설계해 웹-네이티브 브릿지 인터페이스를 구현하고 App Store와 Play Store에 정식 배포했습니다.",
      },
    ],
    groups: {
      title: "기간별 작업",
      eyebrow: "Timeline",
      items: [
        {
          label: "기획 변경 전",
          note: "14개월 · B2B 일정 관리 · 자재 주문",
          bullets: [
            "이메일 로그인, 회원가입, 소셜 로그인",
            "쇼핑몰: Toss Payments 결제, 자재 결제·환불·배송 일정",
            "쇼핑몰 관리자 페이지: 인테리어 상품 등록, 결제 목록, 배송 일정 관리, 환불 신청 목록 등",
            "이벤트 관리: 포인트 지급 조건 설정",
            {
              text: "인테리어 일정 등록 및 관리",
              sub: [
                "관리자: 고객과 업자의 일정 전체 보기",
                "고객 화면: 인테리어 진행 상황, 작업 예정",
                "업자 화면: 진행 상황과 작업 예정 등 일정 설정, 일정에 자재 주문 일정 연동",
              ],
            },
            "공지사항 등 기본 기능",
            "웹뷰 빌드 및 배포",
          ],
        },
        {
          label: "기획 변경 후",
          note: "3개월 · B2C 인테리어 견적",
          bullets: [
            "기존 기능 일부 이식",
            "기본 관리자 기능: 회원 관리, 공지사항, 태그 관리, 배너 관리 등",
            "웹뷰 빌드 및 배포",
          ],
        },
      ],
    },
  },
  {
    slug: "valuelink",
    kind: "work",
    detail: true,
    title: "ValueLink",
    summary:
      "제약사와 CSO 간 계약 및 실적 관리 플랫폼을 풀스택으로 개발하고 유지보수했습니다.",
    period: "2024.09 – 2025.03",
    org: "(주) 에코트로닉스",
    affiliation: "(주) 에코트로닉스 · 회사 프로젝트",
    role: "풀스택 개발",
    team: "AI 개발자 2명 · 풀스택 1명(본인) · 백엔드 1명",
    facts: [{ label: "Users", value: "총관리자 · 제약회사 · CSO, 각각 다른 화면" }],
    stack: ["Naver Cloud Platform", "FastAPI", "Next.js", "Recoil", "React Query", "Docker"],
    hue: 205,
    cover: "contract",
    coverChip: { value: "Full-stack", label: "FastAPI · Next.js · NCP" },
    background: [
      "외주로 만들어져 있던 서비스를 넘겨받아, 바뀐 기획에 맞춰 고치고 신규 기능을 개발했습니다.",
      "관리자 페이지 형태의 B2B 웹 서비스로, 총관리자와 제약회사, CSO(영업 회사)가 각각 다른 화면을 봅니다.",
    ],
    work: [
      {
        title: "레거시 유지보수 및 리팩토링",
        body: "기존 외주 개발 서비스의 크리티컬 버그를 수정하고, 파일 저장 방식을 로컬 저장에서 클라우드 스토리지로 마이그레이션해 안정성을 확보했습니다.",
      },
      {
        title: "인프라 및 CI/CD 구축",
        body: "On-Premise 환경의 FE/BE 개발 서버와 NCP 기반 운영 서버를 직접 세팅하고 관리했습니다. Docker와 GitHub Actions로 자동 배포 파이프라인을 구축했습니다.",
        points: ["개발·운영 서버 분리와 자동 배포 세팅", "클라우드 스토리지 연동"],
      },
      {
        title: "계약 관리",
        body: "제약회사와 CSO 간 계약 관리 기능과 전자계약 모듈을 개발했습니다.",
        points: ["eFormSign 전자계약 발송 및 작성", "별도 계약 문서 첨부"],
      },
      {
        title: "실적 관리",
        body: "실적 정산 관리 시스템을 개발했습니다.",
        points: [
          "CSO: 실적 정보 기록·등록",
          "제약회사: 실적 검토·승인",
          "총관리자: AI 실적 관리 진행 상황 조회·관리",
        ],
      },
      {
        title: "AI 실적 관리",
        body: "실적 정보 사진을 올리면 AI가 읽어 데이터로 만들고, 그 데이터를 CSO가 한 번 검토한 뒤 등록하는 기능을 개발했습니다. 사진을 읽어 데이터로 만드는 AI 부분은 AI 개발자가 작업했습니다.",
      },
    ],
  },
  {
    slug: "hi-me",
    kind: "work",
    detail: true,
    title: "Hi-Me",
    summary:
      "맞춤 운동 챌린지 및 미션 서비스의 웹뷰 화면을 퍼블리싱하고 API를 연동했습니다.",
    period: "2025.12 – 2026.04",
    org: "주식회사 소프트스퀘어드",
    affiliation: "주식회사 소프트스퀘어드 · 프리랜서 외주 프로젝트",
    role: "웹뷰 프론트엔드 개발",
    stack: ["React", "Tailwind CSS", "React Query"],
    links: [
      { label: "App Store", href: "https://apps.apple.com/kr/app/id6762238425" },
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.mediplussolution.hime",
      },
    ],
    hue: 330,
    cover: "challenge",
    coverChip: { value: "WebView", label: "React · React Query" },
    work: [
      {
        title: "미션/챌린지 웹뷰 아키텍처",
        body: "하이브리드 앱 내부 핵심 콘텐츠인 미션/챌린지 기능의 웹뷰 프론트엔드 아키텍처를 구현했습니다.",
      },
      {
        title: "미션 · 챌린지 · 건강 기록 · 마이 페이지",
        body: "디자인 가이드에 맞춘 반응형 웹 표준 퍼블리싱으로 미션, 챌린지, 건강 기록, 마이 페이지 화면을 만들고 API를 연동했습니다.",
        points: [
          "미션 수행 전 건강 설문 조사와 건강 검진, 설문 결과에 따른 각 미션 수행 페이지",
          "건강 기록과 주간·월간 리포트 그래프 컴포넌트",
          "사진 등록 미션 등 미션 수행에 필요한 Native 기능을 쓰기 위한 Bridge 연동",
        ],
      },
      {
        title: "공통 컴포넌트",
        body: "영상 재생 컴포넌트, 달력 컴포넌트 등 공통 컴포넌트를 만들었습니다.",
      },
      {
        title: "테스트와 디버깅",
        body: "기존에 작업된 기능과 직접 작업한 화면을 테스트하고 오류를 고쳤습니다.",
        points: [
          "챌린지, 미션, 기록, 마이 페이지 등 기작업 기능 테스트 및 디버깅",
          "작업한 화면의 네이티브 앱 테스트, UI 오류와 기능 오류 수정",
        ],
      },
    ],
  },
  {
    slug: "cplink",
    kind: "work",
    detail: false,
    title: "CPLink",
    summary: "CSO 지출보고서 플랫폼",
    period: "2024.12 – 2025.01",
    org: "(주) 에코트로닉스",
    affiliation: "(주) 에코트로닉스 · 회사 프로젝트",
    role: "인프라 세팅 및 앱 배포",
    stack: ["Ubuntu", "PM2", "Flutter"],
    hue: 255,
    work: [
      {
        body: "Ubuntu 서버 환경의 인프라를 초기 세팅하고, PM2 프로세스 매니저로 구동 환경을 구성했습니다.",
      },
      {
        body: "Flutter 웹뷰 기반 하이브리드 앱 아키텍처를 빌드하고 App Store와 Play Store에 배포했습니다.",
      },
    ],
  },
  {
    slug: "pome",
    kind: "side",
    detail: true,
    title: "POME",
    summary:
      "사용자별 맞춤 운동 영상 서비스를 기획부터 백엔드, 모바일 앱까지 맡아 만들었습니다.",
    period: "2025.05 – 2025.10",
    org: "부트캠프 사이드 프로젝트",
    affiliation: "사이드 프로젝트 · 부트캠프 창업 캠프",
    role: "기획 · 백엔드 · 모바일 앱",
    team: "디자인 1명 · 풀스택 개발 1명(본인) · 마케팅·홍보·콘텐츠 제작 1명 · 사업 계획서 작성 및 발표 1명",
    facts: [
      { label: "Apps", value: "앱 Flutter (Android · iOS) · 관리자 페이지 React (Vite)" },
      { label: "Deploy", value: "FastAPI · 관리자 페이지를 Docker로 AWS EC2에 배포" },
    ],
    stack: ["Flutter", "FastAPI", "MUX", "Supabase", "AWS S3", "React (Vite)"],
    hue: 150,
    cover: "video",
    coverChip: { value: "Flutter", label: "MUX 비디오 스트리밍" },
    background: [
      "프론트엔드 개발자로서 앱 개발 지식을 쌓고 싶어 부트캠프에서 진행한 앱 프로젝트입니다. 창업 캠프라 팀원이 각자 역할을 나눴고, 개발은 전부 혼자 맡았습니다.",
      "사용자가 정면, 측면, 후면 체형 사진을 올리면 전문가가 분석해 피드백과 맞춤 운동을 배정하고, 사용자는 배정된 운동을 영상으로 따라 합니다.",
      "사용자가 쓰는 앱(Flutter)과, 사진 분석 결과와 운동을 배정하는 관리자 페이지(React, Vite) 두 가지를 만들었습니다.",
    ],
    work: [
      {
        title: "서비스 기획과 데이터 모델링",
        body: "아이디어 빌딩 단계부터 참여해 전체 서비스 아키텍처 기획과 데이터 모델링(Supabase)을 총괄했습니다.",
      },
      {
        title: "백엔드 API와 영상 스트리밍",
        body: "FastAPI로 백엔드 API를 설계하고, 대용량 고화질 비디오 전송을 위해 MUX 비디오 스트리밍 API를 연동했습니다.",
        points: [
          "앱의 백엔드는 Supabase를 쓰고, 관리자 페이지의 API는 FastAPI에서 Supabase Admin SDK로 만들었습니다.",
        ],
      },
      {
        title: "모바일 앱 개발과 배포",
        body: "Flutter로 비디오 플레이어 인터랙션 제어 모듈이 탑재된 모바일 앱을 개발하고 배포했습니다.",
      },
      {
        title: "개발 환경과 배포",
        body: "FastAPI와 관리자 페이지는 Docker로 AWS EC2에 배포했습니다. 개발 서버는 로컬 PC에 두고, 앱도 개발 빌드와 운영 빌드를 나눠 개발 빌드는 로컬 서버에 연결되게 했습니다.",
      },
    ],
    groups: {
      title: "기능",
      eyebrow: "Features",
      items: [
        {
          label: "앱",
          note: "Flutter · Android, iOS",
          bullets: [
            "소셜 로그인: 카카오, 구글, 애플",
            "홈 화면 3종 탭: 체형 분석, 맞춤 운동, 마이페이지",
            "정밀 체형 분석 신청: 체형 사진 등록, 알림 설정, 분석 결과 화면",
            "간단 체형 분석: AI 체형 분석 (GPT API)",
            "맞춤 운동",
          ],
        },
        {
          label: "관리자 페이지",
          note: "React (Vite) · FastAPI",
          bullets: [
            "이메일 로그인: 앱은 소셜 로그인, 관리자 페이지는 이메일 로그인으로 분리",
            "회원 관리: 회원 수와 간단한 회원 정보 수정",
            {
              text: "체형 분석",
              sub: [
                "유저가 올린 사진을 내려받아 분석하고 분석 결과 이미지 업로드",
                "유저에게 보일 그래프 설정",
                "31일치 운동 세팅, 운동 프리셋에서 일부 또는 전체 가져오기",
                "완료 후 운동 배정",
              ],
            },
            "동영상 관리: MUX API로 스트리밍 방식의 동영상 업로드와 보기",
            "개발자용 AI 테스트 페이지: 체형 사진을 올려 GPT API 결과 데이터 확인",
          ],
        },
      ],
    },
  },
  {
    slug: "moum",
    kind: "side",
    detail: true,
    title: "MOUM",
    summary: "간단 메모 및 링크 저장·공유 서비스",
    period: "2022.07 – 2022.08",
    org: "부트캠프 사이드 프로젝트",
    affiliation: "사이드 프로젝트 · 부트캠프(항해99) 최종 프로젝트",
    role: "프론트엔드",
    stack: ["React", "Tailwind CSS", "React Query", "Recoil", "Axios", "styled-components"],
    links: [
      { label: "GitHub (Frontend)", href: "https://github.com/reality023/moum" },
      { label: "발표 영상", href: "https://youtu.be/iqAPE-S5U0Y" },
    ],
    hue: 280,
    cover: "memo",
    coverChip: { value: "React Query", label: "Recoil · Tailwind CSS" },
    metrics: [
      { label: "개선 전 만족도", value: 52.3, suffix: "%", note: "3일간 응답 73개" },
      { label: "개선 후 만족도", value: 90, suffix: "%", note: "1일간 응답 20개" },
    ],
    background: [
      "퍼블리셔에서 프론트엔드로 전향하기 위해 들어간 부트캠프(항해99)의 최종 프로젝트입니다.",
      "카카오톡에 저장하던 링크나 메모를 한 서비스에 간편하게 저장하면 어떨까 하는 아이디어로 기획했습니다.",
      "프론트엔드 인원이 백엔드보다 적어서, 빠른 작업 속도에 초점을 맞춰 기술을 골랐습니다.",
    ],
    decisions: [
      {
        title: "Redux Toolkit → React Query",
        body: "처음에는 Redux Toolkit으로 서버 상태와 전역 상태를 함께 관리했습니다. 백엔드의 구현 속도를 따라가려고 더 빠른 방법을 찾다가 React Query를 알게 됐고, 서버 상태 관리 코드를 전부 React Query로 교체했습니다.",
      },
      {
        title: "Redux → Recoil",
        body: "서버 상태가 React Query로 빠지면서 전역 상태가 작아져, Redux보다 쉬운 Recoil로 바꿨습니다.",
      },
      {
        title: "React",
        body: "레퍼런스가 많고 JavaScript 이해도를 더 요구해 학습용으로 적합하다고 판단했습니다.",
      },
      {
        title: "Axios",
        body: "fetch보다 편의 기능이 많아 선택했습니다.",
      },
      {
        title: "styled-components와 Tailwind CSS",
        body: "styled-components로 작업하던 중 Tailwind CSS가 더 빠르다는 것을 알았고, 이미 작성한 코드가 많아 twin.macro로 둘을 병행했습니다.",
      },
    ],
    work: [
      { body: "각 프로젝트 업무 분배 및 작업" },
      { body: "메모 및 링크 추가, 공유 기능 작업" },
      { body: "로그인 및 회원가입 작업" },
    ],
    groups: {
      title: "기능",
      eyebrow: "Features",
      items: [
        {
          label: "서비스 기능",
          bullets: [
            "일반 로그인, 소셜 로그인(구글), 회원가입",
            "모음 CRUD, 조각 CRUD, 모음 및 조각 검색",
            "유저 팔로우와 언팔로우, 팔로우한 유저 목록",
            "모음 스크랩, 스크랩한 모음 목록",
            "다른 유저의 조각을 내 조각으로 저장",
            "빠른 조각 추가 시 하단 플로팅 박스로 상세 작성",
            "액세스 토큰 만료 시 리프레시 토큰으로 재발급",
          ],
        },
      ],
    },
    feedback: [
      {
        issue: "사이트 설명이 부족하고 기능을 어디서 쓰는지 모르겠다",
        fix: "모음 페이지 사용법 설명 팝업 제작",
      },
      {
        issue: "조각 만들기가 모음 만들기보다 접근하기 어렵다",
        fix: "조각 목록에 조각 추가 버튼 제작",
      },
      { issue: "소셜 로그인이 잘 안 보인다", fix: "소셜 로그인 버튼 색상 수정" },
      {
        issue: "랜딩 페이지를 내린 뒤 맨 위로 가고 싶다",
        fix: "맨 위로 바로가기 버튼 추가",
      },
      {
        issue: "완료 알림이 확인 팝업이라 매번 눌러야 해서 불편하다",
        fix: "확인 팝업을 토스트 메시지로 교체",
      },
      {
        issue: "로그인 후 랜딩 페이지보다 나의 모음으로 가는 게 좋겠다",
        fix: "로그인 후 나의 모음으로 이동하게 변경",
      },
    ],
    outcome: [
      "개선 전 설문에서는 3일간 응답 73개 중 52.3%가 만족했습니다.",
      "개선 후 설문에서는 1일간 응답 20개 중 90%가 만족했습니다.",
    ],
  },
  {
    slug: "danuh",
    kind: "side",
    detail: false,
    title: "DANUH",
    summary: "단어를 외우기 위한 단어장 웹뷰 앱",
    period: "2023.04 – 2023.12",
    org: "사이드 프로젝트",
    affiliation: "사이드 프로젝트",
    role: "프론트엔드 · 백엔드",
    stack: ["TypeScript", "React Query", "Recoil", "React Router", "Flask", "React Native WebView"],
    hue: 45,
    work: [
      { body: "회사를 다니면서 웹뷰 앱을 더 숙련하기 위해 시작했습니다." },
      {
        body: "React Native + WebView: 웹 개발이 주력이라 앱을 새로 만드는 것보다 빠르고, 업데이트 때 심사 시간이 들지 않습니다.",
      },
      { body: "React Router: 앱처럼 보이도록 네비게이션 푸시/팝을 구현했습니다." },
      { body: "Flask: 백엔드 비중을 최소화하려고 러닝커브가 가장 낮은 Flask를 골랐습니다." },
    ],
  },
];

export const workProjects = projects.filter((p) => p.kind === "work");
export const sideProjects = projects.filter((p) => p.kind === "side");

/** 상세 페이지가 있는 프로젝트. 상세 화면의 "다음 프로젝트"도 이 안에서만 돕니다. */
export const detailProjects = projects.filter((p) => p.detail);

export function getProject(slug: string) {
  return detailProjects.find((project) => project.slug === slug);
}

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug)!;
}
