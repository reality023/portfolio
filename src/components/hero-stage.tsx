"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import type { StackLayer } from "./stack-scene";

/** 위에서부터 읽히도록 아래(데이터) → 위(화면) 순서로 둡니다. */
const layers: StackLayer[] = [
  { name: "DATA", caption: "PostgreSQL · Redis", pattern: "data" },
  { name: "API", caption: "Node.js · NestJS · WebSocket", pattern: "api" },
  { name: "STATE", caption: "TanStack Query · Zustand", pattern: "state" },
  { name: "UI", caption: "React · Next.js · TypeScript", pattern: "ui" },
];

type Nav = Navigator & {
  deviceMemory?: number;
  connection?: { saveData?: boolean };
};

/**
 * 3D를 켜도 되는 환경인지 판단합니다. 하나라도 걸리면 정적 화면을 씁니다.
 * - "동작 줄이기" 설정
 * - 너비 768px 미만(모바일) 또는 정밀 포인터가 없는 터치 기기
 * - 데이터 절약 모드, CPU 4코어 미만, 메모리 4GB 미만
 * - WebGL2가 없거나 소프트웨어 렌더링만 가능한 경우
 * `?3d=force`를 붙이면 기기 조건만 건너뜁니다(확인용).
 */
function canRender3D() {
  const force = new URLSearchParams(location.search).get("3d");
  if (force === "off") return false;
  if (force !== "force") {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
    if (!matchMedia("(min-width: 768px)").matches) return false;
    if (!matchMedia("(any-pointer: fine)").matches) return false;
    const nav = navigator as Nav;
    if (nav.connection?.saveData) return false;
    if ((nav.hardwareConcurrency ?? 8) < 4) return false;
    if (nav.deviceMemory !== undefined && nav.deviceMemory < 4) return false;
  }
  try {
    const probe = document.createElement("canvas");
    const gl = probe.getContext("webgl2", {
      failIfMajorPerformanceCaveat: force !== "force",
    });
    if (!gl) return false;
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return true;
  } catch {
    return false;
  }
}

/**
 * 소개 카드의 3D 무대. 처음에는 CSS로 그린 정적 단면도를 보여주고,
 * 조건이 맞으면 three.js 장면을 지연 로드해 그 위로 교체합니다.
 */
export function HeroStage({ className = "" }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas || !canRender3D()) return;

    let cancelled = false;
    let handle: { dispose(): void } | undefined;

    Promise.all([import("./stack-scene"), document.fonts.ready])
      .then(([{ createStackScene }]) => {
        if (cancelled) return;
        handle = createStackScene({
          canvas,
          container,
          scrollTarget: container.closest<HTMLElement>(".bento"),
          layers,
          onReady: () => {
            if (!cancelled) setLive(true);
          },
          onSlow: () => {
            handle?.dispose();
            handle = undefined;
            setLive(false);
          },
        });
      })
      .catch(() => setLive(false));

    return () => {
      cancelled = true;
      handle?.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden
      data-3d={live ? "live" : "static"}
      className={`hero-stage ${className}`}
    >
      <div className="stack-fallback">
        {layers.map((layer, i) => (
          <div
            key={layer.name}
            className="stack-plate"
            data-pattern={layer.pattern}
            style={{ "--i": i } as CSSProperties}
          >
            <span className="font-mono">
              0{layers.length - i} <b>{layer.name}</b>
            </span>
            <small className="font-mono">{layer.caption}</small>
          </div>
        ))}
      </div>
      <canvas ref={canvasRef} className="hero-canvas" />
    </div>
  );
}
