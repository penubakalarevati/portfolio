"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";

const glass =
  "rounded-[2rem] border border-white/15 bg-white/[0.09] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08),0_24px_80px_-32px_rgba(0,0,0,0.75)] backdrop-blur-xl";
function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={`font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-white/55 ${className}`}
    >
      {children}
    </p>
  );
}

function SectionIntro({
  kicker,
  title,
  className = "",
}: {
  kicker: string;
  title: string;
  className?: string;
}): ReactNode {
  return (
    <div className={`mx-auto max-w-2xl text-center ${className}`}>
      <Eyebrow>{kicker}</Eyebrow>
      <h2 className="mt-5 bg-gradient-to-b from-white to-white/80 bg-clip-text font-mono text-2xl font-semibold tracking-tight text-transparent sm:text-3xl">
        {title}
      </h2>
    </div>
  );
}

const flowToneStyles = {
  problem: {
    shell: "border-rose-400/30 bg-gradient-to-b from-rose-500/[0.12] via-white/[0.07] to-zinc-950/40 shadow-[0_0_72px_-24px_rgba(251,113,133,0.22),inset_0_1px_0_0_rgba(255,255,255,0.06)]",
    wash: "bg-[radial-gradient(ellipse_at_50%_0%,rgba(251,113,133,0.2),rgba(251,146,60,0.08)_45%,transparent_65%)]",
  },
  solution: {
    shell: "border-cyan-400/35 bg-gradient-to-b from-cyan-500/[0.14] via-sky-500/[0.06] to-zinc-950/40 shadow-[0_0_72px_-24px_rgba(34,211,238,0.2),inset_0_1px_0_0_rgba(255,255,255,0.07)]",
    wash: "bg-[radial-gradient(ellipse_at_50%_0%,rgba(56,189,248,0.22),rgba(34,211,238,0.1)_50%,transparent_68%)]",
  },
  impact: {
    shell: "border-emerald-400/30 bg-gradient-to-b from-emerald-500/[0.12] via-violet-500/[0.05] to-zinc-950/40 shadow-[0_0_72px_-24px_rgba(52,211,153,0.2),inset_0_1px_0_0_rgba(255,255,255,0.06)]",
    wash: "bg-[radial-gradient(ellipse_at_50%_0%,rgba(167,139,250,0.18),rgba(52,211,153,0.12)_48%,transparent_68%)]",
  },
} as const;

function FlowStage({
  label,
  title,
  children,
  delay,
  reduceMotion,
  tone,
}: {
  label: string;
  title: string;
  children: ReactNode;
  delay: number;
  reduceMotion: boolean;
  tone: keyof typeof flowToneStyles;
}) {
  const { shell, wash } = flowToneStyles[tone];
  return (
    <motion.div
      initial={reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-12%" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay }}
      className={`relative flex flex-col rounded-[2rem] border p-7 backdrop-blur-xl sm:p-8 lg:min-h-[22rem] lg:p-10 ${shell}`}
    >
      <div
        className={`pointer-events-none absolute -inset-px rounded-[2rem] opacity-95 ${wash}`}
      />
      <div className="relative flex flex-1 flex-col">
        <Eyebrow className="text-white/65">{label}</Eyebrow>
        <h3 className="mt-4 font-mono text-lg font-medium tracking-tight text-white sm:text-xl">
          {title}
        </h3>
        <div className="mt-8 flex flex-1 flex-col justify-end">{children}</div>
      </div>
    </motion.div>
  );
}

function ProblemVisual() {
  return (
    <div className="relative mt-2 h-40 sm:h-44">
      <div className="absolute left-0 top-2 h-24 w-[42%] rotate-[-6deg] rounded-xl border border-rose-400/25 bg-rose-950/50 p-2 shadow-[0_12px_40px_-12px_rgba(251,113,133,0.35)] sm:h-28">
        <div className="h-1.5 w-1/3 rounded bg-rose-300/40" />
        <div className="mt-2 space-y-1.5">
          <div className="h-1 rounded bg-rose-200/15" />
          <div className="h-1 w-4/5 rounded bg-rose-200/12" />
        </div>
      </div>
      <div className="absolute left-[22%] top-10 h-24 w-[48%] rotate-[4deg] rounded-xl border border-orange-400/20 bg-orange-950/40 p-2 shadow-[0_12px_40px_-12px_rgba(251,146,60,0.25)] sm:h-28">
        <div className="flex gap-1">
          <div className="h-8 flex-1 rounded-md bg-orange-400/15" />
          <div className="h-8 flex-1 rounded-md bg-orange-300/10" />
        </div>
        <div className="mt-2 h-1 w-full rounded bg-orange-200/20" />
      </div>
      <div className="absolute right-0 top-0 h-[5.5rem] w-[38%] rotate-[7deg] rounded-xl border border-amber-400/25 bg-amber-950/45 p-2 shadow-[0_12px_40px_-12px_rgba(251,191,36,0.3)] sm:h-24">
        <div className="h-1.5 w-2/3 rounded bg-amber-200/35" />
        <div className="mt-2 space-y-1">
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-0.5 rounded bg-amber-200/18"
              style={{ width: `${70 - i * 12}%` }}
            />
          ))}
        </div>
      </div>
      <div className="absolute bottom-2 left-1/4 right-1/4 rounded-lg border border-rose-400/25 bg-rose-950/60 px-2 py-1.5 text-[10px] leading-snug text-rose-100/80 sm:text-[11px]">
        Raw model output — unstructured, hard to scan in context of live systems.
      </div>
    </div>
  );
}

