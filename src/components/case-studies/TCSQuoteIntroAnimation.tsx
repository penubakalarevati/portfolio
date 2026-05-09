"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { playTcsCarCollisionSound } from "@/lib/tcsCarCollisionSound";

export type IntroScene = "drive" | "impact" | "line1" | "line2" | "exit";

/** ~6.8s total — drive → impact → copy → handoff to case study */
const SCHEDULE_MS = {
  impact: 1_200,
  line1: 1_750,
  line2: 3_200,
  exit: 4_850,
  complete: 6_200,
} as const;

/** Minimal side-view car — geometric, no raster art. */
function MinimalCar({ facing }: { facing: "right" | "left" }) {
  const flip = facing === "left" ? "scale-x-[-1]" : "";
  return (
    <div className={`relative h-16 w-28 sm:h-[4.25rem] sm:w-32 ${flip}`}>
      <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-sky-500/18 to-transparent opacity-90 blur-md" />
      <div className="absolute bottom-2 left-1 right-1 h-5 rounded-md bg-gradient-to-b from-slate-500 to-slate-800 ring-1 ring-white/12" />
      <div className="absolute bottom-[1.2rem] left-3.5 h-[1.15rem] w-[2.85rem] rounded-t-md bg-gradient-to-b from-slate-400 to-slate-600 ring-1 ring-white/10" />
      <div className="absolute bottom-1 left-2.5 h-1.5 w-1.5 rounded-full bg-zinc-950 ring-1 ring-white/15" />
      <div className="absolute bottom-1 right-3.5 h-1.5 w-1.5 rounded-full bg-zinc-950 ring-1 ring-white/15" />
      <div className="absolute bottom-2.5 left-5 h-0.5 w-7 rounded-full bg-sky-400/20" />
    </div>
  );
}

export function TCSQuoteIntroAnimation({
  onComplete,
  reduceMotion,
}: {
  onComplete: () => void;
  reduceMotion: boolean;
}) {
  const [scene, setScene] = useState<IntroScene>("drive");
  const collisionSoundPlayed = useRef(false);

  useEffect(() => {
    if (reduceMotion) return;
    if (scene !== "impact" || collisionSoundPlayed.current) return;
    collisionSoundPlayed.current = true;
    playTcsCarCollisionSound();
  }, [scene, reduceMotion]);

  useEffect(() => {
    if (reduceMotion) {
      onComplete();
      return;
    }

    const t1 = window.setTimeout(() => setScene("impact"), SCHEDULE_MS.impact);
    const t2 = window.setTimeout(() => setScene("line1"), SCHEDULE_MS.line1);
    const t3 = window.setTimeout(() => setScene("line2"), SCHEDULE_MS.line2);
    const t4 = window.setTimeout(() => setScene("exit"), SCHEDULE_MS.exit);
    const t5 = window.setTimeout(() => onComplete(), SCHEDULE_MS.complete);

    return () => {
      [t1, t2, t3, t4, t5].forEach(clearTimeout);
    };
  }, [onComplete, reduceMotion]);

  const impactOrAfter = scene !== "drive";
  const showText = scene === "line1" || scene === "line2";
  const exiting = scene === "exit";

  const leftTarget =
    scene === "drive" ? "-18vw" : impactOrAfter ? "-5vw" : "-18vw";
  const rightTarget = scene === "drive" ? "18vw" : impactOrAfter ? "5vw" : "18vw";

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#030508] px-5"
      initial={{ opacity: 1 }}
      animate={{ opacity: exiting ? 0 : 1 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      aria-hidden={exiting}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_72%_48%_at_50%_42%,rgba(56,189,248,0.07),transparent_58%),radial-gradient(ellipse_55%_38%_at_50%_88%,rgba(251,191,36,0.06),transparent_52%)]" />
      <div className="pointer-events-none absolute inset-x-8 top-[58%] h-px bg-gradient-to-r from-transparent via-white/[0.14] to-transparent sm:inset-x-16" />

      <div className="relative mx-auto flex h-28 w-full max-w-lg items-end justify-center sm:h-32">
        <motion.div
          className="relative z-10"
          initial={{ x: "-42vw" }}
          animate={{
            x: leftTarget,
            scale: scene === "impact" ? 1.04 : 1,
            rotate: scene === "impact" ? 0.8 : 0,
          }}
          transition={{
            x:
              scene === "drive"
                ? { duration: 1.05, ease: [0.22, 1, 0.36, 1] }
                : { duration: 0.32, ease: [0.22, 1, 0.36, 1] },
            scale: { type: "spring", stiffness: 380, damping: 20 },
            rotate: { type: "spring", stiffness: 360, damping: 22 },
          }}
        >
          <MinimalCar facing="right" />
        </motion.div>

        <motion.div
          className="relative z-10"
          initial={{ x: "42vw" }}
          animate={{
            x: rightTarget,
            scale: scene === "impact" ? 1.04 : 1,
            rotate: scene === "impact" ? -0.8 : 0,
          }}
          transition={{
            x:
              scene === "drive"
                ? { duration: 1.05, ease: [0.22, 1, 0.36, 1] }
                : { duration: 0.32, ease: [0.22, 1, 0.36, 1] },
            scale: { type: "spring", stiffness: 380, damping: 20 },
            rotate: { type: "spring", stiffness: 360, damping: 22 },
          }}
        >
          <MinimalCar facing="left" />
        </motion.div>
      </div>

      <div className="relative z-20 mx-auto mt-4 flex min-h-[5.75rem] max-w-md flex-col items-center justify-center px-4 text-center sm:mt-6 sm:min-h-[6.25rem]">
        <AnimatePresence mode="wait">
          {scene === "line1" ? (
            <motion.p
              key="l1"
              initial={{ opacity: 0, y: 12, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -10, filter: "blur(6px)" }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="font-mono text-base font-medium leading-snug tracking-tight text-white/90 sm:text-lg"
            >
              Accidents happen in seconds.
            </motion.p>
          ) : null}
          {scene === "line2" || scene === "exit" ? (
            <motion.p
              key="l2"
              initial={{ opacity: 0, y: 14, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -8, filter: "blur(6px)" }}
              transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
              className="bg-gradient-to-r from-sky-100/95 via-white/88 to-amber-100/88 bg-clip-text font-mono text-base font-medium leading-snug tracking-tight text-transparent sm:text-lg"
            >
              Getting support shouldn&apos;t take longer.
            </motion.p>
          ) : null}
        </AnimatePresence>
      </div>

      <motion.p
        className="pointer-events-none absolute bottom-8 left-0 right-0 text-center font-mono text-[10px] uppercase tracking-[0.2em] text-white/35"
        animate={{ opacity: showText || exiting ? 0.2 : 0.4 }}
        transition={{ duration: 0.4 }}
      >
        Context · quote workflow
      </motion.p>
    </motion.div>
  );
}
