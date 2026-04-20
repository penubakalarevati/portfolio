"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

/** Soft, readable accents on black — cycles every ~1.8s */
const ACCENTS = [
  { color: "#7dd3fc", glow: "rgba(125, 211, 252, 0.45)" }, // sky
  { color: "#c4b5fd", glow: "rgba(196, 181, 253, 0.45)" }, // violet
  { color: "#e4e4e7", glow: "rgba(228, 228, 231, 0.35)" }, // zinc-100
  { color: "#f9a8d4", glow: "rgba(249, 168, 212, 0.45)" }, // pink
  { color: "#fca5a5", glow: "rgba(252, 165, 165, 0.45)" }, // rose
  { color: "#fde047", glow: "rgba(253, 224, 71, 0.4)" }, // yellow
] as const;

const INTERVAL_MS = 1800;

export function ExploreProjectsLink() {
  const reduceMotion = useReducedMotion() ?? false;
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduceMotion) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % ACCENTS.length);
    }, INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [reduceMotion]);

  const { color, glow } = ACCENTS[reduceMotion ? 0 : index];

  return (
    <Link
      href="/projects"
      prefetch
      className="relative z-10 inline-block cursor-pointer font-mono text-3xl font-medium tracking-tight underline-offset-[10px] transition-[opacity,text-shadow,color] duration-700 ease-out hover:opacity-90 hover:underline focus-visible:rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white/40 sm:text-4xl lg:text-5xl"
      style={{
        color,
        textShadow: `0 0 28px ${glow}, 0 0 48px ${glow}`,
      }}
    >
      → explore
    </Link>
  );
}
