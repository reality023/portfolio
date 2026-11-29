import type { CSSProperties } from "react";

/** 끝없이 흐르는 태그 줄. 마우스를 올리면 멈춥니다. */
export function Marquee({
  items,
  reverse = false,
  duration = 32,
  dotColor = "var(--accent)",
}: {
  items: string[];
  reverse?: boolean;
  duration?: number;
  dotColor?: string;
}) {
  const track = (hidden: boolean) => (
    <ul className="marquee-track" aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <li
          key={item}
          className="flex items-center gap-2 rounded-full border border-line-strong bg-card-2 px-4 py-2 font-mono text-sm whitespace-nowrap text-fg"
        >
          <span className="size-1.5 rounded-full bg-(--dot-color)" />
          {item}
        </li>
      ))}
    </ul>
  );

  return (
    <div
      className="marquee"
      data-reverse={reverse}
      style={
        {
          "--marquee-duration": `${duration}s`,
          "--dot-color": dotColor,
        } as CSSProperties
      }
    >
      {track(false)}
      {track(true)}
    </div>
  );
}
