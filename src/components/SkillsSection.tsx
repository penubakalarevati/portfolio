"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Reveal } from "@/components/Reveal";

type SkillGroup = {
  id: string;
  bubbleLabel: string;
  title: string;
  items: string[];
  bubbleClassName: string;
  /** percent positions inside the arena */
  x: string;
  y: string;
  size: number; // px
};

const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "frontend-ui-dev",
    bubbleLabel: "FE",
    title: "Frontend & UI Development",
    items: ["ReactJS", "JavaScript (ES6+)", "TypeScript", "HTML5", "CSS3"],
    bubbleClassName:
      "bg-[radial-gradient(circle_at_30%_25%,rgba(255,255,255,0.35),rgba(56,189,248,0.55),rgba(0,0,0,0.35))]",
    x: "12%",
    y: "14%",
    size: 104,
  },
  {
    id: "uiux-interaction",
    bubbleLabel: "UX",
    title: "UI/UX & Interaction Design",
    items: [
      "Interaction Design",
      "User Flows",
      "Usability",
      "Responsive Design",
      "Accessibility (a11y)",
    ],
    bubbleClassName:
      "bg-[radial-gradient(circle_at_30%_25%,rgba(255,255,255,0.30),rgba(244,114,182,0.55),rgba(0,0,0,0.35))]",
    x: "32%",
    y: "12%",
    size: 108,
  },
  {
    id: "ai-genai",
    bubbleLabel: "AI",
    title: "AI & Generative AI",
    items: [
      "AWS Bedrock",
      "LLM Integration",
      "Retrieval-Augmented Generation (RAG)",
      "Prompt Engineering",
      "Conversational AI",
      "Chat & IVR Automation",
    ],
    bubbleClassName:
      "bg-[radial-gradient(circle_at_30%_25%,rgba(255,255,255,0.28),rgba(167,139,250,0.55),rgba(0,0,0,0.35))]",
    x: "52%",
    y: "12%",
    size: 112,
  },
  {
    id: "system-architecture",
    bubbleLabel: "Arch",
    title: "System Design & Architecture",
    items: [
      "Scalable System Design",
      "Frontend Architecture",
      "API Design",
      "Client-Server Architecture",
      "Real-time Data Flow",
      "Performance & Reliability",
    ],
    bubbleClassName:
      "bg-[radial-gradient(circle_at_30%_25%,rgba(255,255,255,0.28),rgba(129,140,248,0.55),rgba(0,0,0,0.35))]",
    x: "74%",
    y: "15%",
    size: 108,
  },
  {
    id: "performance-optimization",
    bubbleLabel: "Perf",
    title: "Performance & Optimization",
    items: [
      "Lazy Loading",
      "Caching Strategies",
      "API Optimization",
      "State Management",
      "Rendering Optimization",
      "Pagination",
      "Cursor-based pagination",
    ],
    bubbleClassName:
      "bg-[radial-gradient(circle_at_30%_25%,rgba(255,255,255,0.28),rgba(34,197,94,0.55),rgba(0,0,0,0.35))]",
    x: "16%",
    y: "44%",
    size: 106,
  },
  {
    id: "data-viz-interfaces",
    bubbleLabel: "Viz",
    title: "Data Visualization & Interfaces",
    items: ["Dashboard UI", "Data Representation", "Real-time Interfaces"],
    bubbleClassName:
      "bg-[radial-gradient(circle_at_30%_25%,rgba(255,255,255,0.28),rgba(96,165,250,0.55),rgba(0,0,0,0.35))]",
    x: "60%",
    y: "42%",
    size: 108,
  },
  {
    id: "api-integration",
    bubbleLabel: "API",
    title: "API Integration",
    items: ["REST API", "JSON", "Postman", "Backend Integration"],
    bubbleClassName:
      "bg-[radial-gradient(circle_at_30%_25%,rgba(255,255,255,0.28),rgba(248,113,113,0.45),rgba(0,0,0,0.35))]",
    x: "82%",
    y: "44%",
    size: 112,
  },
  {
    id: "backend-distributed-systems",
    bubbleLabel: "BE",
    title: "Backend & Distributed Systems",
    items: [
      "Java",
      "Python",
      "Spring",
      "Spring Boot",
      "Microservices",
      "REST APIs",
      "Kafka",
      "Event-Driven Architecture",
      "Distributed Systems",
    ],
    bubbleClassName:
      "bg-[radial-gradient(circle_at_30%_25%,rgba(255,255,255,0.28),rgba(251,146,60,0.52),rgba(0,0,0,0.35))]",
    x: "43%",
    y: "73%",
    size: 108,
  },
  {
    id: "databases",
    bubbleLabel: "DB",
    title: "Databases",
    items: ["SQL", "NoSQL", "TeraData", "DynamoDB"],
    bubbleClassName:
      "bg-[radial-gradient(circle_at_30%_25%,rgba(255,255,255,0.28),rgba(45,212,191,0.45),rgba(0,0,0,0.35))]",
    x: "26%",
    y: "74%",
    size: 108,
  },
  {
    id: "query-engines",
    bubbleLabel: "QE",
    title: "Query Engines",
    items: ["Apache Hive", "Apache Spark", "AWS Athena"],
    bubbleClassName:
      "bg-[radial-gradient(circle_at_30%_25%,rgba(255,255,255,0.28),rgba(168,85,247,0.48),rgba(0,0,0,0.35))]",
    x: "14%",
    y: "76%",
    size: 104,
  },
  {
    id: "cloud-platforms-services",
    bubbleLabel: "AWS",
    title: "Cloud Platforms & Services",
    items: [
      "Amazon Web Services",
      "EC2",
      "S3",
      "CloudWatch",
      "Lambda",
      "SQS",
      "DynamoDB",
      "Athena",
      "Bedrock",
    ],
    bubbleClassName:
      "bg-[radial-gradient(circle_at_30%_25%,rgba(255,255,255,0.28),rgba(251,191,36,0.42),rgba(56,189,248,0.38),rgba(0,0,0,0.35))]",
    x: "60%",
    y: "74%",
    size: 112,
  },
  {
    id: "devops-monitoring",
    bubbleLabel: "Ops",
    title: "DevOps & Monitoring",
    items: ["Jenkins", "Splunk", "CloudWatch", "Control-M"],
    bubbleClassName:
      "bg-[radial-gradient(circle_at_30%_25%,rgba(255,255,255,0.28),rgba(244,63,94,0.42),rgba(56,189,248,0.36),rgba(0,0,0,0.35))]",
    x: "88%",
    y: "74%",
    size: 104,
  },
];

