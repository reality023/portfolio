/**
 * 테마 선택. 기본은 기기 설정을 따르고, 사용자가 고르면 localStorage에 남깁니다.
 * <html data-theme="light|dark">가 있으면 그 값이 미디어 쿼리보다 우선합니다.
 */
export const THEME_STORAGE_KEY = "theme";

/** 브라우저 주소창 색 (theme-color). globals.css의 --bg와 같은 값입니다. */
export const THEME_COLORS = { light: "#eceef2", dark: "#05060a" } as const;

export type Theme = keyof typeof THEME_COLORS;

/** 주소창 색을 담는 meta. React가 관리하지 않도록 인라인 스크립트가 직접 만듭니다. */
export const THEME_META_ID = "theme-color-meta";

/**
 * <head>에서 HTML을 읽는 도중 동기로 실행되어, 첫 페인트 전에 저장된 테마를 적용합니다.
 * 저장된 값이 없으면 기기 설정을 따르고, 저장소 접근이 막혀 있어도 조용히 넘어갑니다.
 */
export const themeInitScript = `(function(){var d=document.documentElement,t=null;try{t=localStorage.getItem(${JSON.stringify(
  THEME_STORAGE_KEY,
)})}catch(e){}if(t==="light"||t==="dark"){d.setAttribute("data-theme",t)}else{t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}var m=document.createElement("meta");m.name="theme-color";m.id=${JSON.stringify(
  THEME_META_ID,
)};m.content=${JSON.stringify(THEME_COLORS)}[t];document.head.appendChild(m)})()`;
