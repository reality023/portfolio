// ⚠️ 아래 내용은 전부 임시 예시입니다. 실제 정보로 교체하세요.

export const profile = {
  name: "홍길동",
  initials: "길동",
  role: "풀스택 개발자",
  headline: {
    lead: "프론트엔드에 강한",
    highlight: "풀스택 개발자",
    tail: "홍길동입니다.",
  },
  intro:
    "사용자가 체감하는 속도와 완성도를 끝까지 챙깁니다. 화면에서 시작해 API와 데이터베이스까지, 문제 해결에 필요한 곳이라면 어디든 직접 손댑니다.",
  location: "서울, 대한민국",
  status: "새로운 팀을 찾고 있어요",
  email: "hello@example.com",
  resumeUrl: "/resume.pdf",
  links: [
    { label: "GitHub", href: "https://github.com/your-id" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/your-id" },
    { label: "Blog", href: "https://your-blog.example.com" },
  ],
};

export const stats = [
  { label: "개발 경력", value: 5, suffix: "년" },
  { label: "출시한 프로젝트", value: 12, suffix: "개" },
  { label: "초기 로딩 개선", value: 68, suffix: "%" },
];

export const stack = {
  frontend: [
    "TypeScript",
    "React",
    "Next.js",
    "Tailwind CSS",
    "TanStack Query",
    "Zustand",
    "Storybook",
    "Playwright",
  ],
  backend: [
    "Node.js",
    "NestJS",
    "PostgreSQL",
    "Prisma",
    "Redis",
    "Docker",
    "AWS",
    "GitHub Actions",
  ],
};

export const experience = [
  {
    company: "예시 커머스",
    title: "프론트엔드 개발자",
    period: "2023.03 – 현재",
    summary:
      "판매자 어드민 리뉴얼을 리드하고, 사내 디자인 시스템을 구축했습니다.",
  },
  {
    company: "예시 스타트업",
    title: "풀스택 개발자",
    period: "2021.01 – 2023.02",
    summary:
      "실시간 협업 에디터의 프론트엔드와 동기화 서버를 함께 개발했습니다.",
  },
  {
    company: "예시 에이전시",
    title: "웹 개발자",
    period: "2019.07 – 2020.12",
    summary: "브랜드 사이트와 이벤트 페이지 20여 개를 제작하고 운영했습니다.",
  },
];

export const principles = [
  {
    title: "숫자로 확인합니다",
    body: "개선 전후를 측정하고, 체감이 아닌 지표로 결과를 이야기합니다.",
  },
  {
    title: "경계를 넘어 해결합니다",
    body: "화면 문제의 원인이 API에 있다면 API를 고칩니다.",
  },
  {
    title: "다음 사람을 생각합니다",
    body: "문서와 테스트, 일관된 컴포넌트로 팀의 속도를 올립니다.",
  },
];
