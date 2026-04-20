"use client";

import { Fragment, useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const QUERY = "What should I learn for backend development?";

const RECOMMENDATIONS = [
  {
    title: "Distributed Systems",
    level: "Advanced",
    description: "Consistency models, partitioning, and fault-tolerant patterns for real backends.",
    reason: "Closes a systems gap behind typical API work—critical for scalable services.",
  },
  {
    title: "Database Internals",
    level: "Intermediate",
    description: "Indexing, transactions, and query planning—how engines actually behave under load.",
    reason: "Pairs with backend work so performance decisions are grounded, not guesswork.",
  },
  {
    title: "Security Engineering",
    level: "Intermediate",
    description: "AuthN/Z, threat modeling, and secure API design in modern stacks.",
    reason: "Recommended because secure defaults matter as soon as you ship user-facing endpoints.",
  },
] as const;

const glass =
  "rounded-2xl border border-white/[0.09] bg-gradient-to-b from-white/[0.09] via-white/[0.04] to-white/[0.02] shadow-[inset_0_1px_0_rgba(255,255,255,0.07),0_24px_64px_-28px_rgba(0,0,0,0.65)] backdrop-blur-xl";

function SectionLabel({ children }: { children: string }) {
  return (
    <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-white/45">
      {children}
    </h2>
  );
}

type DemoPhase = "typing" | "analyzing" | "matching" | "results";

function useDemoPlayback(reduceMotion: boolean) {
  const [phase, setPhase] = useState<DemoPhase>(reduceMotion ? "results" : "typing");
  const [queryText, setQueryText] = useState(reduceMotion ? QUERY : "");
  const [replayKey, setReplayKey] = useState(0);

  useEffect(() => {
    if (reduceMotion) {
      setQueryText(QUERY);
      setPhase("results");
      return;
    }

    setPhase("typing");
    setQueryText("");
    let cancelled = false;
    const timeouts: number[] = [];
    let char = 0;
    const typeTimer = window.setInterval(() => {
      if (cancelled) return;
      char += 1;
      setQueryText(QUERY.slice(0, char));
      if (char >= QUERY.length) {
        window.clearInterval(typeTimer);
        timeouts.push(window.setTimeout(() => !cancelled && setPhase("analyzing"), 380));
        timeouts.push(window.setTimeout(() => !cancelled && setPhase("matching"), 1600));
        timeouts.push(window.setTimeout(() => !cancelled && setPhase("results"), 2900));
      }
    }, 42);

    return () => {
      cancelled = true;
      window.clearInterval(typeTimer);
      timeouts.forEach((id) => window.clearTimeout(id));
    };
  }, [reduceMotion, replayKey]);

  const replay = useCallback(() => {
    setReplayKey((k) => k + 1);
  }, []);

  const flowStep = useMemo(() => {
    if (phase === "typing") return 0;
    if (phase === "analyzing") return 1;
    if (phase === "matching") return 2;
    if (phase === "results") return 3;
    return 0;
  }, [phase]);

  return { phase, queryText, flowStep, replay };
}

function AiFlowRail({ activeIndex }: { activeIndex: number }) {
  const nodes = [
    { label: "User input", sub: "Natural language goal" },
    { label: "AI processing", sub: "Intent & constraints" },
    { label: "Course matching", sub: "Catalog fit" },
    { label: "Output", sub: "Ranked + rationale" },
  ];

  return (
    <div className="overflow-x-auto rounded-xl border border-white/[0.06] bg-black/40 px-3 py-4 sm:px-4 sm:py-5">
      <div className="flex min-w-[22rem] items-center justify-between gap-1 sm:min-w-0 sm:gap-2">
        {nodes.map((n, i) => {
          const active = i === activeIndex;
          const done = i < activeIndex;
          const lit = done || active;
          return (
            <Fragment key={n.label}>
              {i > 0 ? (
                <motion.div
                  className="h-px min-w-[1rem] flex-1 max-w-[3.5rem] rounded-full bg-gradient-to-r from-sky-400/35 to-white/10 sm:min-w-[1.5rem] sm:max-w-none sm:flex-1"
                  initial={false}
                  animate={{ opacity: i <= activeIndex ? 1 : 0.22, scaleX: i <= activeIndex ? 1 : 0.6 }}
                  transition={{ duration: 0.35 }}
                  aria-hidden
                />
              ) : null}
              <div className="flex w-[4.5rem] shrink-0 flex-col items-center text-center sm:w-auto sm:min-w-[5.5rem] sm:flex-1">
                <motion.div
                  animate={{
                    scale: active ? 1.06 : 1,
                    boxShadow: active
                      ? "0 0 0 1px rgba(255,255,255,0.22), 0 0 26px -6px rgba(56,189,248,0.38)"
                      : "0 0 0 1px rgba(255,255,255,0.07)",
                  }}
                  transition={{ type: "spring", stiffness: 400, damping: 26 }}
                  className={`flex h-9 w-9 items-center justify-center rounded-full border text-[11px] font-semibold ${
                    lit ? "border-sky-400/45 bg-sky-500/15 text-sky-50" : "border-white/10 bg-white/[0.04] text-white/38"
                  }`}
                >
                  {done ? "✓" : i + 1}
                </motion.div>
                <p className="mt-2 font-mono text-[9px] font-semibold uppercase leading-tight tracking-wider text-white/85 sm:text-[10px]">
                  {n.label}
                </p>
                <p className="mt-0.5 hidden text-[9px] leading-snug text-white/42 sm:block">{n.sub}</p>
              </div>
            </Fragment>
          );
        })}
      </div>
    </div>
  );
}

function CourseCard({
  item,
  index,
  reduceMotion,
}: {
  item: (typeof RECOMMENDATIONS)[number];
  index: number;
  reduceMotion: boolean;
}) {
  return (
    <motion.article
      initial={reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: reduceMotion ? 0 : 0.08 + index * 0.1, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      whileHover={reduceMotion ? undefined : { y: -3, scale: 1.01 }}
      className={`${glass} group border-violet-500/10 p-5 transition-colors hover:border-sky-400/25`}
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <h3 className="font-mono text-sm font-semibold tracking-tight text-white sm:text-base">{item.title}</h3>
        <span className="rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-emerald-200/95">
          {item.level}
        </span>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-sky-100/80">{item.description}</p>
      <div className="mt-4 border-t border-white/[0.06] pt-3">
        <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-amber-200/90">Why recommended</p>
        <p className="mt-1.5 text-xs leading-relaxed text-white/70">{item.reason}</p>
      </div>
    </motion.article>
  );
}

export function UniversityCourseRecommendCaseStudy() {
  const reduceMotion = useReducedMotion() ?? false;
  const { phase, queryText, flowStep, replay } = useDemoPlayback(reduceMotion);

  const statusLine =
    phase === "analyzing"
      ? "Analyzing your interests…"
      : phase === "matching"
        ? "Matching relevant courses…"
        : phase === "results"
          ? "Recommendations ready"
          : null;

  return (
    <div className="mx-auto max-w-5xl px-6 py-12 sm:py-16 lg:py-20">
      <header className="max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-widest text-white/40">University</p>
        <h1 className="mt-3 font-mono text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl lg:text-[2.5rem]">
          AI-Powered Course Recommendation Platform
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/65 sm:text-lg">
          An interactive slice of the experience—structured AI output, calm progression, and clear rationale for
          every suggestion.
        </p>
      </header>

      {/* Interactive demo */}
      <section className="mt-14 sm:mt-16" aria-labelledby="demo-heading">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <SectionLabel>Live experience</SectionLabel>
            <h2 id="demo-heading" className="mt-2 font-mono text-lg font-semibold text-white sm:text-xl">
              Recommendation demo
            </h2>
          </div>
          <button
            type="button"
            onClick={replay}
            className="rounded-full border border-white/15 bg-white/[0.05] px-4 py-2 font-mono text-xs font-medium uppercase tracking-wider text-white/80 transition-colors hover:border-sky-400/35 hover:text-white"
          >
            Replay
          </button>
        </div>

        <div className={`${glass} mt-6 border-white/[0.07] p-5 sm:p-8`}>
          <AiFlowRail activeIndex={flowStep} />

          <div className="mt-8 rounded-xl border border-white/[0.06] bg-black/35 p-4 sm:p-5">
            <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-white/40">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/80" aria-hidden />
              Student query
            </div>
            <p className="mt-3 min-h-[3.25rem] font-mono text-sm leading-relaxed text-sky-100/90 sm:text-base">
              {queryText}
              {phase === "typing" && queryText.length < QUERY.length ? (
                <motion.span
                  animate={{ opacity: [1, 0] }}
                  transition={{ duration: 0.55, repeat: Infinity }}
                  className="ml-0.5 inline-block h-4 w-px translate-y-0.5 bg-sky-400/80 align-middle"
                  aria-hidden
                />
              ) : null}
            </p>
          </div>

          <AnimatePresence mode="wait">
            {statusLine ? (
              <motion.div
                key={statusLine}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.35 }}
                className="mt-5 flex items-center gap-3 rounded-lg border border-sky-500/20 bg-sky-500/[0.07] px-4 py-3"
              >
                <motion.span
                  className="h-2 w-2 rounded-full bg-sky-400"
                  animate={phase === "results" ? { scale: [1, 1.2, 1] } : { opacity: [0.4, 1, 0.4] }}
                  transition={
                    phase === "results"
                      ? { duration: 0.6, repeat: 0 }
                      : { duration: 1.1, repeat: Infinity, ease: "easeInOut" }
                  }
                  aria-hidden
                />
                <span className="font-mono text-sm text-sky-100/92">{statusLine}</span>
              </motion.div>
            ) : null}
          </AnimatePresence>

          <AnimatePresence>
            {phase === "results" ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4 }}
                className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
              >
                {RECOMMENDATIONS.map((item, i) => (
                  <CourseCard key={item.title} item={item} index={i} reduceMotion={reduceMotion} />
                ))}
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </section>

      {/* Before / After */}
      <section className="mt-16 sm:mt-20">
        <SectionLabel>Discovery</SectionLabel>
        <h2 className="mt-2 font-mono text-lg font-semibold text-white sm:text-xl">Before vs after</h2>
        <div className="mt-6 grid gap-5 lg:grid-cols-2">
          <motion.div
            initial={reduceMotion ? undefined : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-8%" }}
            transition={{ duration: 0.5 }}
            className={`${glass} border-rose-500/15 p-5 sm:p-6`}
          >
            <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-rose-200/90">Before</p>
            <p className="mt-2 text-sm text-white/55">Cluttered search, inconsistent filters, long text dumps.</p>
            <div className="mt-5 space-y-2.5 opacity-90">
              {[100, 72, 88, 56, 92, 64].map((w, i) => (
                <div
                  key={i}
                  className="h-2 rounded-full bg-white/[0.08]"
                  style={{ width: `${w}%` }}
                />
              ))}
              <div className="space-y-1.5 pt-2">
                <p className="text-[11px] leading-relaxed text-white/35">CS 4300 — maybe relevant???</p>
                <p className="text-[11px] leading-relaxed text-white/35">INFO 3300 — see bulletin…</p>
                <p className="text-[11px] leading-relaxed text-white/35">Elective list (PDF)</p>
              </div>
            </div>
          </motion.div>
          <motion.div
            initial={reduceMotion ? undefined : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-8%" }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className={`${glass} border-emerald-500/20 p-5 sm:p-6`}
          >
            <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-200/90">After</p>
            <p className="mt-2 text-sm text-white/65">
              One calm flow: intent → reasoning → ranked courses with levels and rationale.
            </p>
            <ul className="mt-5 space-y-3">
              {["Structured cards", "Plain-language “why”", "Level-aware ordering"].map((t) => (
                <li key={t} className="flex items-center gap-2 text-sm text-sky-100/85">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/90" aria-hidden />
                  {t}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* Problem · Built · Impact · Skills */}
      <div className="mt-16 grid gap-12 sm:mt-20 sm:gap-16 lg:grid-cols-2">
        <motion.section
          initial={reduceMotion ? undefined : { opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
        >
          <SectionLabel>Problem</SectionLabel>
          <p className="mt-3 text-sm leading-relaxed text-white/70 sm:text-base">
            Course information lived across PDFs, bulletins, and department sites—hard to compare options or see
            what actually fit a student&apos;s direction.
          </p>
        </motion.section>
        <motion.section
          initial={reduceMotion ? undefined : { opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.05 }}
        >
          <SectionLabel>What I built</SectionLabel>
          <ul className="mt-3 list-none space-y-2.5 text-sm leading-relaxed text-white/70 sm:text-base">
            {[
              "AI recommendation UI with stepwise feedback—not a black box.",
              "Structured outputs: title, level, summary, and explicit recommendation rationale.",
              "Presentation tuned for scanning and decision-making under uncertainty.",
            ].map((line) => (
              <li key={line} className="flex gap-2.5">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-sky-400/70" aria-hidden />
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </motion.section>
        <motion.section
          initial={reduceMotion ? undefined : { opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
        >
          <SectionLabel>Impact</SectionLabel>
          <ul className="mt-3 list-none space-y-2.5 text-sm leading-relaxed text-white/70 sm:text-base">
            {[
              "Simpler path from “what should I take?” to defensible choices.",
              "Less time lost reconciling unstructured search results.",
              "Clearer tradeoffs through visible reasoning alongside each pick.",
            ].map((line) => (
              <li key={line} className="flex gap-2.5">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-amber-400/70" aria-hidden />
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </motion.section>
        <motion.section
          initial={reduceMotion ? undefined : { opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.05 }}
        >
          <SectionLabel>Skills</SectionLabel>
          <ul className="mt-4 flex flex-wrap gap-2">
            {["React", "AI integration", "UX for structured output", "Information hierarchy", "Motion & polish"].map(
              (skill) => (
                <li
                  key={skill}
                  className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1.5 font-mono text-xs text-white/80"
                >
                  {skill}
                </li>
              ),
            )}
          </ul>
        </motion.section>
      </div>
    </div>
  );
}
