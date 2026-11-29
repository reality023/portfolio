"use client";

import { motion } from "motion/react";

type Props = {
  text: string;
  className?: string;
  /** 첫 글자가 나타나기까지의 지연(초) */
  delay?: number;
};

/** 글자가 한 자씩 아래에서 올라오며 나타납니다. */
export function SplitText({ text, className, delay = 0 }: Props) {
  const words = text.split(" ");
  const offsets = words.map((_, i) =>
    words.slice(0, i).reduce((sum, word) => sum + [...word].length, 0),
  );

  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {words.map((word, w) => (
          <span key={w}>
            <span className="inline-block whitespace-nowrap">
              {[...word].map((char, c) => (
                <motion.span
                  key={c}
                  className="inline-block"
                  initial={{ opacity: 0, y: "60%", filter: "blur(10px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{
                    duration: 0.7,
                    delay: delay + (offsets[w] + c) * 0.035,
                    ease: [0.2, 0.8, 0.2, 1],
                  }}
                >
                  {char}
                </motion.span>
              ))}
            </span>
            {w < words.length - 1 ? " " : null}
          </span>
        ))}
      </span>
    </span>
  );
}
