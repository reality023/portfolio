// 내용의 출처는 docs/resume.md 와 docs/notion-portfolio.md 둘뿐입니다. 없는 사실이나 수치는 넣지 않습니다.
// 두 문서가 다르면 이력서를 따르고, 어느 쪽이 맞는지 모르는 사실은 양쪽에 맞는 표현을 씁니다.
// 선택 항목은 값을 채우면 상세 화면에 해당 구역이 나타나고, 비우면 숨겨집니다.

/** 화면 자료. 파일은 public/projects/ 아래에 웹용으로 변환해 두었습니다. */
export type Media = {
  src: string;
  width: number;
  height: number;
  /** 한국어 대체 텍스트 */
  alt: string;
  caption?: string;
  /** 움직이는 WebP. 최적화 없이 그대로 내보냅니다. */
  animated?: boolean;
  /** 같은 화면의 다크 테마 시안. 있으면 사이트 테마에 맞는 쪽을 보여줍니다. */
  darkSrc?: string;
};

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
  /**
   * 진행 상태. "in-progress"면 메인의 "In Progress" 묶음에 놓이고,
   * 끝나면 이 값을 지우거나 "done"으로 바꾸기만 하면 원래 묶음(Work/Side Projects)으로 옮겨집니다.
   */
  status?: "done" | "in-progress";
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
  cover?: "commerce" | "contract" | "video" | "challenge" | "memo" | "remote" | "notes";
  /** 진행 중 카드에서 상태 옆에 붙는 작은 표시 */
  labels?: string[];
  /** 커버 대신 카드에 넣는 그림. hero-stack은 첫 화면의 유리판 4겹을 작게 그린 것 */
  illustration?: "hero-stack";
  /** 커버의 창 안에 CSS 그림 대신 넣을 실제 화면 */
  coverImage?: Media;
  /** 메인 카드에 붙는 작은 앱 아이콘 */
  icon?: Media;
  /** 상세 페이지가 없는 카드에서 눌러서 크게 보는 그림 */
  figure?: Media;
  /** 커버 왼쪽 아래에 띄우는 사실 정보. 없으면 숨깁니다. */
  coverChip?: { value: string; label: string };
  /** 수치. note에는 수치의 조건(기간, 응답 수 등)을 적습니다. */
  metrics?: {
    label: string;
    value: number;
    prefix?: string;
    suffix?: string;
    note?: string;
    /** 수치의 근거가 되는 그림 (설문 결과 등) */
    media?: Media;
  }[];
  background?: string[];
  problem?: string[];
  approach?: { title: string; body: string }[];
  /** 기술을 고른 이유 */
  decisions?: { title: string; body: string }[];
  /** 기술 선정 구역 위에 놓는 그림 (아키텍처 등) */
  decisionsFigure?: Media;
  /** "한 일". 메인의 작은 카드에서는 body만 보여줍니다. */
  work: WorkItem[];
  /** 묶음으로 나눈 작업·기능 목록 (기간별 작업, 앱과 관리자 페이지 등) */
  groups?: {
    title: string;
    eyebrow: string;
    items: { label: string; note?: string; bullets: Bullet[] }[];
  };
  /** 사용자 피드백과 그에 맞춘 개선. media는 개선 결과 화면입니다. */
  feedback?: { issue: string; fix: string; media?: Media }[];
  /** 밝은 디자인 시안이라 다크 테마에서 밝기를 살짝 낮춰 보여줍니다. */
  softDarkScreens?: boolean;
  /** 화면으로 보기. phone은 세로 앱 화면 가로 갤러리, desktop은 순서가 있는 흐름 */
  screens?: {
    label: string;
    body?: string;
    kind: "phone" | "desktop";
    shots: Media[];
  }[];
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
        body: "기존 외주 개발 서비스의 크리티컬 버그를 수정하고, NCP 인스턴스 안에 저장하던 파일을 NCP Object Storage로 마이그레이션해 안정성을 확보했습니다.",
      },
      {
        title: "인프라 및 CI/CD 구축",
        body: "On-Premise 환경의 FE/BE 개발 서버와 NCP 기반 운영 서버를 직접 세팅하고 관리했습니다. Docker와 GitHub Actions로 자동 배포 파이프라인을 구축했습니다.",
        points: ["개발·운영 서버 분리와 자동 배포 세팅", "NCP Object Storage 연동"],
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
    coverImage: {
      src: "/projects/pome/cover.webp",
      width: 420,
      height: 887,
      alt: "POME 앱 맞춤 운동 탭 화면",
    },
    screens: [
      {
        label: "로그인과 홈",
        body: "카카오, 구글, 애플 소셜 로그인과 체형 분석·맞춤 운동·마이페이지 3종 탭으로 이루어진 홈 화면입니다. 화면 속 개인 정보는 가렸습니다.",
        kind: "phone",
        shots: [
          { src: "/projects/pome/app-02.webp", width: 540, height: 1140, alt: "POME 앱 로그인 화면. 카카오, Google, Apple로 시작하기 버튼이 있다", caption: "소셜 로그인" },
          { src: "/projects/pome/app-03.webp", width: 540, height: 1140, alt: "체형 분석 탭. 정밀 체형분석 패키지와 AI 간단 체형분석 신청 카드. 패키지 혜택 문장 속 이름은 회색으로 가렸다", caption: "체형 분석 탭" },
          { src: "/projects/pome/app-04.webp", width: 540, height: 1140, alt: "맞춤 운동 탭. 정밀 체형분석 패키지를 신청하면 맞춤 운동을 할 수 있다는 안내", caption: "맞춤 운동 탭" },
          { src: "/projects/pome/app-05.webp", width: 540, height: 1140, alt: "마이페이지 탭. 설정과 개인정보 처리방침, 로그아웃 등 메뉴 목록", caption: "마이페이지 탭" },
        ],
      },
      {
        label: "정밀 체형 분석",
        body: "체형 사진을 등록하고 알림을 설정해 두면, 분석이 끝난 뒤 결과 화면에서 리포트를 확인합니다. 화면 속 이름과 프로필은 가렸습니다.",
        kind: "phone",
        shots: [
          { src: "/projects/pome/app-06.webp", width: 540, height: 1140, alt: "분석을 위해 앞모습, 옆모습, 뒷모습 사진 4장을 첨부하는 화면. 예시 그림은 캐릭터다", caption: "체형 사진 등록" },
          { src: "/projects/pome/app-07.webp", width: 540, height: 1140, alt: "체형을 분석해 리포트를 보내드리겠다는 안내와 알림 켜기 버튼", caption: "알림 설정" },
          { src: "/projects/pome/app-08.webp", width: 540, height: 1140, alt: "체형 정밀 분석 리포트가 도착했다는 화면과 리포트 열어보기 버튼", caption: "리포트 도착" },
          { src: "/projects/pome/app-09.webp", width: 540, height: 1140, alt: "상체 부위별로 해당하는 유형을 알려주는 화면. 목, 등, 어깨, 몸통별 유형 선택과 코멘트. 코멘트 작성자의 이름과 프로필은 회색으로 가렸다", caption: "부위별 유형" },
          { src: "/projects/pome/app-10.webp", width: 540, height: 1140, alt: "체형 분석 요약. 균형 점수와 부위별 상태를 보여주는 방사형 그래프", caption: "분석 결과" },
          { src: "/projects/pome/app-11.webp", width: 540, height: 1140, alt: "체형에 대한 종합 의견과 체형 분석 스케치 화면. 사용자 이름과 의견 작성자의 이름, 프로필은 회색으로 가렸다", caption: "종합 의견" },
        ],
      },
      {
        label: "간단 체형 분석 (AI)",
        body: "GPT API로 구현한 AI 체형 분석입니다. 신청 후 바로 결과를 확인할 수 있습니다.",
        kind: "phone",
        shots: [
          { src: "/projects/pome/app-13.webp", width: 540, height: 1140, alt: "체형을 분석 중이라는 안내와 분석 완료 알림 받기 버튼", caption: "분석 중" },
          { src: "/projects/pome/app-14.webp", width: 540, height: 1140, alt: "체형 분석 결과. 총점과 코멘트 요약, 부위별 분석 결과", caption: "분석 결과" },
        ],
      },
      // ── 인물은 블러 처리함: 운동 영상 화면 (pome-15~19, Figma에서 블러한 파일로 교체) ──
      // 공개하지 않기로 하면 이 { label: "맞춤 운동", ... } 항목 하나만 지우면 됩니다.
      {
        label: "맞춤 운동",
        body: "관리자 페이지에서 배정한 31일치 운동을 날짜별 영상으로 따라 합니다. 영상 속 인물은 블러 처리했습니다.",
        kind: "phone",
        shots: [
          { src: "/projects/pome/app-15.webp", width: 540, height: 1140, alt: "1달 맞춤운동 챌린지 화면. 1일차 진행 표시와 이번 주 운동 완료 기록 달력. 아래 영상 썸네일은 블러 처리했다", caption: "1달 맞춤운동 챌린지" },
          { src: "/projects/pome/app-16.webp", width: 540, height: 1140, alt: "1일차 운동 영상 재생 화면과 허벅지 근육 활성화 운동 설명. 영상 속 인물은 블러 처리했다", caption: "1일차 운동 영상" },
          { src: "/projects/pome/app-17.webp", width: 540, height: 1140, alt: "이전 운동 다시보기 화면. 부위별 필터와 운동 영상 6개 목록. 썸네일 속 인물은 블러 처리했다", caption: "이전 운동 다시보기" },
          { src: "/projects/pome/app-18.webp", width: 540, height: 1140, alt: "오늘의 맞춤 운동 목록. 영상 3개와 맞춤 운동 제공 안내. 썸네일 속 인물은 블러 처리했다", caption: "오늘의 맞춤 운동" },
          { src: "/projects/pome/app-19.webp", width: 540, height: 1140, alt: "오늘의 맞춤 운동 목록에서 첫 운동에 운동완료 표시가 붙은 화면. 썸네일 속 인물은 블러 처리했다", caption: "운동 완료 표시" },
        ],
      },
      {
        label: "관리자 페이지 · 회원 관리",
        body: "회원 수와 간단한 회원 정보 수정으로 이루어져 있습니다.",
        kind: "desktop",
        shots: [
          { src: "/projects/pome/admin-21.webp", width: 1400, height: 857, alt: "관리자 페이지 회원관리 표. 역할, 회원가입 여부, 가입일과 수정·삭제 버튼. ID와 닉네임 칸은 회색으로 가렸다", caption: "회원 목록에서 역할과 가입 여부를 보고 정보를 수정합니다. (ID와 닉네임은 가렸습니다)" },
        ],
      },
      {
        label: "관리자 페이지 · 체형 분석에서 운동 배정까지",
        body: "유저가 체형 사진을 등록하면 관리자 페이지에서 분석 리포트를 작성하고, 31일치 운동을 세팅해 배정합니다.",
        kind: "desktop",
        shots: [
          { src: "/projects/pome/admin-22.webp", width: 1400, height: 857, alt: "관리자 페이지 정밀 체형 분석 목록. 분석 요청과 완료 상태, 생성일. ID와 닉네임 칸은 회색으로 가렸다", caption: "유저가 체형 사진을 등록하면 정밀 체형 분석 목록에 들어오고, 사진을 내려받아 체형이 얼마나 틀어졌는지 등을 직접 분석합니다. (ID와 닉네임은 가렸습니다)" },
          { src: "/projects/pome/admin-23.webp", width: 1400, height: 857, alt: "관리자 페이지의 체형 분석 리포트 작성 화면. 왼쪽에 결과 이미지와 원본 이미지 칸, 오른쪽에 부위별 분석 항목", caption: "유저가 올린 이미지를 내려받아 분석하고, 분석 결과 이미지를 업로드합니다." },
          { src: "/projects/pome/admin-24.webp", width: 1400, height: 857, alt: "최종 의견 입력란과 부위별 점수를 설정하는 방사형 그래프 화면", caption: "유저에게 표시될 그래프를 설정합니다." },
          { src: "/projects/pome/admin-25.webp", width: 1400, height: 857, alt: "1일차부터 31일차까지 칸이 나뉜 맞춤 운동 선택 화면", caption: "31일치 운동을 세팅합니다." },
          { src: "/projects/pome/admin-26.webp", width: 1400, height: 857, alt: "맞춤 운동 선택 화면 위에 열린 프리셋 가져오기 창. 전체 불러오기와 일부 불러오기 버튼", caption: "기존에 정해둔 운동 프리셋에서 일부 또는 전체를 가져와 씁니다." },
          { src: "/projects/pome/admin-27.webp", width: 1400, height: 857, alt: "날짜별 칸마다 운동이 채워진 맞춤 운동 선택 화면과 완료 버튼", caption: "매핑이 끝나면 완료해 운동을 배정합니다." },
        ],
      },
      // ── 인물은 블러 처리함: 영상 썸네일이 있는 화면 (pome-28, Figma에서 블러한 파일로 교체) ──
      // 공개하지 않기로 하면 이 { label: "관리자 페이지 · 동영상 관리", ... } 항목 하나만 지우면 됩니다.
      {
        label: "관리자 페이지 · 동영상 관리",
        body: "MUX API로 스트리밍 방식의 동영상 업로드와 보기 기능을 구현했습니다. 썸네일 속 인물은 블러 처리했습니다.",
        kind: "desktop",
        shots: [
          { src: "/projects/pome/admin-28.webp", width: 1400, height: 857, alt: "관리자 페이지 동영상 관리 화면. 카테고리, 동영상 썸네일, 제목, 키워드가 있는 영상 목록. 썸네일 속 인물은 블러 처리했다", caption: "운동 영상을 올리고 목록에서 관리합니다." },
        ],
      },
      {
        label: "개발자용 AI 테스트 페이지",
        kind: "desktop",
        shots: [
          { src: "/projects/pome/admin-29.webp", width: 1400, height: 857, alt: "정면, 좌측, 우측, 후면 사진 업로드 칸과 분석 시작 버튼이 있는 AI 테스트 화면", caption: "체형 사진을 올려 GPT API로 구현한 API의 결과 데이터를 확인합니다." },
        ],
      },
    ],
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
    coverImage: {
      src: "/projects/moum/cover.webp",
      width: 900,
      height: 508,
      alt: "MOUM 나의 모음 페이지. 링크를 입력해 저장하는 검색창과 프로필",
    },
    decisionsFigure: {
      src: "/projects/moum/architecture.webp",
      width: 1600,
      height: 790,
      alt: "MOUM 서비스 아키텍처 그림. 프론트엔드의 React, React Query, Recoil, Axios, styled-components, Tailwind CSS와 백엔드, 배포 구성",
      caption: "서비스 아키텍처",
    },
    coverChip: { value: "React Query", label: "Recoil · Tailwind CSS" },
    metrics: [
      {
        label: "개선 전 만족도",
        value: 52.3,
        suffix: "%",
        note: "3일간 응답 67개",
        media: {
          src: "/projects/moum/survey-before.webp",
          width: 784,
          height: 374,
          alt: "개선 전 만족도 설문 결과 막대 그래프. 응답 67개, 4점 20개(29.9%), 5점 15개(22.4%)",
          caption: "개선 전 설문 · 응답 67개",
        },
      },
      {
        label: "개선 후 만족도",
        value: 90,
        suffix: "%",
        note: "1일간 응답 20개",
        media: {
          src: "/projects/moum/survey-after.webp",
          width: 787,
          height: 370,
          alt: "개선 후 만족도 설문 결과 막대 그래프. 응답 20개, 4점 4개(20%), 5점 14개(70%)",
          caption: "개선 후 설문 · 응답 20개",
        },
      },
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
        media: {
          src: "/projects/moum/feedback-guide.webp",
          width: 880,
          height: 496,
          alt: "모음 페이지에서 물음표 버튼을 누르면 'moum 사용 가이드' 팝업이 열리고, 안내 장면을 차례로 넘겨 보는 움직이는 화면",
          caption: "사용법 설명 팝업",
          animated: true,
        },
      },
      {
        issue: "조각 만들기가 모음 만들기보다 접근하기 어렵다",
        fix: "조각 목록에 조각 추가 버튼 제작",
      },
      {
        issue: "소셜 로그인이 잘 안 보인다",
        fix: "소셜 로그인 버튼 색상 수정",
        media: {
          src: "/projects/moum/feedback-social-login.webp",
          width: 513,
          height: 644,
          alt: "구글 계정으로 시작하기 버튼이 위에 있는 MOUM 로그인 화면",
          caption: "소셜 로그인 버튼",
        },
      },
      {
        issue: "랜딩 페이지를 내린 뒤 맨 위로 가고 싶다",
        fix: "맨 위로 바로가기 버튼 추가",
        media: {
          src: "/projects/moum/feedback-scroll-top.webp",
          width: 760,
          height: 429,
          alt: "랜딩 페이지를 아래로 내린 뒤 오른쪽 아래 맨 위로 버튼을 눌러 최상단으로 돌아가는 움직이는 화면",
          caption: "맨 위로 바로가기 버튼",
          animated: true,
        },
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
      "개선 전 설문에서는 3일간 응답 67개 중 52.3%가 만족했습니다.",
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
    links: [{ label: "GitHub", href: "https://github.com/TTWord/DanuhWeb" }],
    icon: {
      src: "/projects/danuh/icon.webp",
      width: 160,
      height: 161,
      alt: "DANUH 앱 아이콘. 보라색 바탕에 픽셀로 그린 단어장 캐릭터",
    },
    figure: {
      src: "/projects/danuh/architecture.webp",
      width: 2000,
      height: 1029,
      alt: "DANUH 서비스 아키텍처 그림. React, React Query, Recoil, Axios 프론트엔드와 Flask 백엔드, AWS 배포 구성",
      caption: "서비스 아키텍처",
    },
    work: [
      { body: "회사를 다니면서 웹뷰 앱을 더 숙련하기 위해 시작했습니다." },
      {
        body: "React Native + WebView: 웹 개발이 주력이라 앱을 새로 만드는 것보다 빠르고, 업데이트 때 심사 시간이 들지 않습니다.",
      },
      { body: "React Router: 앱처럼 보이도록 네비게이션 푸시/팝을 구현했습니다." },
      { body: "Flask: 백엔드 비중을 최소화하려고 러닝커브가 가장 낮은 Flask를 골랐습니다." },
    ],
  },
  {
    slug: "portfolio-site",
    kind: "side",
    status: "in-progress",
    detail: false,
    title: "포트폴리오 사이트",
    summary: "지금 보고 있는 이 포트폴리오 사이트",
    period: "2026.11 – 진행 중",
    org: "사이드 프로젝트",
    affiliation: "사이드 프로젝트",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "three.js", "Motion"],
    hue: 255,
    illustration: "hero-stack",
    labels: ["AI 에이전트와 함께 제작"],
    work: [
      { body: "Next.js App Router로 만들고, 페이지를 빌드할 때 정적으로 미리 렌더링합니다." },
      {
        body: "첫 화면의 3D 장면을 three.js로 그리고, 동작 줄이기 설정이나 모바일·저사양 기기, WebGL2가 없는 환경에서는 CSS로 만든 대체 화면을 보여줍니다.",
      },
      { body: "프로젝트 카드의 커버가 상세 페이지의 커버로 이어지는 뷰 트랜지션을 넣었습니다." },
      { body: "다크/라이트 테마를 직접 고를 수 있고, 고른 테마는 새로고침해도 깜빡임 없이 유지됩니다." },
      { body: "벤토 그리드로 카드를 배치하고, Motion으로 카드의 기울기와 등장 효과를 줍니다." },
      {
        body: "방향과 요구 사항을 정하고 결과를 검토했습니다. 구현은 AI 코딩 에이전트 Claude와 Codex가 맡았고, Orca에서 관리자 에이전트 하나가 여러 워커 에이전트에게 작업을 나눠 맡기는 방식으로 진행했습니다. 기획과 화면 시안, 스크린샷의 개인 정보 가림 처리는 Figma MCP로 했습니다.",
      },
    ],
  },
  // 진행 중 카드는 최근 커밋 순서(포트폴리오 사이트 → GLink → Nots)로 둡니다.
  // 근거와 제외한 내용은 docs/side-projects.md에 정리했습니다.
  // 실제 화면이 생기면 coverImage를 넣으면 CSS 그림 대신 커버 창 안에 표시됩니다(POME·MOUM과 같은 방식).
  {
    slug: "glink",
    kind: "side",
    status: "in-progress",
    detail: true,
    title: "GLink",
    summary: "휴대폰·태블릿이나 다른 컴퓨터에서 Mac과 Windows PC에 원격으로 연결하는 앱",
    period: "2026.11 – 진행 중",
    org: "사이드 프로젝트",
    affiliation: "사이드 프로젝트",
    stack: ["Flutter", "SwiftUI", "WebRTC", "FastAPI", "SQLite"],
    hue: 190,
    cover: "remote",
    coverImage: {
      src: "/projects/glink/cover.webp",
      width: 1100,
      height: 804,
      alt: "GLink 태블릿 원격 작업 화면 디자인 시안. 원격 컴퓨터 화면 아래에 내장 키보드와 트랙패드가 고정되어 있다",
    },
    labels: ["AI 에이전트와 함께 제작"],
    facts: [
      { label: "Apps", value: "Mac 호스트 앱(SwiftUI) · 모바일·Windows 앱(Flutter) · 서버(FastAPI)" },
    ],
    background: [
      "휴대폰·태블릿(Android, iOS·iPadOS)이나 다른 컴퓨터에서 Mac과 Windows PC에 원격으로 연결해 화면을 보고 조작하는 앱입니다.",
      "공유할 PC에서 계정에 로그인해 기기를 등록하고 공유를 시작하면, 같은 계정으로 로그인한 기기에서 목록의 PC를 골라 연결합니다. 연결 요청은 PC에서 승인합니다.",
    ],
    softDarkScreens: true,
    screens: [
      {
        label: "제어하는 기기",
        body: "Figma 디자인 시안입니다. 화면에 보이는 기기 이름, 연결 상태, 설정값은 디자인에 넣은 예시입니다. 원격 화면·입력, 트랙패드, 화질·코덱 설정은 저장소에서 구현을 확인했습니다.",
        kind: "desktop",
        shots: [
          { src: "/projects/glink/01-tablet-workspace.webp", width: 1600, height: 1170, alt: "태블릿 원격 작업 디자인 시안. 원격 Mac의 작업 노트 창이 보이고, 아래에 한글 자판의 내장 키보드와 트랙패드가 있다", caption: "태블릿에서 원격 컴퓨터를 보면서 화면 아래에 고정한 키보드와 트랙패드로 입력합니다." },
          { src: "/projects/glink/05-video-settings.webp", width: 1600, height: 948, alt: "연결 설정 창의 영상 탭 디자인 시안. 화질 절약·균형·고화질 선택, 영상 대역폭 상한, 영상 코덱 선택", caption: "세션 중 화질, 영상 대역폭 상한과 코덱을 설정합니다." },
        ],
      },
      {
        label: "휴대폰",
        body: "Figma 디자인 시안입니다. 계정 연결과 기기 목록은 저장소에서 구현을 확인했습니다.",
        kind: "phone",
        shots: [
          { src: "/projects/glink/03-mobile-computers.webp", width: 540, height: 1135, alt: "휴대폰의 내 Mac 목록 디자인 시안. 연결 가능, 사용 중, 오프라인 상태의 Mac 세 대와 연결 버튼", caption: "등록된 Mac의 상태를 보고 연결할 기기를 고릅니다." },
        ],
      },
      {
        label: "공유하는 PC",
        body: "Figma 디자인 시안입니다. Mac 공유 대기 화면은 라이트·다크 시안이 있어 사이트 테마에 맞는 쪽을 보여줍니다. 호스트 승인은 저장소에서 구현을 확인했습니다.",
        kind: "desktop",
        shots: [
          { src: "/projects/glink/02-host-sharing-light.webp", darkSrc: "/projects/glink/02-host-sharing-dark.webp", width: 1600, height: 1083, alt: "GLink Desktop의 내 Mac 공유 화면 디자인 시안. 연결을 기다리는 중이라는 상태 카드와 화면 기록·손쉬운 사용 권한, 자동 허용 기기 항목", caption: "Mac이 연결을 기다리는 동안 공유 상태와 화면 기록·입력 권한을 확인합니다." },
          { src: "/projects/glink/04-windows-approval.webp", width: 1600, height: 1132, alt: "Windows의 연결 승인 디자인 시안. 요청한 태블릿과 허용할 화면 보기·원격 입력 범위, 이 기기 기억 스위치, 거절과 연결 승인 버튼", caption: "Windows에서 요청 기기와 허용할 제어 범위를 확인하고 처음 연결을 승인합니다." },
        ],
      },
    ],
    coverChip: { value: "WebRTC", label: "Flutter · SwiftUI" },
    work: [
      { body: "같은 계정으로 로그인한 기기에서 공유 중인 PC를 골라 화면을 보고 마우스·키보드로 조작합니다. 연결 요청은 PC에서 승인합니다." },
      { body: "Mac 앱은 SwiftUI와 ScreenCaptureKit, 모바일·Windows 앱은 Flutter로 만들었습니다." },
      { body: "서버(FastAPI)는 로그인과 기기 목록, 연결 준비를 맡고, 화면과 입력은 기기끼리 WebRTC로 직접 주고받습니다." },
      { body: "화질·대역폭 설정과 물리 키보드의 키 배치 설정을 넣었습니다." },
      { body: "AI 코딩 에이전트 Claude와 Codex를 함께 써서 개발하고 있습니다." },
    ],
  },
  {
    slug: "nots",
    kind: "side",
    status: "in-progress",
    detail: true,
    title: "Nots",
    summary: "오프라인에서도 쓰는 Markdown 노트 데스크톱 앱과 동기화 서버",
    period: "2026.11 – 진행 중",
    org: "사이드 프로젝트",
    affiliation: "사이드 프로젝트",
    stack: ["Electron", "React", "CodeMirror", "Node.js", "Fastify", "WebSocket"],
    hue: 30,
    cover: "notes",
    coverImage: {
      src: "/projects/nots/cover.webp",
      width: 1100,
      height: 696,
      alt: "Nots 노트 편집 화면 디자인 시안. 왼쪽 파일 트리와 Markdown 본문, 체크리스트",
    },
    labels: ["AI 에이전트와 함께 제작"],
    facts: [{ label: "Apps", value: "데스크톱 앱(Electron) · 동기화 서버(Fastify)" }],
    background: [
      "보관함 폴더의 Markdown 노트를 편집하는 데스크톱 노트 앱과 기기 간 동기화 서버입니다. 핵심 로컬 기능은 네트워크 없이 동작하도록 만들고 있습니다.",
      "최종 목표는 멀티 플랫폼 노트 앱이며, 터치 전용 조작과 펜슬, 모바일은 후속 구현 범위입니다.",
    ],
    softDarkScreens: true,
    screens: [
      {
        label: "데스크톱 앱 화면",
        body: "Figma 디자인 시안입니다. 로컬 편집, 최근 보관함, 선택 영역 AI 작성·비교·적용, 명령 검색은 저장소에서 구현을 확인했습니다. 편집 환경 설정의 글꼴 항목이 시안과 그대로 구현됐는지는 확인하지 않았습니다.",
        kind: "desktop",
        shots: [
          { src: "/projects/nots/01-note-editor.webp", width: 1600, height: 1012, alt: "노트 편집 디자인 시안. 왼쪽 파일 트리에서 연 노트의 제목, 본문, 인용, 체크리스트", caption: "파일 트리에서 연 노트의 본문과 체크리스트를 편집합니다." },
          { src: "/projects/nots/02-open-vault.webp", width: 1600, height: 1012, alt: "보관함 열기 디자인 시안. 보관함 폴더 선택 버튼과 최근 보관함 목록, 오른쪽의 노트 표지 그림", caption: "보관함 폴더를 선택하거나 최근 보관함을 다시 엽니다." },
          { src: "/projects/nots/03-ai-writing.webp", width: 1600, height: 1012, alt: "AI 작성 도우미 디자인 시안. 선택한 문단이 강조되고, 오른쪽 패널에서 연결 모델과 요약·문장 다듬기·직접 요청을 고른다", caption: "선택한 문단에 문장 다듬기 요청을 작성합니다." },
          { src: "/projects/nots/04-review-changes.webp", width: 1600, height: 1012, alt: "변경 비교 디자인 시안. 현재 노트와 변경 후 미리보기를 나란히 놓고 수정 제안 부분을 강조한다", caption: "원문과 수정 제안을 나란히 검토하고 선택 영역에 적용합니다." },
          { src: "/projects/nots/05-command-search.webp", width: 1600, height: 1012, alt: "명령 찾기 디자인 시안. 검색창 아래 새 노트, 노트 이름 검색, AI 작성 도우미 열기 등 명령과 단축키 목록", caption: "명령 이름이나 단축키로 노트와 앱 기능을 찾습니다." },
          { src: "/projects/nots/06-editor-settings.webp", width: 1600, height: 1012, alt: "편집 환경 설정 디자인 시안. 용도별 글꼴 미리보기와 선택, 본문 글자 크기 슬라이더, 코드 테마", caption: "글꼴 용도별 미리보기와 본문 크기, 코드 테마를 조정합니다." },
        ],
      },
    ],
    coverChip: { value: "Markdown", label: "Electron · CodeMirror" },
    work: [
      { body: "Electron 앱에서 보관함 폴더의 Markdown 노트와 이미지를 편집합니다. 핵심 기능은 네트워크 없이 동작합니다." },
      { body: "Gemini·GPT·Claude 등 사용자가 연결한 AI로 선택 영역이나 노트를 요약·다듬기·이어 쓰기 하고, 결과를 비교한 뒤 적용합니다." },
      { body: "Fastify 서버로 기기 간 동기화와 실시간 공동 편집을 하고, 겹친 변경은 비교해서 고릅니다." },
      { body: "노트·이미지 변경 이력과 복원, 보관함 백업·복원을 넣었습니다. 모바일과 펜슬 지원은 계획 단계입니다." },
      { body: "AI 코딩 에이전트 Claude와 Codex를 함께 써서 개발하고 있습니다." },
    ],
  },
];

const finished = (p: Project) => p.status !== "in-progress";

export const workProjects = projects.filter((p) => p.kind === "work" && finished(p));
export const sideProjects = projects.filter((p) => p.kind === "side" && finished(p));
/** 진행 중인 프로젝트. 메인의 "In Progress" 묶음에 순서대로 놓입니다. */
export const inProgressProjects = projects.filter((p) => !finished(p));

/** 상세 페이지가 있는 프로젝트. 상세 화면의 "다음 프로젝트"도 이 안에서만 돕니다. */
export const detailProjects = projects.filter((p) => p.detail);

export function getProject(slug: string) {
  return detailProjects.find((project) => project.slug === slug);
}

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug)!;
}