function SolutionVisual({ reduceMotion }: { reduceMotion: boolean }) {
  return (
    <div className="relative mt-2 h-40 sm:h-44">
      <div className="absolute inset-x-0 top-1 mx-auto max-w-[14rem] rounded-2xl border border-cyan-400/35 bg-gradient-to-b from-cyan-950/70 to-sky-950/50 p-3 shadow-[0_16px_48px_-16px_rgba(34,211,238,0.35)] backdrop-blur-sm sm:max-w-[16rem]">
        <div className="flex items-center gap-2 border-b border-cyan-400/20 pb-2">
          <div className="h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_10px_rgba(103,232,249,0.8)]" />
          <span className="font-mono text-[10px] uppercase tracking-widest text-cyan-100/70">
            Security insights
          </span>
        </div>
        <div className="mt-3 space-y-2">
          <motion.div
            className="h-2 w-3/4 rounded bg-cyan-200/25"
            initial={{ scaleX: reduceMotion ? 1 : 0.2 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            style={{ originX: 0 }}
          />
          <div className="h-2 w-1/2 rounded bg-sky-300/20" />
          <motion.div
            className="h-6 rounded-md bg-gradient-to-r from-cyan-400/35 via-sky-400/25 to-transparent"
            animate={reduceMotion ? {} : { opacity: [0.55, 1, 0.55] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </div>
      <p className="absolute bottom-0 left-0 right-0 text-center font-mono text-[10px] uppercase tracking-[0.18em] text-cyan-200/55 sm:text-[11px]">
        Streaming · structured blocks · Lambda-orchestrated path
      </p>
    </div>
  );
}

function ImpactVisual() {
  return (
    <div className="mt-2 flex h-40 flex-col justify-end gap-3 sm:h-44">
      <div className="flex flex-wrap gap-2">
        {["Faster decisions", "Fewer hops", "Clearer signal", "End-to-end flow"].map((t) => (
          <span
            key={t}
            className="rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3 py-1 font-mono text-[10px] text-emerald-50/90 shadow-[0_0_20px_-6px_rgba(52,211,153,0.45)] sm:text-[11px]"
          >
            {t}
          </span>
        ))}
      </div>
      <div className="h-px w-full bg-gradient-to-r from-transparent via-emerald-400/35 to-transparent" />
    </div>
  );
}

function BeforeAfterExperience({ reduceMotion }: { reduceMotion: boolean }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [pct, setPct] = useState(52);
  const dragging = useRef(false);

  const onMove = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = Math.min(Math.max(clientX - r.left, 0), r.width);
    setPct(Math.round((x / r.width) * 100));
  }, []);

  useEffect(() => {
    const stop = () => {
      dragging.current = false;
    };
    window.addEventListener("pointerup", stop);
    window.addEventListener("pointercancel", stop);
    return () => {
      window.removeEventListener("pointerup", stop);
      window.removeEventListener("pointercancel", stop);
    };
  }, []);

  return (
    <div className="mx-auto mt-16 max-w-5xl sm:mt-20 lg:mt-24">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between sm:gap-8">
        <div>
          <Eyebrow>Transformation</Eyebrow>
          <h2 className="mt-4 max-w-xl font-mono text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            Before & after
          </h2>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-white/60">
            Drag the handle. Fragmented tooling versus one calm surface.
          </p>
        </div>
        <div className="font-mono text-[10px] uppercase tracking-[0.2em] sm:text-right">
          <span className="text-rose-200/70">Before</span>
          <span className="mx-2 text-white/25">/</span>
          <span className="text-cyan-200/90">After</span>
        </div>
      </div>

      <motion.div
        ref={containerRef}
        className="relative mt-10 aspect-[4/3] min-h-[280px] w-full cursor-ew-resize touch-pan-x select-none overflow-hidden rounded-[2rem] border border-white/20 bg-zinc-900/60 shadow-[0_0_0_1px_rgba(255,255,255,0.06),0_32px_80px_-24px_rgba(0,0,0,0.65)] ring-1 ring-cyan-500/10 sm:min-h-[360px] lg:aspect-[16/9] lg:min-h-[400px]"
        initial={reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-8%" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        onPointerDown={(e) => {
          dragging.current = true;
          onMove(e.clientX);
        }}
        onPointerMove={(e) => {
          if (dragging.current) onMove(e.clientX);
        }}
      >
        {/* After (full background) */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_75%_15%,rgba(56,189,248,0.22),transparent_52%),radial-gradient(ellipse_at_15%_85%,rgba(167,139,250,0.18),transparent_48%),radial-gradient(ellipse_at_50%_50%,rgba(52,211,153,0.08),transparent_60%)]" />
        <div className="pointer-events-none absolute inset-4 flex flex-col rounded-[1.35rem] border border-cyan-400/25 bg-gradient-to-br from-cyan-950/55 via-white/[0.08] to-violet-950/40 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-md sm:inset-6 sm:p-6 lg:flex-row lg:gap-6">
          <div className="flex flex-1 flex-col">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-cyan-200/90">
              After
            </span>
            <div className="mt-3 flex-1 rounded-xl border border-cyan-400/25 bg-cyan-950/50 p-3 ring-1 ring-white/10 sm:p-4">
              <div className="flex items-center gap-2 border-b border-cyan-400/20 pb-2">
                <div className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.7)]" />
                <span className="text-xs text-cyan-50/80">Single thread</span>
              </div>
              <div className="mt-3 space-y-2">
                <div className="rounded-lg border border-emerald-400/20 bg-emerald-500/10 p-2">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-emerald-200/70">Summary</p>
                  <p className="mt-1 text-xs leading-relaxed text-cyan-50/90">
                    Elevated risk cluster · 3 related signals · recommended next step.
                  </p>
                </div>
                <div className="rounded-lg border border-sky-400/20 bg-sky-500/10 p-2">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-sky-200/70">Highlights</p>
                  <div className="mt-2 space-y-1">
                    <div className="h-1 w-full rounded bg-cyan-200/35" />
                    <div className="h-1 w-5/6 rounded bg-sky-200/25" />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-3 hidden flex-1 flex-col lg:mt-0 lg:flex">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-violet-200/75">
              Streaming
            </span>
            <div className="mt-3 flex-1 rounded-xl border border-violet-400/25 bg-violet-950/45 p-3 ring-1 ring-white/5">
              <motion.div
                className="h-1 w-full rounded-full bg-gradient-to-r from-violet-400/60 via-cyan-300/50 to-sky-400/50"
                animate={reduceMotion ? {} : { opacity: [0.55, 1, 0.55] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <div className="mt-4 space-y-2">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="h-2 rounded bg-gradient-to-r from-cyan-300/25 to-violet-300/20"
                    style={{ width: `${100 - i * 12}%` }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Before (clipped) */}
        <div
          className="pointer-events-none absolute inset-0 z-10 overflow-hidden border-r-2 border-cyan-400/40 bg-gradient-to-br from-rose-950/95 via-zinc-900/95 to-zinc-950/98 shadow-[inset_-8px_0_24px_rgba(251,113,133,0.12)]"
          style={{ clipPath: `inset(0 ${100 - pct}% 0 0)` }}
        >
          <div className="pointer-events-none absolute inset-0 opacity-50 mix-blend-overlay bg-[repeating-linear-gradient(90deg,transparent,transparent_2px,rgba(251,113,133,0.06)_2px,rgba(251,113,133,0.06)_4px)]" />
          <div className="pointer-events-none absolute inset-4 sm:inset-6">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-rose-200/70">Before</span>
            <div className="relative mt-3 h-[calc(100%-2rem)]">
              <div className="absolute left-0 top-0 h-[45%] w-[48%] rotate-[-3deg] rounded-lg border border-rose-400/25 bg-rose-950/60 p-2 shadow-lg ring-1 ring-rose-500/10">
                <div className="h-1 w-1/2 bg-rose-300/40" />
                <div className="mt-2 h-1 w-full bg-rose-200/15" />
              </div>
              <div className="absolute right-0 top-4 h-[40%] w-[44%] rotate-[4deg] rounded-lg border border-orange-400/20 bg-orange-950/55 p-2 shadow-lg">
                <div className="h-1 w-2/3 bg-orange-200/35" />
              </div>
              <div className="absolute bottom-6 left-2 right-2 rounded-md border border-rose-400/25 bg-zinc-950/90 p-2 text-[10px] leading-snug text-rose-100/75 ring-1 ring-white/5">
                analysis suggests potential anomaly cluster in region undefined metric_id
                correlation weak confidence 0.41 see dashboard 4 tab 7…
              </div>
            </div>
          </div>
        </div>

        {/* Handle */}
        <div
          className="pointer-events-none absolute inset-y-0 z-20 w-px bg-gradient-to-b from-cyan-300/20 via-white to-cyan-300/20 shadow-[0_0_20px_rgba(103,232,249,0.5)]"
          style={{ left: `${pct}%` }}
        >
          <div className="pointer-events-auto absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize items-center justify-center rounded-full border border-cyan-300/50 bg-zinc-900/95 shadow-[0_0_32px_rgba(34,211,238,0.45),inset_0_1px_0_rgba(255,255,255,0.15)] backdrop-blur-md">
            <span className="font-mono text-[10px] text-cyan-100/80">↔</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function SystemArchitectureFlow({ reduceMotion }: { reduceMotion: boolean }) {
  const steps = [
    { label: "User query", hint: "Natural language in the thread" },
    { label: "API Gateway", hint: "Auth, routing, throttling" },
    { label: "Lambda services", hint: "RAG orchestration & API steps" },
    { label: "Document retrieval", hint: "Chunked security corpora" },
    { label: "Embedding search", hint: "Vectors, ranking, context pack" },
    { label: "Bedrock / SageMaker", hint: "Context-aware inference" },
    { label: "Structured UI response", hint: "Streaming blocks in-product" },
  ] as const;

  return (
    <div className="mx-auto max-w-lg">
      <SectionIntro
        kicker="System flow"
        title="From query to structured answer"
        className="mb-10 sm:mb-12"
      />
      <motion.div
        initial={reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-10%" }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className={`${glass} relative overflow-hidden px-6 py-6 sm:px-8 sm:py-7`}
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(56,189,248,0.12),transparent_55%)]" />
        <ol className="relative space-y-0">
          {steps.map((s, i) => (
            <li key={s.label}>
              <div className="flex flex-col gap-0.5 py-2 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4 sm:py-2.5">
                <span className="font-mono text-[12px] font-medium tracking-tight text-white/95 sm:text-[13px]">
                  {s.label}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/40 sm:text-right">
                  {s.hint}
                </span>
              </div>
              {i < steps.length - 1 ? (
                <div
                  className="flex justify-center py-0.5"
                  aria-hidden
                >
                  <span className="font-mono text-xs text-cyan-400/45">↓</span>
                </div>
              ) : null}
            </li>
          ))}
        </ol>
        <p className="relative mt-4 border-t border-white/[0.08] pt-4 text-center text-[11px] leading-relaxed text-white/45 sm:text-xs">
          Same vertical path every turn — gateway, compute, retrieval, model — then a response the
          conversational UI can scan while streams are still open.
        </p>
      </motion.div>
    </div>
  );
}

function RagBackendWorkflowSection({ reduceMotion }: { reduceMotion: boolean }) {
  const workflowPoints = [
    "Queries enter through API Gateway and fan into Lambda handlers that own RAG orchestration: chunking, embedding generation, and scalable retrieval before any LLM call.",
    "Document retrieval and embedding search are explicit stages — context packs are assembled, then Bedrock or SageMaker runs inference for grounded, security-aware answers.",
    "Structured payloads stream back to the frontend; the conversational UI maps them to summaries, highlights, and citations with state that tracks orchestration, not just tokens.",
    "CDK-defined stacks keep API-driven workflows repeatable across environments; CloudWatch metrics and logs tie retrieval quality, cold starts, and errors to what users feel in latency and partial responses.",
  ] as const;

  return (
    <div className="mx-auto max-w-2xl">
      <SectionIntro
        kicker="Backend & retrieval"
        title="RAG & Backend Workflow"
        className="mb-10 sm:mb-12"
      />
      <motion.div
        initial={reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-10%" }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: 0.04 }}
        className={`${glass} relative overflow-hidden px-6 py-7 sm:px-8 sm:py-8`}
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_0%,rgba(167,139,250,0.08),transparent_50%)]" />
        <ul className="relative space-y-4 text-left text-[11px] leading-relaxed text-white/55 sm:text-sm sm:leading-relaxed">
          {workflowPoints.map((line) => (
            <li key={line} className="flex gap-3">
              <span className="mt-0.5 shrink-0 font-mono text-cyan-400/45">·</span>
              <span>{line}</span>
            </li>
          ))}
        </ul>
      </motion.div>
    </div>
  );
}

