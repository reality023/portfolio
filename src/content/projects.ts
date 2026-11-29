// 내용의 출처는 docs/resume.md 입니다. 이력서에 없는 사실이나 수치는 넣지 않습니다.
// 문제·접근·결과·회고·지표·팀·링크는 선택 항목입니다. 값을 채우면 상세 화면에 해당 구역이 나타납니다.

export type Project = {
  slug: string;
  /** work: 회사 프로젝트, side: 사이드 프로젝트 */
  kind: "work" | "side";
  /** 상세 페이지가 있는지. false면 메인의 카드에서 "한 일"까지 모두 보여주고 링크를 걸지 않습니다. */
  detail: boolean;
  title: string;
  summary: string;
  period: string;
  /** 메인 카드에 보이는 소속 (회사명 또는 부트캠프 프로젝트) */
  org: string;
  /** 상세 화면에 보이는 소속 */
  affiliation: string;
  /** 이력서에 역할이 없으면 비워 둡니다. */
  role?: string;
  stack: string[];
  /** 커버 그라디언트의 기준 색상 (0–360) */
  hue: number;
  /** 커버에 그릴 목업의 종류. 없으면 커버를 그리지 않습니다. */
  cover?: "commerce" | "contract" | "video" | "challenge";
  /** 커버 왼쪽 아래에 띄우는 사실 정보. 없으면 숨깁니다. */
  coverChip?: { value: string; label: string };
  /** 이력서의 "한 일". title이 없으면 본문만 보여줍니다. */
  work: { title?: string; body: string }[];
  team?: string;
  metrics?: { label: string; value: number; prefix?: string; suffix?: string }[];
  problem?: string[];
  approach?: { title: string; body: string }[];
  outcome?: string[];
  retrospective?: string;
  links?: { label: string; href: string }[];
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
    stack: ["AWS", "React", "Next.js", "Redux Toolkit"],
    hue: 28,
    cover: "commerce",
    coverChip: { value: "Web · App", label: "프론트엔드 전체 개발" },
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
    stack: ["Naver Cloud Platform", "FastAPI", "Next.js", "Recoil", "React Query", "Docker"],
    hue: 205,
    cover: "contract",
    coverChip: { value: "Full-stack", label: "FastAPI · Next.js · NCP" },
    work: [
      {
        title: "레거시 유지보수 및 리팩토링",
        body: "기존 외주 개발 서비스의 크리티컬 버그를 수정하고, 파일 저장 방식을 로컬 저장에서 AWS S3로 마이그레이션해 안정성을 확보했습니다.",
      },
      {
        title: "인프라 및 CI/CD 구축",
        body: "On-Premise 환경의 FE/BE 개발 서버와 NCP 기반 운영 서버를 직접 세팅하고 관리했습니다. Docker와 GitHub Actions로 자동 배포 파이프라인을 구축했습니다.",
      },
      {
        title: "코어 비즈니스 로직 개발",
        body: "제약회사와 CSO 간 계약 관리 기능, 전자계약 모듈, 실적 정산 관리 시스템을 개발했습니다.",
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
    hue: 330,
    cover: "challenge",
    coverChip: { value: "WebView", label: "React · React Query" },
    work: [
      {
        title: "미션/챌린지 웹뷰 아키텍처",
        body: "하이브리드 앱 내부 핵심 콘텐츠인 미션/챌린지 기능의 웹뷰 프론트엔드 아키텍처를 구현했습니다.",
      },
      {
        title: "반응형 퍼블리싱과 API 연동",
        body: "디자인 가이드에 맞춘 반응형 웹 표준 퍼블리싱과 API 연동을 했습니다.",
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
    affiliation: "사이드 프로젝트 · 부트캠프",
    role: "기획 · 백엔드 · 모바일 앱",
    stack: ["Flutter", "FastAPI", "MUX", "Supabase", "AWS S3"],
    hue: 150,
    cover: "video",
    coverChip: { value: "Flutter", label: "MUX 비디오 스트리밍" },
    work: [
      {
        title: "서비스 기획과 데이터 모델링",
        body: "아이디어 빌딩 단계부터 참여해 전체 서비스 아키텍처 기획과 데이터 모델링(Supabase)을 총괄했습니다.",
      },
      {
        title: "백엔드 API와 영상 스트리밍",
        body: "FastAPI로 백엔드 API를 설계하고, 대용량 고화질 비디오 전송을 위해 MUX 비디오 스트리밍 API를 연동했습니다.",
      },
      {
        title: "모바일 앱 개발과 배포",
        body: "Flutter로 비디오 플레이어 인터랙션 제어 모듈이 탑재된 모바일 앱을 개발하고 배포했습니다.",
      },
    ],
  },
  {
    slug: "moum",
    kind: "side",
    detail: false,
    title: "MOUM",
    summary: "간단 메모 및 링크 저장·공유 서비스",
    period: "2022.07 – 2022.08",
    org: "부트캠프 사이드 프로젝트",
    affiliation: "사이드 프로젝트 · 부트캠프",
    stack: ["React", "Tailwind CSS", "React Query", "Recoil"],
    hue: 280,
    work: [
      { body: "각 프로젝트 업무 분배 및 작업" },
      { body: "메모 및 링크 추가, 공유 기능 작업" },
      { body: "로그인 및 회원가입 작업" },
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