function pseudoRandom(seed: number) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

type FloatTarget = {
  x: number; // px offset from anchor
  y: number; // px offset from anchor
  rotate: number;
  duration: number;
};

function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n));
}

export function SkillsSection() {
  const reducedMotion = useReducedMotion();
  const [activeId, setActiveId] = useState<string | null>(null);
  const arenaRef = useRef<HTMLDivElement | null>(null);
  const [arenaSize, setArenaSize] = useState({ w: 0, h: 0 });
  const [tick, setTick] = useState(0);
  const [breatheTick, setBreatheTick] = useState(0);

  const seeds = useMemo(() => {
    return SKILL_GROUPS.map((_, idx) => {
      const s = idx * 19 + 7;
      return {
        phase: pseudoRandom(s) * Math.PI * 2,
        wander: 0.55 + pseudoRandom(s + 1) * 0.55, // 0.55..1.1
        breatheAmp: 0.04 + pseudoRandom(s + 2) * 0.06, // 0.04..0.10
        rotAmp: (pseudoRandom(s + 4) * 2 - 1) * 3.2,
      };
    });
  }, []);

  useEffect(() => {
    const el = arenaRef.current;
    if (!el) return;

    const ro = new ResizeObserver((entries) => {
      const cr = entries[0]?.contentRect;
      if (!cr) return;
      setArenaSize({ w: cr.width, h: cr.height });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const id = window.setInterval(() => setTick((t) => t + 1), 2600);
    return () => window.clearInterval(id);
  }, [reducedMotion]);

  useEffect(() => {
    if (reducedMotion) return;
    const id = window.setInterval(() => setBreatheTick((t) => t + 1), 110);
    return () => window.clearInterval(id);
  }, [reducedMotion]);

  const targets = useMemo(() => {
    const w = arenaSize.w;
    const h = arenaSize.h;
    if (w < 40 || h < 40) return [];

    return SKILL_GROUPS.map((g, idx) => {
      const seed = seeds[idx] ?? {
        phase: 0,
        wander: 0.8,
        breatheAmp: 0.06,
        rotAmp: 2,
      };

      // Parse anchor percents
      const ax = (Number.parseFloat(g.x) / 100) * w;
      const ay = (Number.parseFloat(g.y) / 100) * h;

      // Keep bubbles inside the box with margin based on bubble size
      const margin = g.size * 0.55;
      const rx = Math.max(24, (Math.min(ax, w - ax) - margin) * seed.wander);
      const ry = Math.max(24, (Math.min(ay, h - ay) - margin) * seed.wander);

      const t = tick + idx * 0.7 + seed.phase;
      const nx = Math.sin(t * 0.9) * Math.cos(t * 0.35);
      const ny = Math.cos(t * 0.75) * Math.sin(t * 0.42);

      const x = clamp(nx * rx, -rx, rx);
      const y = clamp(ny * ry, -ry, ry);

      const rotate = seed.rotAmp * Math.sin(t * 0.55);

      const duration = clamp(3.2 + pseudoRandom(idx * 31 + tick) * 2.4, 2.8, 6.2);

      const out: FloatTarget = { x, y, rotate, duration };
      return out;
    });
  }, [arenaSize.h, arenaSize.w, seeds, tick]);

  const active = SKILL_GROUPS.find((g) => g.id === activeId) ?? null;

  return (
    <section id="skills" className="mt-20 scroll-mt-24 sm:mt-24 lg:mt-28">
      <Reveal>
        <div className="flex items-end justify-between gap-6">
          <div>
            <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">
              Skills
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-white/60 sm:text-base">
              Tap a bubble to reveal the skills underneath.
            </p>
          </div>
        </div>
      </Reveal>

      <div className="mt-10 sm:mt-12">
        <div className="relative overflow-hidden rounded-[2.25rem] border border-white/10 bg-white/[0.04] p-4 sm:p-6">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(56,189,248,0.12),transparent_55%),radial-gradient(circle_at_80%_40%,rgba(244,114,182,0.10),transparent_55%)]" />

          <div ref={arenaRef} className="relative mx-auto aspect-[16/10] w-full max-w-5xl">
            {SKILL_GROUPS.map((g, idx) => {
              const tgt = targets[idx];
              const seed = seeds[idx] ?? {
                phase: 0,
                wander: 0.8,
                breatheAmp: 0.06,
                rotAmp: 2,
              };

              const globalPhase = breatheTick * 0.07;
              // Neighbors tend to oppose (small/big), while still feeling organic.
              const pairWave = Math.sin(globalPhase + idx * Math.PI);
              const microWave = Math.sin(globalPhase * 1.7 + seed.phase);
              const breatheScale = clamp(
                1 + pairWave * 0.22 + microWave * seed.breatheAmp * 0.75,
                0.68,
                1.3,
              );

              return (
                <motion.button
                  key={g.id}
                  type="button"
                  onClick={() => setActiveId(g.id)}
                  className={[
                    "absolute -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/15 shadow-[0_18px_60px_rgba(0,0,0,0.45)] outline-none ring-white/20 focus-visible:ring-4",
                    g.bubbleClassName,
                    activeId === g.id ? "ring-2 ring-white/40" : "ring-0",
                  ].join(" ")}
                  style={{ left: g.x, top: g.y, width: g.size, height: g.size }}
                  animate={
                    reducedMotion || !tgt
                      ? undefined
                      : {
                          x: tgt.x,
                          y: tgt.y,
                          rotate: tgt.rotate,
                          scale: breatheScale,
                        }
                  }
                  transition={
                    reducedMotion || !tgt
                      ? undefined
                      : {
                          x: {
                            duration: tgt.duration,
                            ease: [0.2, 0.85, 0.2, 1],
                          },
                          y: {
                            duration: tgt.duration,
                            ease: [0.2, 0.85, 0.2, 1],
                          },
                          rotate: {
                            duration: tgt.duration,
                            ease: [0.2, 0.85, 0.2, 1],
                          },
                          scale: { type: "spring", stiffness: 260, damping: 18, mass: 0.28 },
                        }
                  }
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  aria-pressed={activeId === g.id}
                >
                  <span className="flex h-full w-full flex-col items-center justify-center px-3 text-center">
                    <span className="text-[11px] font-semibold tracking-wide text-white/80">
                      {g.bubbleLabel}
                    </span>
                    <span className="mt-1 line-clamp-3 text-[9px] font-semibold leading-[1.05] text-white sm:text-[10px]">
                      {g.title}
                    </span>
                  </span>
                </motion.button>
              );
            })}
          </div>
        </div>

        <div className="mt-10">
          <AnimatePresence mode="wait">
            {active ? (
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="rounded-3xl border border-white/10 bg-white/[0.06] p-6 sm:p-8"
              >
                <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="font-mono text-xs text-white/50">selected</p>
                    <h3 className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">
                      {active.title}
                    </h3>
                  </div>
                  <p className="text-sm text-white/60">{active.items.length} skills</p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2.5">
                  {active.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/10 bg-black/25 px-3.5 py-1.5 text-sm text-white/85"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="rounded-3xl border border-white/10 bg-black/20 p-6 text-sm text-white/60 sm:p-8"
              >
                Pick a bubble above to see the full skill list here.
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
