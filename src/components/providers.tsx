"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";

/** 기기의 "동작 줄이기" 설정을 모든 Motion 애니메이션에 반영합니다. */
export function Providers({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
