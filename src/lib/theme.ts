/**
 * 테마 선택. 기본은 기기 설정을 따르고, 사용자가 고르면 localStorage에 남깁니다.
 * <html data-theme="light|dark">가 있으면 그 값이 미디어 쿼리보다 우선합니다.
 */
export const THEME_STORAGE_KEY = "theme";

/** 브라우저 주소창 색 (theme-color). globals.css의 --bg와 같은 값입니다. */
export const THEME_COLORS = { light: "#eceef2", dark: "#05060a" } as const;

export type Theme = keyof typeof THEME_COLORS;

/**
 * 고른 테마를 <html>의 인라인 color-scheme으로도 선언합니다.
 * 라이트는 "only light"라서 브라우저의 자동 다크(웨일·크롬의 웹 콘텐츠 강제 다크)가
 * 기기 다크일 때 라이트 화면을 어둡게 뒤집지 않습니다. CSS에도 같은 값이 있지만,
 * 스타일시트가 늦게 오거나 갱신되지 않아도 동작하도록 인라인으로 둡니다.
 */
export function colorSchemeFor(theme: Theme) {
  return theme === "light" ? "only light" : "dark";
}

/** 주소창 색을 담는 meta. React가 관리하지 않도록 인라인 스크립트가 직접 만듭니다. */
export const THEME_META_ID = "theme-color-meta";

/**
 * <head>에서 HTML을 읽는 도중 동기로 실행되어, 첫 페인트 전에 저장된 테마를 적용합니다.
 * 저장된 값이 없으면 기기 설정을 따르고, 저장소 접근이 막혀 있어도 조용히 넘어갑니다.
 */
export const themeInitScript = `(function(){var d=document.documentElement,t=null;try{t=localStorage.getItem(${JSON.stringify(
  THEME_STORAGE_KEY,
)})}catch(e){}if(t==="light"||t==="dark"){d.setAttribute("data-theme",t);d.style.colorScheme=t==="light"?"only light":"dark"}else{t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}var m=document.createElement("meta");m.name="theme-color";m.id=${JSON.stringify(
  THEME_META_ID,
)};m.content=${JSON.stringify(THEME_COLORS)}[t];document.head.appendChild(m)})()`;
