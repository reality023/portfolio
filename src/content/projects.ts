// ⚠️ 아래 프로젝트는 전부 임시 예시입니다. 실제 프로젝트로 교체하세요.

export type Project = {
  slug: string;
  title: string;
  summary: string;
  period: string;
  role: string;
  team: string;
  stack: string[];
  /** 커버 그라디언트의 기준 색상 (0–360) */
  hue: number;
  /** 커버에 그릴 목업의 종류 */
  cover: "dashboard" | "components" | "editor";
  metrics: { label: string; value: number; prefix?: string; suffix?: string }[];
  problem: string[];
  approach: { title: string; body: string }[];
  outcome: string[];
  retrospective: string;
  links: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    slug: "commerce-admin",
    title: "판매자 어드민 리뉴얼",
    summary:
      "느리고 복잡하던 판매자 어드민을 다시 설계해 초기 로딩을 3배 빠르게 만들었습니다.",
    period: "2023.06 – 2024.02",
    role: "프론트엔드 리드",
    team: "프론트엔드 3명 · 백엔드 2명 · 디자이너 1명",
    stack: ["Next.js", "TypeScript", "TanStack Query", "Playwright"],
    hue: 255,
    cover: "dashboard",
    metrics: [
      { label: "초기 로딩 (LCP)", value: 68, prefix: "-", suffix: "%" },
      { label: "주문 처리 시간", value: 40, prefix: "-", suffix: "%" },
      { label: "문의 건수", value: 35, prefix: "-", suffix: "%" },
    ],
    problem: [
      "대시보드 첫 화면이 뜨기까지 평균 4.2초가 걸렸고, 판매자 문의의 상당수가 '느리다'는 내용이었습니다.",
      "페이지마다 데이터 요청 방식이 달라 같은 데이터를 중복으로 불러오고 있었습니다.",
    ],
    approach: [
      {
        title: "측정부터 시작",
        body: "실사용자 지표를 수집해 병목이 큰 화면 다섯 개를 골랐습니다. 감이 아니라 데이터로 우선순위를 정했습니다.",
      },
      {
        title: "서버 렌더링과 스트리밍",
        body: "핵심 지표 영역은 서버에서 먼저 그리고, 무거운 차트는 스트리밍으로 뒤이어 보여주도록 바꿨습니다.",
      },
      {
        title: "요청 구조 통일",
        body: "데이터 요청을 한 계층으로 모아 캐시 키를 표준화하고, 중복 요청을 없앴습니다.",
      },
    ],
    outcome: [
      "LCP가 4.2초에서 1.3초로 줄었습니다.",
      "주문 한 건을 처리하는 데 걸리는 시간이 40% 줄었습니다.",
      "'느리다'는 문의가 출시 다음 분기에 35% 감소했습니다.",
    ],
    retrospective:
      "성능 개선은 한 번의 작업이 아니라 유지되는 체계여야 한다는 것을 배웠습니다. 이후 배포마다 성능 예산을 검사하도록 CI에 추가했습니다.",
    links: [{ label: "GitHub", href: "https://github.com/your-id/project" }],
  },
  {
    slug: "design-system",
    title: "사내 디자인 시스템",
    summary:
      "제품 네 개가 함께 쓰는 컴포넌트 라이브러리를 만들어 화면 개발 시간을 줄였습니다.",
    period: "2024.03 – 2024.11",
    role: "설계 및 개발",
    team: "프론트엔드 2명 · 디자이너 2명",
    stack: ["React", "TypeScript", "Storybook", "Tailwind CSS"],
    hue: 170,
    cover: "components",
    metrics: [
      { label: "공용 컴포넌트", value: 62, suffix: "개" },
      { label: "화면 개발 시간", value: 30, prefix: "-", suffix: "%" },
      { label: "접근성 위반", value: 90, prefix: "-", suffix: "%" },
    ],
    problem: [
      "제품마다 버튼과 입력창이 제각각이라 같은 UI를 여러 번 만들고 있었습니다.",
      "디자인 시안과 실제 화면의 차이를 맞추는 데 리뷰 시간이 많이 들었습니다.",
    ],
    approach: [
      {
        title: "토큰부터 정의",
        body: "색상, 간격, 글자 크기를 디자이너와 함께 토큰으로 정리하고 Figma와 코드가 같은 이름을 쓰게 했습니다.",
      },
      {
        title: "접근성을 기본값으로",
        body: "키보드 조작과 스크린 리더 지원을 컴포넌트에 내장해, 쓰는 쪽에서 신경 쓰지 않아도 되게 했습니다.",
      },
      {
        title: "문서와 자동 검증",
        body: "Storybook 문서와 시각 회귀 테스트를 붙여 변경이 다른 제품을 깨뜨리지 않는지 자동으로 확인했습니다.",
      },
    ],
    outcome: [
      "공용 컴포넌트 62개를 네 개 제품에 적용했습니다.",
      "새 화면을 만드는 시간이 평균 30% 줄었습니다.",
      "자동 접근성 검사 위반이 90% 감소했습니다.",
    ],
    retrospective:
      "좋은 컴포넌트보다 어려운 것은 팀이 실제로 쓰게 만드는 일이었습니다. 마이그레이션 가이드와 주간 오피스 아워가 도입에 가장 큰 역할을 했습니다.",
    links: [{ label: "Storybook", href: "https://storybook.example.com" }],
  },
  {
    slug: "realtime-editor",
    title: "실시간 협업 에디터",
    summary:
      "여러 사람이 동시에 편집하는 문서 에디터의 화면과 동기화 서버를 함께 만들었습니다.",
    period: "2021.09 – 2022.12",
    role: "풀스택 개발",
    team: "개발 4명 · 디자이너 1명",
    stack: ["React", "Node.js", "WebSocket", "PostgreSQL", "Redis"],
    hue: 330,
    cover: "editor",
    metrics: [
      { label: "동시 편집자", value: 50, suffix: "명" },
      { label: "동기화 지연", value: 120, suffix: "ms" },
      { label: "편집 충돌 유실", value: 0, suffix: "건" },
    ],
    problem: [
      "두 사람이 같은 문단을 고치면 한쪽의 수정이 사라지는 문제가 있었습니다.",
      "네트워크가 끊겼다 돌아오면 문서가 서로 다른 상태로 남았습니다.",
    ],
    approach: [
      {
        title: "충돌 없는 자료구조 도입",
        body: "CRDT 기반으로 편집 연산을 바꿔, 순서가 달라도 모두가 같은 결과에 도달하게 했습니다.",
      },
      {
        title: "동기화 서버 설계",
        body: "WebSocket 서버를 Redis Pub/Sub으로 묶어 서버를 늘려도 같은 문서의 편집자가 연결되게 했습니다.",
      },
      {
        title: "오프라인 복구",
        body: "끊긴 동안의 편집을 로컬에 쌓아두었다가 재연결 시 자동으로 병합했습니다.",
      },
    ],
    outcome: [
      "문서 하나에 50명이 동시에 편집해도 안정적으로 동작했습니다.",
      "편집이 다른 사람 화면에 반영되기까지 평균 120ms가 걸렸습니다.",
      "도입 이후 편집 유실 신고가 0건이었습니다.",
    ],
    retrospective:
      "화면과 서버를 함께 맡았기에 프로토콜을 양쪽 사정에 맞게 설계할 수 있었습니다. 풀스택으로 일하는 가치를 가장 크게 느낀 프로젝트입니다.",
    links: [{ label: "GitHub", href: "https://github.com/your-id/editor" }],
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
