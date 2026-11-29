// 내용의 출처는 docs/resume.md 입니다. 이력서에 없는 사실이나 수치는 넣지 않습니다.
// 문제·접근·결과·회고·지표·팀·링크는 선택 항목입니다. 값을 채우면 상세 화면에 해당 구역이 나타납니다.

export type Project = {
  slug: string;
  title: string;
  summary: string;
  period: string;
  /** 소속 (회사 또는 사이드 프로젝트) */
  affiliation: string;
  role: string;
  stack: string[];
  /** 커버 그라디언트의 기준 색상 (0–360) */
  hue: number;
  /** 커버에 그릴 목업의 종류 */
  cover: "commerce" | "contract" | "video";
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
    title: "DearMyHome",
    summary:
      "B2B 인테리어 자재 구매 커머스와 시공 일정 관리 플랫폼의 웹/앱 프론트엔드 전체를 개발했습니다.",
    period: "2022.12 – 2024.06",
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
    title: "ValueLink",
    summary:
      "제약사와 CSO 간 계약 및 실적 관리 플랫폼을 풀스택으로 개발하고 유지보수했습니다.",
    period: "2024.09 – 2025.03",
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
    slug: "pome",
    title: "POME",
    summary:
      "사용자별 맞춤 운동 영상 서비스를 기획부터 백엔드, 모바일 앱까지 맡아 만들었습니다.",
    period: "2025.05 – 2025.10",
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
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
