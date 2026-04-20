"use client";

import { Sacramento } from "next/font/google";
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";

const sacramento = Sacramento({
  subsets: ["latin"],
  weight: ["400"],
});

const PHRASE = "let’s build together";

export function HandwrittenCallout() {
  const reducedMotion = useReducedMotion();
  const [cycle, setCycle] = useState(0);

  const chars = useMemo(() => {
    return PHRASE.split("").map((ch, i) => ({
      ch: ch === " " ? "\u00a0" : ch,
      key: `${i}-${ch}`,
      wobble: ((i * 7) % 13) - 6,
    }));
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const id = window.setInterval(() => setCycle((c) => c + 1), 7200);
    return () => window.clearInterval(id);
  }, [reducedMotion]);

  return (
    <div className={`${sacramento.className} select-none`}>
      <motion.p
        className="text-5xl leading-[1.05] tracking-wide text-white sm:text-6xl"
        initial={false}
      >
        {chars.map(({ ch, key, wobble }, idx) => (
          <motion.span
            key={`${key}-${cycle}`}
            className="relative inline-block"
            initial={
              reducedMotion
                ? { opacity: 1, y: 0, rotate: 0, filter: "blur(0px)" }
                : { opacity: 0, y: 10, rotate: wobble * 0.35, filter: "blur(0.6px)" }
            }
            animate={
              reducedMotion
                ? { opacity: 1, y: 0, rotate: 0, filter: "blur(0px)" }
                : { opacity: 1, y: 0, rotate: wobble * 0.18, filter: "blur(0px)" }
            }
            transition={
              reducedMotion
                ? { duration: 0 }
                : {
                    delay: idx * 0.055,
                    duration: 0.55,
                    ease: [0.2, 0.85, 0.2, 1],
                  }
            }
          >
            <span className="drop-shadow-[0_10px_26px_rgba(0,0,0,0.55)]">{ch}</span>
          </motion.span>
        ))}
      </motion.p>
    </div>
  );
}
