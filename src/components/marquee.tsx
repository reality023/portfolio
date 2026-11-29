import type { CSSProperties } from "react";

/** 끝없이 흐르는 태그 줄. 마우스를 올리면 멈춥니다. */
export function Marquee({
  items,
  reverse = false,
  duration = 32,
}: {
  items: string[];
  reverse?: boolean;
  duration?: number;
}) {
  const track = (hidden: boolean) => (
    <ul className="marquee-track" aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <li
          key={item}
          className="rounded-full border border-line bg-bg px-4 py-2 font-mono text-sm whitespace-nowrap text-fg"
        >
          {item}
        </li>
      ))}
    </ul>
  );

  return (
    <div
      className="marquee"
      data-reverse={reverse}
      style={{ "--marquee-duration": `${duration}s` } as CSSProperties}
    >
      {track(false)}
      {track(true)}
    </div>
  );
}
