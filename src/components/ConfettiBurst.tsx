"use client";

import { useEffect, useMemo, useState } from "react";

type Piece = {
  left: number;
  delay: number;
  duration: number;
  rotate: number;
  color: string;
  size: number;
  drift: number;
  kind: "confetti" | "balloon";
};

const COLORS = [
  "#22C55E", // emerald
  "#38BDF8", // sky
  "#A78BFA", // violet
  "#F472B6", // pink
  "#F59E0B", // amber
  "#60A5FA", // blue
];

export function ConfettiBurst({ active }: { active: boolean }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const pieces = useMemo(() => {
    // Stable randomness per mount to avoid hydration issues.
    if (!mounted) return [];
    const count = 68;
    const out: Piece[] = [];
    for (let i = 0; i < count; i++) {
      const kind: Piece["kind"] = i % 4 === 0 ? "balloon" : "confetti";
      out.push({
        left: Math.random() * 100,
        delay: Math.random() * 0.55,
        duration: kind === "balloon" ? 2.6 + Math.random() * 1.4 : 1.8 + Math.random() * 1.2,
        rotate: (Math.random() * 260 - 130) | 0,
        color: COLORS[(Math.random() * COLORS.length) | 0],
        size: kind === "balloon" ? 10 + ((Math.random() * 12) | 0) : 6 + ((Math.random() * 8) | 0),
        drift: (Math.random() * 220 - 110) | 0,
        kind,
      });
    }
    return out;
  }, [mounted]);

  if (!active) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {pieces.map((p, idx) => (
        <span
          key={idx}
          className={[
            "absolute bottom-[-24px]",
            p.kind === "balloon" ? "animate-balloon" : "animate-confetti",
          ].join(" ")}
          style={{
            left: `${p.left}%`,
            width: `${p.size}px`,
            height:
              p.kind === "balloon" ? `${Math.round(p.size * 1.25)}px` : `${p.size * 0.6}px`,
            background:
              p.kind === "balloon"
                ? `radial-gradient(circle at 30% 25%, rgba(255,255,255,0.45), ${p.color} 48%, rgba(0,0,0,0.12) 100%)`
                : p.color,
            borderRadius: p.kind === "balloon" ? 999 : 999,
            transform:
              p.kind === "balloon"
                ? "rotate(0deg)"
                : `rotate(${p.rotate}deg)`,
            filter: p.kind === "balloon" ? "drop-shadow(0 8px 18px rgba(0,0,0,0.35))" : undefined,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
            ["--drift" as any]: `${p.drift}px`,
          }}
        />
      ))}
    </div>
  );
}

