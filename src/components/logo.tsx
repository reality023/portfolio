import { useId } from "react";

const S_PATH =
  "M12 18.2C11.2 17.1 10 16.5 8.3 16.5C6.2 16.5 4.8 17.6 4.8 19.1C4.8 22.4 12.2 20.7 12.2 24C12.2 25.6 10.7 26.5 8.4 26.5C6.6 26.5 5.2 25.8 4.3 24.6";

/**
 * sb 모노그램 로고 (design/logo/d-sb-monogram*.svg를 그대로 옮긴 것).
 * - "color": 어두운 타일 위의 그라디언트 sb. 상단 메뉴와 탭 아이콘에 씁니다.
 * - "mono": currentColor 단색 선. 감싼 요소의 글자색을 따릅니다.
 */
export function Logo({
  variant = "color",
  size = 32,
  title = "박수봉 로고",
  className,
}: {
  variant?: "color" | "mono";
  size?: number;
  /** 대체 텍스트. 빈 문자열이면 장식으로 숨깁니다. */
  title?: string;
  className?: string;
}) {
  const gradientId = `logo-grad-${useId().replace(/:/g, "")}`;
  const a11y = title
    ? { role: "img" as const, "aria-label": title }
    : { "aria-hidden": true as const };

  if (variant === "mono") {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 32 32"
        width={size}
        height={size}
        className={className}
        {...a11y}
      >
        <g
          fill="none"
          stroke="currentColor"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d={S_PATH} />
          <path d="M17 6V26.5" />
          <circle cx="22" cy="21.5" r="5" />
        </g>
      </svg>
    );
  }

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 32 32"
      width={size}
      height={size}
      className={className}
      {...a11y}
    >
      <defs>
        <linearGradient
          id={gradientId}
          x1="4"
          y1="6"
          x2="28"
          y2="27"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#45e0cc" />
          <stop offset="1" stopColor="#958dff" />
        </linearGradient>
      </defs>
      <rect
        x="0.5"
        y="0.5"
        width="31"
        height="31"
        rx="8"
        fill="#10131b"
        stroke="#ffffff"
        strokeOpacity="0.14"
      />
      <g
        fill="none"
        stroke={`url(#${gradientId})`}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d={S_PATH} />
        <path d="M17 6V26.5" />
        <circle cx="22" cy="21.5" r="5" />
      </g>
    </svg>
  );
}
