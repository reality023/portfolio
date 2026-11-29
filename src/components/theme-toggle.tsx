"use client";

import { useLayoutEffect, useSyncExternalStore } from "react";
import type { MouseEvent } from "react";
import {
  colorSchemeFor,
  THEME_COLORS,
  THEME_META_ID,
  THEME_STORAGE_KEY,
  type Theme,
} from "@/lib/theme";

const darkQuery = "(prefers-color-scheme: dark)";

function readStored(): Theme | null {
  try {
    const value = localStorage.getItem(THEME_STORAGE_KEY);
    return value === "light" || value === "dark" ? value : null;
  } catch {
    return null;
  }
}

/** 지금 화면에 적용된 테마. 사용자의 선택이 있으면 그것, 없으면 기기 설정 */
function currentTheme(): Theme {
  const chosen = document.documentElement.getAttribute("data-theme");
  if (chosen === "light" || chosen === "dark") return chosen;
  return matchMedia(darkQuery).matches ? "dark" : "light";
}

function subscribe(onChange: () => void) {
  const media = matchMedia(darkQuery);
  media.addEventListener("change", onChange);
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  return () => {
    media.removeEventListener("change", onChange);
    observer.disconnect();
  };
}

/** 주소창 색. 인라인 스크립트가 만든 meta를 고칩니다. */
function syncThemeColor(theme: Theme) {
  document
    .getElementById(THEME_META_ID)
    ?.setAttribute("content", THEME_COLORS[theme]);
}

function applyTheme(theme: Theme) {
  document.documentElement.setAttribute("data-theme", theme);
  document.documentElement.style.colorScheme = colorSchemeFor(theme);
  syncThemeColor(theme);
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // 저장소가 막힌 환경에서는 이번 방문에만 적용됩니다.
  }
}

/**
 * 다크/라이트 전환 스위치.
 * 서버에서는 테마를 알 수 없으므로 아이콘은 CSS로 고르고,
 * 접근성 상태(aria-checked)는 하이드레이션이 끝난 뒤 실제 값으로 채웁니다.
 */
export function ThemeToggle({ className = "" }: { className?: string }) {
  const theme = useSyncExternalStore(subscribe, currentTheme, () => null);

  // 개발 모드의 Strict Mode 재마운트가 <html> 속성을 지우면 다시 적용합니다.
  // 프로덕션에서는 아무 일도 하지 않습니다.
  useLayoutEffect(() => {
    const stored = readStored();
    if (stored && document.documentElement.getAttribute("data-theme") !== stored) {
      document.documentElement.setAttribute("data-theme", stored);
      document.documentElement.style.colorScheme = colorSchemeFor(stored);
    }
  }, []);

  // 고른 테마가 없을 때 기기 설정이 바뀌면 주소창 색도 따라갑니다.
  useLayoutEffect(() => {
    if (theme) syncThemeColor(theme);
  }, [theme]);

  function toggle(event: MouseEvent<HTMLButtonElement>) {
    const next: Theme = currentTheme() === "dark" ? "light" : "dark";
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduce || typeof document.startViewTransition !== "function") {
      applyTheme(next);
      return;
    }

    // 버튼 위치에서 새 테마가 원형으로 퍼져 나갑니다.
    const rect = event.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const radius = Math.hypot(
      Math.max(x, innerWidth - x),
      Math.max(y, innerHeight - y),
    );
    const root = document.documentElement;
    root.style.setProperty("--vt-x", `${x}px`);
    root.style.setProperty("--vt-y", `${y}px`);
    root.style.setProperty("--vt-r", `${radius}px`);
    root.setAttribute("data-theme-switching", "");

    const transition = document.startViewTransition(() => applyTheme(next));
    transition.finished.finally(() => {
      root.removeAttribute("data-theme-switching");
    });
  }

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      role="switch"
      aria-checked={theme === null ? undefined : isDark}
      aria-label="다크 모드"
      title={
        theme === null
          ? "테마 전환"
          : isDark
            ? "라이트 모드로 전환"
            : "다크 모드로 전환"
      }
      onClick={toggle}
      className={`theme-toggle ${className}`}
    >
      {/* 지금 테마의 반대를 가리키는 아이콘을 CSS로 고릅니다. */}
      <svg
        aria-hidden
        className="theme-icon theme-icon-sun"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      >
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4" />
      </svg>
      <svg
        aria-hidden
        className="theme-icon theme-icon-moon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z" />
      </svg>
    </button>
  );
}