function AiTransformPanels({ reduceMotion }: { reduceMotion: boolean }) {
  const raw = `{"status":"partial","entities":[{"id":null,"sev":"?","ctx":"auth pipeline","notes":"latency spike observed cross-region but inconclusive without join on…`;

  return (
    <div className="mx-auto mt-24 max-w-5xl sm:mt-32 lg:mt-40">
      <SectionIntro
        kicker="Interface design"
        title="From raw output to readable product UI"
        className="mb-14 sm:mb-16 lg:mb-20"
      />
      <div className="grid gap-6 lg:grid-cols-2 lg:gap-10">
        <motion.div
          initial={reduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-[2rem] border border-rose-400/35 bg-gradient-to-b from-rose-950/70 via-zinc-900/85 to-zinc-950 p-6 shadow-[0_0_56px_-16px_rgba(251,113,133,0.35),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl sm:p-8"
        >
          <Eyebrow className="text-rose-200/80">Raw model stream</Eyebrow>
          <pre className="mt-6 max-h-[220px] overflow-hidden rounded-xl border border-rose-400/15 bg-black/35 p-4 text-left font-mono text-[11px] leading-relaxed sm:text-xs sm:leading-relaxed">
            <span className="text-amber-200/85">{raw}</span>
            <span className="text-rose-200/50">
              {`"merge":true}}… [truncated] … dashboard export required manual refresh`}
            </span>
          </pre>
        </motion.div>
        <motion.div
          initial={reduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: 16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
          className="rounded-[2rem] border border-cyan-400/35 bg-gradient-to-b from-cyan-950/65 via-sky-950/50 to-zinc-950 p-6 shadow-[0_0_56px_-16px_rgba(34,211,238,0.35),inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-xl sm:p-8"
        >
          <Eyebrow className="text-cyan-200/85">Structured surface</Eyebrow>
          <div className="mt-6 space-y-3">
            <div className="rounded-2xl border border-emerald-400/30 bg-emerald-500/15 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
              <p className="font-mono text-[10px] uppercase tracking-wider text-emerald-200/80">Summary</p>
              <p className="mt-2 text-sm leading-relaxed text-cyan-50/95">
                Auth pipeline latency spike · correlated with one region · confidence medium.
              </p>
            </div>
            <div className="rounded-2xl border border-sky-400/30 bg-sky-500/12 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
              <p className="font-mono text-[10px] uppercase tracking-wider text-sky-200/80">Highlights</p>
              <ul className="mt-2 space-y-1.5 text-sm text-sky-50/90">
                <li className="flex gap-2">
                  <span className="text-cyan-300/70">·</span> Region-scoped anomaly window
                </li>
                <li className="flex gap-2">
                  <span className="text-cyan-300/70">·</span> Suggested join: auth + edge metrics
                </li>
                <li className="flex gap-2">
                  <span className="text-cyan-300/70">·</span> 3 retrieved segments · policy + metrics cited
                </li>
              </ul>
            </div>
            <div className="rounded-2xl border border-violet-400/30 bg-violet-500/12 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
              <p className="font-mono text-[10px] uppercase tracking-wider text-violet-200/80">Grouped insights</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <span className="rounded-md border border-cyan-400/35 bg-cyan-500/20 px-2 py-1 text-xs text-cyan-50/90">
                  Auth
                </span>
                <span className="rounded-md border border-violet-400/35 bg-violet-500/20 px-2 py-1 text-xs text-violet-50/90">
                  Edge
                </span>
                <span className="rounded-md border border-emerald-400/35 bg-emerald-500/20 px-2 py-1 text-xs text-emerald-50/90">
                  Latency
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
      <p className="mx-auto mt-10 max-w-2xl text-center text-sm leading-relaxed text-white/55 sm:mt-12">
        I partnered on API contracts and payload shapes so streaming tokens could land as stable UI —
        partial responses, retries, and low-confidence states that mirror Lambda-orchestrated stages
        behind API Gateway. For RAG, that meant types for retrieval metadata (chunk ids, scores,
        source scopes) so summaries and highlights stayed correct when ranking or context windows
        shifted — including after deployment-integrated model and artifact updates.
      </p>
    </div>
  );
}

function MetricsRow({ reduceMotion }: { reduceMotion: boolean }) {
  const items = [
    { value: "~30%", label: "Faster perceived responsiveness" },
    { value: "1 flow", label: "Query to insight without dashboard hops" },
    { value: "RAG", label: "Retrieval, embeddings, then grounded model output" },
    { value: "Stack-aware", label: "UI tied to Gateway, Lambda & stream health end to end" },
  ];

  return (
    <div className="mx-auto mt-24 max-w-5xl sm:mt-32 lg:mt-40">
      <SectionIntro kicker="Outcomes" title="Impact in the product" className="mb-12 sm:mb-16" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
        {items.map((m, i) => (
          <motion.div
            key={m.label}
            initial={reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.55, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
            className={`${glass} relative flex flex-col justify-between overflow-hidden p-6 sm:p-7`}
          >
            <div
              className="pointer-events-none absolute -inset-px opacity-90"
              style={{
                background: [
                  "radial-gradient(ellipse at 0% 0%, rgba(56,189,248,0.12), transparent 55%)",
                  "radial-gradient(ellipse at 0% 0%, rgba(167,139,250,0.12), transparent 55%)",
                  "radial-gradient(ellipse at 0% 0%, rgba(52,211,153,0.12), transparent 55%)",
                  "radial-gradient(ellipse at 0% 0%, rgba(251,191,36,0.1), transparent 55%)",
                ][i % 4],
              }}
            />
            <div className="relative">
              <p className="font-mono text-3xl font-semibold tracking-tight text-white sm:text-4xl">{m.value}</p>
              <p className="mt-6 font-mono text-[11px] uppercase leading-relaxed tracking-[0.12em] text-white/55">
                {m.label}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/** Ambient mouse-following glow for hero (subtle, premium). */
function HeroGlow() {
  const reduceMotion = useReducedMotion();
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const sx = useSpring(mx, { stiffness: 40, damping: 28 });
  const sy = useSpring(my, { stiffness: 40, damping: 28 });
  const xp = useTransform(sx, [0, 1], ["12%", "88%"]);
  const yp = useTransform(sy, [0, 1], ["10%", "82%"]);
  const bg = useMotionTemplate`radial-gradient(520px circle at ${xp} ${yp}, rgba(100, 200, 255, 0.12), rgba(167, 139, 250, 0.06) 38%, transparent 58%)`;

  useEffect(() => {
    if (reduceMotion) return;
    const handler = (e: MouseEvent) => {
      mx.set(e.clientX / window.innerWidth);
      my.set(e.clientY / window.innerHeight);
    };
    window.addEventListener("pointermove", handler);
    return () => window.removeEventListener("pointermove", handler);
  }, [mx, my, reduceMotion]);

  if (reduceMotion) return null;
  return <motion.div aria-hidden className="pointer-events-none absolute inset-0 opacity-90" style={{ background: bg }} />;
}

export function AmazonSecurityPlatformCaseStudy() {
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <div className="relative">
      {/* Hero */}
      <section className="relative overflow-hidden px-6 pb-20 pt-10 sm:pb-28 sm:pt-14 lg:pb-36 lg:pt-20">
        <HeroGlow />
        <div className="relative mx-auto max-w-4xl text-center">
          <Eyebrow>Amazon · Health Security</Eyebrow>
          <motion.h1
            initial={reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 font-mono text-[clamp(2rem,6vw,3.75rem)] font-semibold leading-[1.05] tracking-tight text-white"
          >
            AI-Powered
            <br />
            Security Insights Platform
          </motion.h1>
          <motion.p
            initial={reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-10 max-w-xl text-base leading-relaxed text-white/50 sm:text-lg sm:leading-relaxed"
          >
            Engineers and analysts on Health Security needed a faster path from question to signal —
            anomalies, vulnerabilities, and system behavior without dashboard sprawl. I helped ship
            retrieval-augmented flows: API Gateway and Lambda coordinate document retrieval and
            embedding search before Bedrock or SageMaker backed generation grounds each answer.
            The product stays chat-first — structured streaming and backend-aware state across the
            full path.
          </motion.p>
        </div>
      </section>

      {/* Flow */}
      <section className="border-t border-white/[0.06] px-6 py-20 sm:py-28 lg:py-36">
        <SectionIntro
          kicker="Narrative"
          title="Problem → solution → impact"
          className="mb-16 sm:mb-20 lg:mb-28"
        />

        <div className="relative mx-auto max-w-6xl">
          {/* Desktop connector */}
          <div className="pointer-events-none absolute left-[8%] right-[8%] top-[7.5rem] hidden h-px lg:block">
            <motion.div
              className="h-full bg-gradient-to-r from-rose-400/30 via-cyan-400/40 to-emerald-400/30"
              initial={reduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, margin: "-15%" }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              style={{ originX: 0 }}
            />
          </div>

          <div className="grid gap-8 lg:grid-cols-3 lg:gap-6">
            <FlowStage
              label="01 — Problem"
              title="Too many surfaces, too little clarity"
              delay={0}
              reduceMotion={reduceMotion}
              tone="problem"
            >
              <ProblemVisual />
            </FlowStage>
            <FlowStage
              label="02 — Solution"
              title="One thread, orchestrated end to end"
              delay={0.1}
              reduceMotion={reduceMotion}
              tone="solution"
            >
              <SolutionVisual reduceMotion={reduceMotion} />
            </FlowStage>
            <FlowStage
              label="03 — Impact"
              title="Analysts move faster with confidence"
              delay={0.18}
              reduceMotion={reduceMotion}
              tone="impact"
            >
              <ImpactVisual />
            </FlowStage>
          </div>
        </div>
      </section>

      <section className="border-t border-white/[0.06] px-6 py-16 sm:py-20 lg:py-24">
        <SystemArchitectureFlow reduceMotion={reduceMotion} />
      </section>

      <section className="border-t border-white/[0.06] px-6 py-14 sm:py-16 lg:py-20">
        <RagBackendWorkflowSection reduceMotion={reduceMotion} />
      </section>

      <section className="border-t border-white/[0.06] px-6 py-14 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <div className="text-center">
            <Eyebrow>Signal layer</Eyebrow>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-white/60">
              When answers are RAG-driven, analysts need to trust retrieval as much as the model.
              Chunk relevance, stream integrity, and confidence stay visible — in sync with the
              latency and error signals teams already watch in CloudWatch. Still not another busy
              dashboard.
            </p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-3 sm:gap-5">
            {(
              [
                {
                  label: "Retrieval relevance",
                  w: "76%",
                  card: "border-sky-400/40 bg-gradient-to-br from-sky-500/20 via-cyan-950/50 to-zinc-950/60 shadow-[0_0_48px_-12px_rgba(56,189,248,0.35)]",
                  track: "bg-sky-950/80",
                  bar: "from-sky-300 via-cyan-300 to-sky-400",
                  labelClass: "text-sky-100/85",
                },
                {
                  label: "Stream integrity",
                  w: "88%",
                  card: "border-violet-400/40 bg-gradient-to-br from-violet-500/20 via-fuchsia-950/40 to-zinc-950/60 shadow-[0_0_48px_-12px_rgba(167,139,250,0.4)]",
                  track: "bg-violet-950/80",
                  bar: "from-violet-300 via-fuchsia-300 to-violet-400",
                  labelClass: "text-violet-100/85",
                },
                {
                  label: "Confidence band",
                  w: "64%",
                  card: "border-amber-400/40 bg-gradient-to-br from-amber-500/22 via-orange-950/45 to-zinc-950/60 shadow-[0_0_48px_-12px_rgba(251,191,36,0.35)]",
                  track: "bg-amber-950/80",
                  bar: "from-amber-300 via-orange-300 to-amber-400",
                  labelClass: "text-amber-100/85",
                },
              ] as const
            ).map((row, i) => (
              <motion.div
                key={row.label}
                initial={reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-8%" }}
                transition={{ duration: 0.55, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
                className={`rounded-[2rem] border px-5 py-5 backdrop-blur-xl sm:px-6 sm:py-6 ${row.card}`}
              >
                <p
                  className={`font-mono text-[10px] uppercase tracking-[0.18em] ${row.labelClass}`}
                >
                  {row.label}
                </p>
                <div className={`mt-4 h-2 w-full overflow-hidden rounded-full ${row.track} ring-1 ring-white/10`}>
                  <motion.div
                    className={`h-full rounded-full bg-gradient-to-r ${row.bar}`}
                    initial={reduceMotion ? { width: row.w } : { width: "8%" }}
                    whileInView={{ width: row.w }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.15 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <BeforeAfterExperience reduceMotion={reduceMotion} />
      <AiTransformPanels reduceMotion={reduceMotion} />
      <MetricsRow reduceMotion={reduceMotion} />

      <footer className="mx-auto max-w-5xl px-6 pb-24 pt-20 text-center sm:pb-28 sm:pt-28">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/30">
          Product UI · RAG &amp; orchestration · AWS (Gateway, Lambda, Bedrock)
        </p>
      </footer>
    </div>
  );
}
