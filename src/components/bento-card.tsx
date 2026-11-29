"use client";

import Link from "next/link";
import { motion, useReducedMotion, useSpring } from "motion/react";
import type { PointerEvent, ReactNode } from "react";

const spring = { stiffness: 220, damping: 22, mass: 0.6 };

type Props = {
  children: ReactNode;
  className?: string;
  /** 지정하면 카드 전체가 링크가 됩니다. */
  href?: string;
  /** 등장 순서. 클수록 늦게 나타납니다. */
  index?: number;
  /** 마우스에 반응해 기울어지는 최대 각도. 0이면 기울지 않습니다. */
  tilt?: number;
  id?: string;
};

export function BentoCard({
  children,
  className = "",
  href,
  index = 0,
  tilt = 4,
  id,
}: Props) {
  const reduceMotion = useReducedMotion();
  const rotateX = useSpring(0, spring);
  const rotateY = useSpring(0, spring);

  function handleMove(event: PointerEvent<HTMLDivElement>) {
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;

    el.style.setProperty("--mx", `${px * 100}%`);
    el.style.setProperty("--my", `${py * 100}%`);
    el.style.setProperty("--gx", `${100 - px * 100}%`);
    el.style.setProperty("--gy", `${100 - py * 100}%`);

    if (reduceMotion || event.pointerType !== "mouse" || tilt === 0) return;
    rotateY.set((px - 0.5) * 2 * tilt);
    rotateX.set(-(py - 0.5) * 2 * tilt);
  }

  function handleLeave() {
    rotateX.set(0);
    rotateY.set(0);
  }

  const inner = href ? (
    <Link href={href} className="group relative z-1 block h-full">
      {children}
    </Link>
  ) : (
    <div className="relative z-1 h-full">{children}</div>
  );

  return (
    <motion.div
      id={id}
      className={`bento scroll-mt-24 ${className}`}
      style={{ rotateX, rotateY, transformPerspective: 1100 }}
      initial={{ opacity: 0, y: 28, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        duration: 0.7,
        delay: Math.min(index, 6) * 0.07,
        ease: [0.2, 0.8, 0.2, 1],
      }}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      <span aria-hidden className="bento-grain" />
      <span aria-hidden className="bento-glare" />
      {inner}
    </motion.div>
  );
}
