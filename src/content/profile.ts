// 내용의 출처는 docs/resume.md 와 docs/notion-portfolio.md 입니다. 이력서에 없는 사실이나 수치는 넣지 않습니다.

export const profile = {
  name: "박수봉",
  initials: "수봉",
  role: "풀스택 개발자",
  headline: {
    lead: "프론트엔드에 강한",
    highlight: "풀스택 개발자",
    tail: "박수봉입니다.",
  },
  intro:
    "높은 UI/UX 이해도를 바탕으로, 인프라 구축부터 백엔드 API, 앱 배포까지 프로젝트의 전체 생명주기를 책임집니다.",
  location: "경기도 수원시",
  // TODO: 구직 상태 문구는 아직 확정되지 않았습니다.
  status: "새로운 팀을 찾고 있어요",
  email: "reality023@naver.com",
  /** 비워 두면 이력서 PDF 버튼이 보이지 않습니다. 전화번호와 주소를 뺀 PDF를 public/에 두고 경로를 넣으세요. */
  resumeUrl: "",
  links: [
    { label: "GitHub", href: "https://github.com/reality023" },
    { label: "Blog", href: "https://gridy.tistory.com" },
  ],
};

export type Stat = {
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
};

export const stats: Stat[] = [
  // 2020.05 – 2026.04 경력 기간 합계 (웹 퍼블리셔 기간 포함)
  { label: "경력", value: 4, prefix: "약", suffix: "년" },
  // DearMyHome, CPLink, POME
  { label: "배포한 앱", value: 3, suffix: "개" },
  // DearMyHome: 네이버, 구글, 애플, 카카오
  { label: "소셜 로그인 연동", value: 4, suffix: "종" },
];

/** 이력서의 다섯 분야. 기술 스택 카드에서 화면 쪽과 서버 쪽 두 줄로 흐릅니다. */
export const stack = {
  client: [
    { area: "Frontend", items: ["TypeScript", "React", "Next.js", "React Query", "Redux Toolkit", "Recoil", "Tailwind CSS"] },
    { area: "Mobile (Hybrid)", items: ["Flutter", "React Native (WebView Architecture)"] },
  ],
  server: [
    { area: "Backend", items: ["Python (FastAPI, Flask)"] },
    { area: "DevOps & Cloud", items: ["AWS (S3)", "Naver Cloud Platform", "Docker", "GitHub Actions", "Ubuntu (PM2)"] },
    { area: "Integrations", items: ["Toss Payments", "MUX Video Streaming", "OAuth (Social Logins)"] },
  ],
};

export const experience = [
  {
    company: "주식회사 소프트스퀘어드",
    title: "프론트엔드 개발자 (프리랜서, 외주 개발)",
    period: "2025.12 – 2026.04",
    summary:
      "개인 맞춤형 건강 관리 서비스 Hi-Me의 웹뷰 퍼블리싱 및 API 연동을 개발했습니다.",
  },
  {
    company: "(주) 에코트로닉스",
    title: "풀스택 개발자 (책임)",
    period: "2024.09 – 2025.03",
    summary:
      "제약사 CSO 계약 및 실적 관리 플랫폼 ValueLink를 풀스택으로 개발하고 유지보수했습니다. CSO 지출보고서 플랫폼 CPLink의 인프라를 세팅하고 앱을 배포했습니다.",
  },
  {
    company: "(주) 라우드",
    title: "프론트엔드 개발자 (책임)",
    period: "2022.12 – 2024.06",
    summary:
      "B2B 인테리어 자재 구매 커머스 및 시공 일정 관리 플랫폼 DearMyHome의 웹/앱 프론트엔드 전체를 개발했습니다.",
  },
  {
    company: "(주) 앤코어스",
    title: "프론트엔드 개발자 (사원)",
    period: "2022.09 – 2022.12",
    summary: "기업 및 앱 소개 브랜드 랜딩 페이지를 제작하고, 앱 로그인·회원가입 기능을 개발했습니다.",
  },
  {
    company: "(주) 아가도스",
    title: "웹 퍼블리셔 (주임)",
    period: "2020.05 – 2021.07",
    summary: "자체 노코드 플랫폼 AGADOS의 웹 컴포넌트와 템플릿을 제작·퍼블리싱하고, 플랫폼 사용법 강의를 제작했습니다.",
  },
];

export const principles = [
  {
    title: "인터랙션의 완성도를 챙깁니다",
    body: "인터랙션과 웹 애니메이션 구현에 관심이 많고, 사용자와 맞닿은 프론트엔드의 완성도를 높이는 데 집중합니다.",
  },
  {
    title: "예외 상황까지 검증합니다",
    body: "신중하고 꼼꼼한 성향으로, 개발 과정에서 생길 수 있는 잠재적 리스크와 예외 상황을 철저하게 검증합니다.",
  },
  {
    title: "문서와 대화로 싱크를 맞춥니다",
    body: "안정적인 협업을 위해 문서화와 기술 싱크를 맞추는 적극적인 커뮤니케이션을 지향합니다.",
  },
];

/** design: 디자인 관련 교육·자격증. 카드에서 강조해 보여줍니다. */
export const education = [
  { period: "2025.05 – 2025.10", title: "스파르타 코딩클럽 앱 개발 과정 (Flutter) 수료" },
  { period: "2022.05 – 2022.08", title: "스파르타 코딩클럽 항해99 7기 (프론트엔드, React) 수료" },
  { period: "2019.01 – 2019.08", title: "더조은컴퓨터아트학원 UI/UX 디지털 디자인 전문가 양성 과정 수료", design: true },
  { period: "2015.03 – 2017.02", title: "오산대학교 컴퓨터 정보과 (2년제) 졸업 · 학점 4.03/4.5" },
  { period: "2014.02 – 2014.12", title: "연세직업전문학교 웹영상콘텐츠디자인과정 수료", design: true },
];

export const certificates = [
  { name: "정보처리 산업기사" },
  { name: "웹 디자인 기능사", design: true },
  { name: "컴퓨터 그래픽스 운용 기능사", design: true },
  { name: "GTQ 포토샵 1급", design: true },
  { name: "JLPT N3" },
];
