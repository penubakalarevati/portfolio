"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform, type Transition } from "framer-motion";
import { playTcsCarCollisionSound } from "@/lib/tcsCarCollisionSound";

/** Side-view sedan: wheels + cabin read as a car; warm vs cool paint. */
function SideViewCar({ tone, flip }: { tone: "warm" | "cool"; flip?: boolean }) {
  const uid = useId().replace(/:/g, "");
  const warm = tone === "warm";
  const gid = warm ? `carW-${uid}` : `carC-${uid}`;

  return (
    <svg
      width={132}
      height={52}
      viewBox="0 0 132 52"
      className={`drop-shadow-[0_10px_18px_rgba(0,0,0,0.55)] ${flip ? "scale-x-[-1]" : ""}`}
      aria-hidden
    >
      <defs>
        <linearGradient id={gid} x1="0%" y1="0%" x2="100%" y2="100%">
          {warm ? (
            <>
              <stop offset="0%" stopColor="#fde68a" />
              <stop offset="45%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#b45309" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#e0f2fe" />
              <stop offset="40%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#0369a1" />
            </>
          )}
        </linearGradient>
        <linearGradient id={`${gid}-glass`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#0f172a" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#1e293b" stopOpacity="0.75" />
        </linearGradient>
      </defs>
      {/* Rear wheel */}
      <ellipse cx="28" cy="40" rx="11" ry="9" fill="#171717" />
      <ellipse cx="28" cy="40" rx="6" ry="5" fill="#27272a" />
      {/* Front wheel */}
      <ellipse cx="102" cy="40" rx="11" ry="9" fill="#171717" />
      <ellipse cx="102" cy="40" rx="6" ry="5" fill="#27272a" />
      {/* Body */}
      <path
        d="M 6 38 L 8 30 Q 10 24 18 22 L 28 20 L 36 12 Q 40 8 52 8 L 82 8 Q 94 8 100 14 L 108 20 Q 118 22 122 28 L 126 38 L 124 42 L 8 42 Z"
        fill={`url(#${gid})`}
        stroke={warm ? "rgba(251,191,36,0.55)" : "rgba(56,189,248,0.55)"}
        strokeWidth="1.25"
      />
      {/* Cabin / glass */}
      <path
        d="M 40 20 L 46 12 L 86 12 L 92 20 L 88 20 L 44 20 Z"
        fill={`url(#${gid}-glass)`}
      />
      {/* Headlight (front is right on non-flipped) */}
      <ellipse cx="118" cy="30" rx="4" ry="3" fill="#fef9c3" opacity="0.95" />
      <ellipse cx="118" cy="30" rx="2" ry="1.5" fill="#fff" />
    </svg>
  );
}

const CAR_INTRO_DURATION = 2.15;
const IMPACT_KEYFRAME = 0.62;

const carIntroTransition: Transition = {
  duration: CAR_INTRO_DURATION,
  times: [0, IMPACT_KEYFRAME, 0.79, 1],
  ease: ["easeInOut", "easeOut", "easeInOut", "easeOut"],
};

const IMPACT_AT = CAR_INTRO_DURATION * IMPACT_KEYFRAME;

/** Short strip: asphalt + white edges + dashed yellow — reads as a real lane from the side. */
function HeroRoad() {
  return (
    <div
      className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-10 overflow-hidden rounded-sm border border-white/25 shadow-[0_-4px_24px_rgba(0,0,0,0.45)] sm:h-11"
      aria-hidden
    >
      <svg className="h-full w-full" viewBox="0 0 480 44" preserveAspectRatio="none">
        <defs>
          <linearGradient id="asphalt" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#64748b" />
            <stop offset="55%" stopColor="#475569" />
            <stop offset="100%" stopColor="#334155" />
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="480" height="44" fill="url(#asphalt)" />
        {/* White fog lines (edge of pavement) */}
        <line x1="0" y1="5" x2="480" y2="5" stroke="#f8fafc" strokeWidth="2.5" opacity="0.92" />
        <line x1="0" y1="39" x2="480" y2="39" stroke="#f8fafc" strokeWidth="2.5" opacity="0.92" />
        {/* Yellow dashed centerline */}
        <line
          x1="0"
          y1="22"
          x2="480"
          y2="22"
          stroke="#facc15"
          strokeWidth="2.25"
          strokeDasharray="14 12"
          strokeLinecap="round"
          opacity="0.98"
        />
        {/* Subtle tire wear / texture */}
        <line x1="0" y1="22" x2="480" y2="22" stroke="#ca8a04" strokeWidth="0.75" strokeDasharray="14 12" opacity="0.35" />
      </svg>
    </div>
  );
}

export function TCSScrollStoryShell({
  children,
  reduceMotion,
}: {
  children: ReactNode;
  reduceMotion: boolean;
}) {
  const scrollDriverRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: scrollDriverRef,
    offset: ["start start", "end end"],
  });

  const p = scrollYProgress;

  const rm = reduceMotion;
  const collisionSoundPlayed = useRef(false);

  useEffect(() => {
    if (rm) return;
    if (collisionSoundPlayed.current) return;
    const ms = Math.round(IMPACT_AT * 1000);
    const id = window.setTimeout(() => {
      collisionSoundPlayed.current = true;
      playTcsCarCollisionSound();
    }, ms);
    return () => window.clearTimeout(id);
  }, [rm]);

  const heroScale = useTransform(p, [0, 0.42, 0.85, 1], rm ? [1, 1, 1, 1] : [1, 0.94, 0.86, 0.82]);
  const heroY = useTransform(p, [0, 1], rm ? [0, 0] : [0, 96]);
  const heroOpacity = useTransform(p, [0, 0.5, 0.92, 1], rm ? [1, 1, 1, 1] : [1, 0.94, 0.82, 0.76]);

  const line2Opacity = useTransform(p, [0, 0.35], rm ? [1, 1] : [1, 0.92]);
  const line2Y = useTransform(p, [0, 0.25], rm ? [0, 0] : [0, -4]);

  const carLeftX = useTransform(p, [0, 0.35], rm ? [0, 0] : [0, -14]);
  const carRightX = useTransform(p, [0, 0.35], rm ? [0, 0] : [0, 14]);

  const line1Opacity = useTransform(p, [0, 0.15], rm ? [1, 1] : [1, 0.88]);

  const contentY = useTransform(p, [0, 0.35], rm ? [0, 0] : [18, 0]);

  return (
    <div className="relative bg-black">
      <div ref={scrollDriverRef} className="relative min-h-[200vh] sm:min-h-[230vh]">
        <div className="sticky top-0 z-10 flex h-svh w-full items-center justify-center overflow-hidden">
          <motion.div
            style={{
              scale: heroScale,
              y: heroY,
              opacity: heroOpacity,
            }}
            className="relative flex h-full w-full max-w-4xl flex-col items-center justify-center px-6 will-change-transform"
          >
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_50%_at_50%_38%,rgba(255,255,255,0.06),transparent_58%),radial-gradient(ellipse_50%_42%_at_50%_100%,rgba(15,23,42,0.5),transparent_55%)]" />
            <div
              className="pointer-events-none absolute inset-0 opacity-[0.35] bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:72px_72px]"
              aria-hidden
            />

            <div className="relative z-[1] flex w-full max-w-2xl flex-col items-center pt-4 sm:max-w-3xl">
              <div className="relative w-full pb-[4.25rem] sm:pb-[4.5rem]">
                <HeroRoad />

                {!rm ? (
                  <motion.div
                    className="pointer-events-none absolute left-1/2 top-10 z-[5] h-24 w-24 -translate-x-1/2 rounded-full bg-gradient-to-b from-amber-200/55 via-white/45 to-sky-300/50 blur-3xl"
                    initial={{ opacity: 0, scale: 0.4 }}
                    animate={{ opacity: [0, 0.8, 0], scale: [0.4, 1.75, 2.2] }}
                    transition={{ duration: 0.42, delay: IMPACT_AT - 0.05, ease: "easeOut" }}
                    aria-hidden
                  />
                ) : null}

                <motion.div
                  className="relative z-10 flex w-full items-end justify-center gap-8 pb-0.5 pt-1 sm:gap-14"
                  {...(!rm
                    ? {
                        animate: { x: [0, -5, 4, 0] },
                        transition: {
                          duration: 0.4,
                          delay: IMPACT_AT - 0.02,
                          ease: "easeOut" as const,
                        },
                      }
                    : {})}
                >
                  <motion.div style={{ x: carLeftX }} className="relative z-[1] will-change-transform">
                    <motion.div
                      initial={rm ? { x: 0, opacity: 1, rotate: 0 } : { x: -280, opacity: 0.5, rotate: 0 }}
                      animate={
                        rm
                          ? { x: 0, opacity: 1, rotate: 0 }
                          : {
                              x: [-280, 38, -12, 0],
                              opacity: [0.5, 1, 1, 1],
                              rotate: [0, -7, 3, 0],
                            }
                      }
                      transition={rm ? { duration: 0 } : carIntroTransition}
                    >
                      <SideViewCar tone="warm" />
                    </motion.div>
                  </motion.div>
                  <motion.div style={{ x: carRightX }} className="relative z-[1] will-change-transform">
                    <motion.div
                      initial={rm ? { x: 0, opacity: 1, rotate: 0 } : { x: 280, opacity: 0.5, rotate: 0 }}
                      animate={
                        rm
                          ? { x: 0, opacity: 1, rotate: 0 }
                          : {
                              x: [280, -38, 12, 0],
                              opacity: [0.5, 1, 1, 1],
                              rotate: [0, 7, -3, 0],
                            }
                      }
                      transition={rm ? { duration: 0 } : carIntroTransition}
                    >
                      <SideViewCar tone="cool" flip />
                    </motion.div>
                  </motion.div>
                </motion.div>
              </div>
            </div>

            <div className="relative z-[1] mt-12 max-w-xl text-center sm:mt-14">
              <motion.div style={{ opacity: line1Opacity }}>
                <motion.p
                  className="font-mono text-xl font-medium leading-snug tracking-tight text-white/92 sm:text-2xl md:text-[1.65rem]"
                  initial={rm ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
                  animate={rm ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                  transition={
                    rm
                      ? { duration: 0 }
                      : { delay: IMPACT_AT + 0.2, duration: 0.68, ease: [0.22, 1, 0.36, 1] }
                  }
                >
                  Accidents happen in seconds.
                </motion.p>
              </motion.div>
              <motion.div style={{ opacity: line2Opacity, y: line2Y }} className="mt-5 block">
                <motion.p
                  initial={rm ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
                  animate={rm ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                  transition={
                    rm
                      ? { duration: 0 }
                      : { delay: IMPACT_AT + 0.52, duration: 0.68, ease: [0.22, 1, 0.36, 1] }
                  }
                  className="bg-gradient-to-b from-white/90 to-white/55 bg-clip-text font-mono text-lg font-medium leading-snug tracking-tight text-transparent sm:text-xl"
                >
                  Getting support shouldn&apos;t take longer.
                </motion.p>
              </motion.div>
            </div>

            <motion.p
              className="pointer-events-none absolute bottom-10 left-0 right-0 text-center font-mono text-[10px] uppercase tracking-[0.22em] text-white/35"
              initial={{ opacity: rm ? 1 : 0 }}
              animate={{ opacity: 1 }}
              transition={rm ? { duration: 0 } : { delay: IMPACT_AT + 0.95, duration: 0.5 }}
            >
              Scroll
            </motion.p>
          </motion.div>
        </div>
      </div>

      <motion.div
        style={{ y: contentY }}
        className="relative z-20 -mt-[min(92vh,820px)] border-t border-white/[0.04] bg-black text-zinc-100"
      >
        {children}
      </motion.div>
    </div>
  );
}
