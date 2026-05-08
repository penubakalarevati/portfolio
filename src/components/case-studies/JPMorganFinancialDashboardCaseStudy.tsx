"use client";

import { useMemo, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

/** Glass tuned for dark grid: cool rim light + warm accent wash */
const glass =
  "rounded-2xl border border-cyan-500/25 bg-gradient-to-b from-slate-900/85 via-zinc-950/80 to-black/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_28px_88px_-28px_rgba(14,165,233,0.18),0_24px_64px_-32px_rgba(245,158,11,0.08)] backdrop-blur-xl";

const KPI_ACCENTS = [
  "border-cyan-400/35 bg-gradient-to-br from-cyan-950/70 to-slate-950/50 shadow-[0_0_40px_-12px_rgba(34,211,238,0.35)] ring-1 ring-cyan-400/15",
  "border-violet-400/35 bg-gradient-to-br from-violet-950/65 to-slate-950/50 shadow-[0_0_40px_-12px_rgba(167,139,250,0.35)] ring-1 ring-violet-400/15",
  "border-amber-400/35 bg-gradient-to-br from-amber-950/60 to-slate-950/50 shadow-[0_0_40px_-12px_rgba(251,191,36,0.3)] ring-1 ring-amber-400/15",
] as const;

const BAR_TINTS = [
  "bg-gradient-to-t from-cyan-600 via-sky-300 to-cyan-100 shadow-[0_0_32px_-2px_rgba(34,211,238,0.75)] ring-2 ring-cyan-200/50",
  "bg-gradient-to-t from-indigo-600 via-violet-400 to-fuchsia-200 shadow-[0_0_32px_-2px_rgba(167,139,250,0.7)] ring-2 ring-violet-200/45",
  "bg-gradient-to-t from-emerald-600 via-teal-400 to-lime-200 shadow-[0_0_32px_-2px_rgba(52,211,153,0.72)] ring-2 ring-emerald-200/45",
  "bg-gradient-to-t from-amber-600 via-orange-400 to-yellow-100 shadow-[0_0_32px_-2px_rgba(251,191,36,0.65)] ring-2 ring-amber-200/50",
  "bg-gradient-to-t from-fuchsia-600 via-pink-400 to-rose-100 shadow-[0_0_32px_-2px_rgba(244,114,182,0.65)] ring-2 ring-fuchsia-200/45",
  "bg-gradient-to-t from-sky-600 via-cyan-400 to-white shadow-[0_0_32px_-2px_rgba(56,189,248,0.65)] ring-2 ring-sky-200/40",
] as const;

const DAY_LABELS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;
const DAY_COLORS = [
  "text-cyan-300",
  "text-violet-300",
  "text-emerald-300",
  "text-amber-300",
  "text-fuchsia-300",
  "text-sky-300",
] as const;

/** Cohort slice for pricing / ops views (mock UI only). */
type Cohort = "all" | "prime" | "subprime" | "operations";

const COHORT_DATA: Record<
  Cohort,
  { label: string; bars: number[]; kpis: { v: string; d: string; sub: string }[] }
> = {
  all: {
    label: "All cohorts",
    bars: [52, 68, 44, 72, 58, 81],
    kpis: [
      { v: "Scoped set", d: "in date window", sub: "Population" },
      { v: "Open queue", d: "rule hits", sub: "Exceptions" },
      { v: "Tracked", d: "p95 list calls", sub: "Latency" },
    ],
  },
  prime: {
    label: "Prime",
    bars: [38, 55, 62, 48, 71, 45],
    kpis: [
      { v: "Prime slice", d: "revolving-heavy", sub: "Mix" },
      { v: "Smaller queue", d: "vs subprime", sub: "Exceptions" },
      { v: "Tracked", d: "p95 list calls", sub: "Latency" },
    ],
  },
  subprime: {
    label: "Subprime",
    bars: [70, 42, 58, 65, 50, 77],
    kpis: [
      { v: "Watch list", d: "delinq. flags", sub: "Risk" },
      { v: "Higher load", d: "fee mismatches", sub: "Exceptions" },
      { v: "Tracked", d: "p95 list calls", sub: "Latency" },
    ],
  },
  operations: {
    label: "Operations",
    bars: [48, 72, 40, 68, 63, 52],
    kpis: [
      { v: "Batch runs", d: "replays / fixes", sub: "Billing" },
      { v: "Queued", d: "manual holds", sub: "Ops backlog" },
      { v: "Tracked", d: "p95 list calls", sub: "Latency" },
    ],
  },
};

const TABLE_ROWS: {
  id: string;
  name: string;
  segment: string;
  chg: string;
  outstand: string;
  detail: string;
}[] = [
  {
    id: "1",
    name: "Rewards · variable APR",
    segment: "Prime",
    chg: "+45 bps",
    outstand: "$8.2B",
    detail: "Index-linked repricing band; annual fee tier unchanged for this product code.",
  },
  {
    id: "2",
    name: "Cash advance fee",
    segment: "Subprime",
    chg: "Rule hit",
    outstand: "$190M",
    detail: "Fee table version lagged behind card agreement for a subset of accounts—flagged for ops.",
  },
  {
    id: "3",
    name: "BT promo window",
    segment: "Prime",
    chg: "Ending",
    outstand: "$1.1B",
    detail: "Promotional APR sunset in 2 cycles; balances roll to go-to rate unless paid down.",
  },
  {
    id: "4",
    name: "Late payment assess",
    segment: "Operations",
    chg: "Retry",
    outstand: "—",
    detail: "Billing run hit a dependency timeout; assess step retried after microservice cutover.",
  },
  {
    id: "5",
    name: "Foreign txn markup",
    segment: "Prime",
    chg: "Flat",
    outstand: "$640M",
    detail: "FX markup held at table rate; no pricing change—shown for cross-check against disputes.",
  },
];

function Kicker({ children }: { children: ReactNode }) {
  return (
    <p className="bg-gradient-to-r from-cyan-200/90 via-amber-200/85 to-violet-200/80 bg-clip-text font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-transparent">
      {children}
    </p>
  );
}

function BarChartMock({
  values,
  reduceMotion,
  chartKey,
}: {
  values: number[];
  reduceMotion: boolean;
  chartKey: string;
}) {
  const max = Math.max(...values, 1);
  return (
    <div className="flex h-40 items-end justify-between gap-1.5 px-1 sm:h-48 sm:gap-2">
      {values.map((h, i) => (
        <motion.div
          key={`${chartKey}-${i}`}
          className={`flex-1 rounded-t-md ${BAR_TINTS[i % BAR_TINTS.length]}`}
          initial={reduceMotion ? { height: `${(h / max) * 100}%` } : { height: "14%" }}
          animate={{ height: `${(h / max) * 100}%` }}
          transition={{ type: "spring", stiffness: 320, damping: 28, delay: i * 0.04 }}
          style={{ minHeight: "16%" }}
        />
      ))}
    </div>
  );
}

function InteractiveDashboard({ reduceMotion }: { reduceMotion: boolean }) {
  const [cohort, setCohort] = useState<Cohort>("all");
  const [range, setRange] = useState<"30D" | "90D" | "YTD">("YTD");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const data = COHORT_DATA[cohort];
  const bars = useMemo(() => {
    const mult = range === "30D" ? 0.85 : range === "90D" ? 0.92 : 1;
    return data.bars.map((b) => Math.round(b * mult));
  }, [data.bars, range]);

  const selected = TABLE_ROWS.find((r) => r.id === selectedId);

  return (
    <section className="px-6 pb-16 pt-4 sm:pb-24 sm:pt-6">
      <div className="mx-auto max-w-6xl">
        <Kicker>Dashboard</Kicker>
        <h2 className="mt-4 max-w-xl font-mono text-2xl font-semibold tracking-tight text-white sm:text-3xl">
          How analysts used the surface
        </h2>
        <ul className="mt-4 max-w-3xl list-none space-y-2 text-sm leading-relaxed text-white/78 sm:text-[15px]">
          <li className="flex gap-2">
            <span className="mt-0.5 h-2 w-2 shrink-0 rounded-full bg-gradient-to-br from-cyan-300 to-sky-500 shadow-[0_0_12px_rgba(34,211,238,0.65)]" />
            One place to slice high-volume customer and transaction data—REST read models backed by
            Spring services fed from Kafka kept pricing, fraud, and billing logic off the browser.
          </li>
          <li className="flex gap-2">
            <span className="mt-0.5 h-2 w-2 shrink-0 rounded-full bg-gradient-to-br from-violet-300 to-fuchsia-500 shadow-[0_0_12px_rgba(167,139,250,0.6)]" />
            Charts and dense tables stayed in sync with filters; batched API calls meant cohort, KPI,
            and exception views re-queried together without redundant payloads.
          </li>
          <li className="flex gap-2">
            <span className="mt-0.5 h-2 w-2 shrink-0 rounded-full bg-gradient-to-br from-amber-300 to-orange-500 shadow-[0_0_12px_rgba(251,191,36,0.55)]" />
            Built while domains split off the monolith—frontend work paired with leaner REST shapes,
            Postgres-backed list endpoints, and predictable loading as async pipelines matured.
          </li>
        </ul>

        <div
          className={`relative mt-10 overflow-hidden ${glass} p-4 sm:p-6 lg:p-8`}
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_85%_0%,rgba(34,211,238,0.2),transparent_52%),radial-gradient(ellipse_at_0%_95%,rgba(251,191,36,0.14),transparent_48%),radial-gradient(ellipse_at_50%_50%,rgba(167,139,250,0.08),transparent_55%)]" />

          <div className="relative flex flex-col gap-6">
            <p className="text-xs leading-relaxed text-white/72 sm:text-sm">
              <span className="font-mono text-[10px] uppercase tracking-wider text-cyan-200/90">
                Try it ·
              </span>{" "}
              Change <strong className="font-medium text-white">30D / 90D / YTD</strong> or{" "}
              <strong className="font-medium text-white">cohort</strong>. KPIs, bar volume, and the
              exception trend redraw together. Tap a row—the detail panel is in the same view.
            </p>

            {/* Toolbar */}
            <div className="flex flex-col gap-4 border-b border-cyan-500/20 pb-5 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-wrap gap-2">
                {(["30D", "90D", "YTD"] as const).map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRange(r)}
                    className={`rounded-full px-4 py-1.5 font-mono text-xs transition-colors ${
                      range === r
                        ? "bg-gradient-to-r from-amber-500/35 to-orange-500/30 text-amber-50 shadow-[0_0_24px_-6px_rgba(251,191,36,0.55)] ring-1 ring-amber-300/50"
                        : "border border-white/10 bg-white/[0.06] text-white/72 hover:border-cyan-400/30 hover:bg-cyan-950/40 hover:text-cyan-50"
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    { id: "all" as const, label: "All" },
                    { id: "prime" as const, label: "Prime" },
                    { id: "subprime" as const, label: "Subprime" },
                    { id: "operations" as const, label: "Ops" },
                  ] as const
                ).map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => {
                      setCohort(s.id);
                      setSelectedId(null);
                    }}
                    className={`rounded-full px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors ${
                      cohort === s.id
                        ? "bg-gradient-to-r from-emerald-500/35 to-cyan-500/30 text-emerald-50 shadow-[0_0_22px_-6px_rgba(52,211,153,0.5)] ring-1 ring-emerald-300/45"
                        : "border border-white/10 bg-white/[0.06] text-white/72 hover:border-violet-400/35 hover:bg-violet-950/45 hover:text-violet-100"
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            {/* KPIs */}
            <div>
              <p className="mb-3 text-[11px] leading-relaxed text-white/72 sm:text-xs">
                Who is in the slice, what pricing or billing rules are throwing work at ops, and
                whether list calls are still cheap enough to lean on during month-end.
              </p>
              <div className="grid gap-3 sm:grid-cols-3">
                {data.kpis.map((k, i) => (
                  <motion.div
                    key={`${cohort}-${range}-${k.sub}`}
                    initial={reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className={`rounded-xl p-4 ${KPI_ACCENTS[i % KPI_ACCENTS.length]}`}
                  >
                    <p className="font-mono text-[10px] uppercase tracking-wider text-white/75">
                      {k.sub}
                    </p>
                    <p className="mt-1 font-mono text-2xl font-semibold tracking-tight text-white">
                      {k.v}
                    </p>
                    <p className="mt-1 text-xs font-medium text-emerald-200/90">{k.d}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-5">
              {/* Chart — high-energy panel */}
              <div className="relative overflow-hidden rounded-2xl border border-cyan-400/45 bg-gradient-to-br from-cyan-500/[0.18] via-indigo-950/50 to-fuchsia-950/35 p-4 shadow-[0_0_0_1px_rgba(34,211,238,0.12)_inset,0_24px_80px_-20px_rgba(34,211,238,0.35),0_20px_60px_-24px_rgba(167,139,250,0.25)] ring-1 ring-fuchsia-400/20 sm:p-5 lg:col-span-3">
                <div className="pointer-events-none absolute -right-8 -top-12 h-48 w-48 rounded-full bg-cyan-400/25 blur-3xl" />
                <div className="pointer-events-none absolute -bottom-16 left-1/4 h-40 w-56 rounded-full bg-fuchsia-500/20 blur-3xl" />
                <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[length:100%_20px] opacity-40" />
                <div className="relative flex items-center justify-between gap-3">
                  <p className="bg-gradient-to-r from-cyan-100 via-white to-violet-200 bg-clip-text font-mono text-xs font-medium uppercase tracking-wider text-transparent">
                    Pricing evaluation volume · {data.label}
                  </p>
                  <span className="shrink-0 rounded-lg border border-amber-400/35 bg-gradient-to-r from-amber-500/25 to-orange-500/20 px-2.5 py-1 font-mono text-[10px] font-medium text-amber-100 shadow-[0_0_20px_-6px_rgba(251,191,36,0.5)]">
                    {range}
                  </span>
                </div>
                <div className="relative mt-6 rounded-xl border border-white/10 bg-black/30 p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-sm sm:p-4">
                  <BarChartMock
                    chartKey={`${cohort}-${range}`}
                    values={bars}
                    reduceMotion={reduceMotion}
                  />
                </div>
                <div className="relative mt-4 flex justify-between gap-1 font-mono text-[10px] font-semibold uppercase tracking-wider">
                  {DAY_LABELS.map((d, i) => (
                    <span key={d} className={DAY_COLORS[i]}>
                      {d}
                    </span>
                  ))}
                </div>
                <p className="relative mt-3 border-t border-white/10 pt-3 text-[11px] leading-relaxed text-white/80">
                  <span className="text-cyan-200/90">Volume strip</span>
                  <span className="text-white/40"> · </span>
                  Each bar is daily pricing-evaluation load for the cohort and window you picked—when
                  health shifts, the <span className="text-violet-200/90">silhouette</span> moves with
                  it.
                </p>
              </div>

              {/* Spark trend */}
              <div className="relative overflow-hidden rounded-2xl border border-violet-400/45 bg-gradient-to-br from-violet-500/[0.2] via-fuchsia-950/40 to-amber-950/30 p-4 shadow-[0_0_0_1px_rgba(167,139,250,0.15)_inset,0_20px_70px_-18px_rgba(167,139,250,0.35),0_16px_48px_-20px_rgba(251,191,36,0.2)] ring-1 ring-amber-400/15 sm:p-5 lg:col-span-2">
                <div className="pointer-events-none absolute -left-10 top-0 h-36 w-36 rounded-full bg-violet-400/30 blur-3xl" />
                <div className="pointer-events-none absolute bottom-0 right-0 h-32 w-32 rounded-full bg-amber-400/25 blur-3xl" />
                <p className="relative bg-gradient-to-r from-violet-100 via-fuchsia-100 to-amber-100 bg-clip-text font-mono text-xs font-medium uppercase tracking-wider text-transparent">
                  Open exceptions (rolling)
                </p>
                <div className="relative mt-4 rounded-xl border border-white/10 bg-black/35 p-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-sm">
                  <svg
                    key={`spark-${cohort}-${range}`}
                    viewBox="0 0 200 80"
                    className="h-24 w-full"
                    preserveAspectRatio="none"
                  >
                    <defs>
                      <linearGradient id="jpSparkFill" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="rgb(192 132 252)" stopOpacity="0.55" />
                        <stop offset="40%" stopColor="rgb(244 114 182)" stopOpacity="0.35" />
                        <stop offset="100%" stopColor="rgb(251 191 36)" stopOpacity="0" />
                      </linearGradient>
                      <linearGradient id="jpSparkStroke" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="rgb(167 243 208)" />
                        <stop offset="50%" stopColor="rgb(196 181 253)" />
                        <stop offset="100%" stopColor="rgb(251 191 36)" />
                      </linearGradient>
                    </defs>
                    <motion.path
                      fill="url(#jpSparkFill)"
                      stroke="url(#jpSparkStroke)"
                      strokeWidth="2.5"
                      initial={reduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 1.2, ease: "easeOut" }}
                      d="M0,55 Q40,20 80,40 T160,25 L200,15 L200,80 L0,80 Z"
                    />
                    <motion.path
                      fill="none"
                      stroke="url(#jpSparkStroke)"
                      strokeWidth="2.5"
                      initial={reduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 1.2, ease: "easeOut" }}
                      d="M0,55 Q40,20 80,40 T160,25 L200,15"
                    />
                  </svg>
                </div>
                <p className="relative mt-3 text-[11px] leading-relaxed text-white/78">
                  <span className="text-fuchsia-200/90">Exception curve</span>
                  <span className="text-white/40"> · </span>
                  Backlog of rule hits ops still owes—not revenue. Same filter state as the volume
                  strip; both <span className="text-amber-200/90">re-query together</span>.
                </p>
              </div>
            </div>

            {/* Table + detail */}
            <div>
              <p className="mb-3 text-[11px] leading-relaxed text-white/72 sm:text-xs">
                Rows are product / fee / APR lines—not ticker symbols. Tap one and the right panel
                shows the pricing or billing note without opening another screen.
              </p>
              <div className="grid gap-4 lg:grid-cols-5">
              <div className="overflow-hidden rounded-xl border border-slate-400/25 bg-gradient-to-b from-slate-900/70 to-black/60 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] lg:col-span-3">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-cyan-500/25 bg-cyan-950/30 font-mono text-[10px] uppercase tracking-wider text-cyan-50/90">
                      <th className="px-3 py-2.5">Product line</th>
                      <th className="hidden px-3 py-2.5 sm:table-cell">Segment</th>
                      <th className="px-3 py-2.5">Signal</th>
                      <th className="hidden px-3 py-2.5 md:table-cell">Outstand.</th>
                    </tr>
                  </thead>
                  <tbody>
                    {TABLE_ROWS.map((row) => (
                      <tr key={row.id}>
                        <td colSpan={4} className="p-0">
                          <button
                            type="button"
                            onClick={() => setSelectedId(row.id === selectedId ? null : row.id)}
                            className={`flex w-full items-center border-b border-white/[0.06] px-3 py-2.5 text-left transition-colors hover:bg-cyan-500/10 ${
                              selectedId === row.id
                                ? "bg-gradient-to-r from-emerald-600/25 via-cyan-600/15 to-transparent ring-1 ring-inset ring-cyan-400/40"
                                : ""
                            }`}
                          >
                            <span className="flex-1 font-medium text-white/90">{row.name}</span>
                            <span className="hidden w-24 shrink-0 sm:inline text-white/70">{row.segment}</span>
                            <span
                              className={`w-[5.5rem] shrink-0 font-mono text-xs ${
                                row.chg.startsWith("+") || row.chg === "Flat"
                                  ? "text-emerald-300"
                                  : "text-amber-300"
                              }`}
                            >
                              {row.chg}
                            </span>
                            <span className="hidden w-24 shrink-0 font-mono text-xs text-white/72 md:inline">
                              {row.outstand}
                            </span>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="relative min-h-[200px] rounded-xl border border-amber-400/25 bg-gradient-to-br from-amber-950/35 via-slate-950/70 to-black/60 p-4 shadow-[0_0_40px_-14px_rgba(251,191,36,0.2)] lg:col-span-2">
                <p className="font-mono text-xs uppercase tracking-wider text-amber-200/80">Drill-down</p>
                <AnimatePresence mode="wait">
                  {selected ? (
                    <motion.div
                      key={selected.id}
                      initial={reduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: 12 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 8 }}
                      transition={{ duration: 0.25 }}
                      className="mt-3"
                    >
                      <p className="font-mono text-sm font-medium text-white">{selected.name}</p>
                      <p className="mt-2 text-xs leading-relaxed text-white/82">{selected.detail}</p>
                      <div className="mt-4 flex gap-2">
                        <span className="rounded-md border border-cyan-400/30 bg-cyan-500/15 px-2 py-1 font-mono text-[10px] text-cyan-100/85">
                          Replay billing
                        </span>
                        <span className="rounded-md border border-violet-400/30 bg-violet-500/15 px-2 py-1 font-mono text-[10px] text-violet-100/85">
                          Open in ops queue
                        </span>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.p
                      key="empty"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="mt-8 text-sm text-white/72"
                    >
                      Pick a product line to load pricing or billing context in this panel.
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function DistributedDataArchitectureFlow({ reduceMotion }: { reduceMotion: boolean }) {
  const steps = [
    { label: "Transaction event", hint: "Near-real-time card activity" },
    { label: "Kafka stream", hint: "Async, durable fan-out" },
    { label: "Microservices", hint: "Spring Boot domains" },
    { label: "Fraud detection / pricing logic", hint: "Rules, risk, billing runs" },
    { label: "REST APIs", hint: "Operational read models" },
    { label: "Dashboard UI", hint: "React cohort & drill-down" },
  ] as const;

  return (
    <section className="border-t border-white/[0.06] px-6 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-lg">
        <Kicker>Distributed path</Kicker>
        <h2 className="mt-4 font-mono text-2xl font-semibold tracking-tight text-white sm:text-3xl">
          From event to analyst screen
        </h2>
        <motion.div
          initial={reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className={`relative mt-10 overflow-hidden ${glass} px-6 py-6 sm:px-8 sm:py-7`}
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(34,211,238,0.1),transparent_55%)]" />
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
                  <div className="flex justify-center py-0.5" aria-hidden>
                    <span className="font-mono text-xs text-cyan-400/45">↓</span>
                  </div>
                ) : null}
              </li>
            ))}
          </ol>
          <p className="relative mt-4 border-t border-cyan-500/20 pt-4 text-center text-[11px] leading-relaxed text-white/55 sm:text-xs">
            Async processing keeps fraud and pricing decoupled from the UI thread—dashboards re-query
            REST when cohorts change, not when every Kafka partition ticks.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function DistributedTransactionWorkflowSection({ reduceMotion }: { reduceMotion: boolean }) {
  const workflowPoints = [
    "Transaction events publish to Kafka topics; Spring Boot microservices consume them asynchronously for fraud monitoring, repricing, account-activity rollups, and downstream ops signals.",
    "Ingestion validates schemas before large financial datasets land in PostgreSQL; Spring Data JPA projections and tuned queries back lean REST contracts the dashboards call on demand.",
    "Operational views stay read-heavy—API efficiency mattered as much as React rendering: pagination, selective fields, and stable list keys kept p95 predictable while fan-out grew.",
    "The UI stayed honest to distributed timing—loading skeletons, batched refetch, and guarded cutovers when services split so analysts never stared at blank chrome during Kafka or DB pressure.",
  ] as const;

  return (
    <section className="border-t border-white/[0.06] px-6 py-14 sm:py-20">
      <div className="mx-auto max-w-2xl">
        <Kicker>Backend &amp; data platforms</Kicker>
        <h2 className="mt-4 font-mono text-2xl font-semibold tracking-tight text-white sm:text-3xl">
          Distributed Transaction &amp; Data Workflow
        </h2>
        <motion.div
          initial={reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: 0.04 }}
          className={`relative mt-10 overflow-hidden ${glass} p-6 sm:p-8`}
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_0%,rgba(167,139,250,0.08),transparent_50%)]" />
          <ul className="relative space-y-4 text-left text-[11px] leading-relaxed text-white/78 sm:text-sm sm:leading-relaxed">
            {workflowPoints.map((line) => (
              <li key={line} className="flex gap-3">
                <span className="mt-0.5 shrink-0 font-mono text-cyan-400/45">·</span>
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}

/** Five beats; copy stays one short line each for scanning. */
const FLOW_STEPS = [
  { title: "User", hint: "Analyst or ops opens the cohort they own." },
  { title: "Filter", hint: "Time window + segment narrow millions of rows." },
  { title: "Explore", hint: "KPIs, volume, and exception trend move together." },
  { title: "Drill-down", hint: "Row opens fee / APR / billing detail in-panel." },
  { title: "Insight", hint: "Decision stays tied to the same slice—no tab hop." },
] as const;

function InteractionFlow({ reduceMotion }: { reduceMotion: boolean }) {
  return (
    <section className="border-t border-white/[0.06] px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <Kicker>How people moved through it</Kicker>
        <h2 className="mt-4 font-mono text-2xl font-semibold tracking-tight text-white sm:text-3xl">
          User → filter → explore → drill-down → insight
        </h2>
        <ul className="mt-4 max-w-3xl list-none space-y-1.5 text-sm leading-snug text-white/78 sm:text-[15px]">
          <li>Pick cohort and dates; charts and tables refetch together against the same REST snapshot.</li>
          <li>Scan KPIs and volume before touching individual product lines.</li>
          <li>Open a row—pricing or billing detail renders beside the grid, same screen.</li>
        </ul>
        <div className="mt-12">
          {/* Mobile: vertical rail */}
          <div className="mx-auto flex max-w-md flex-col gap-0 md:hidden">
            {FLOW_STEPS.map((step, i) => (
              <div key={step.title} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-cyan-400/40 bg-gradient-to-br from-emerald-500/30 to-cyan-600/25 font-mono text-xs font-semibold text-cyan-50 shadow-[0_0_20px_-4px_rgba(34,211,238,0.45)] ring-1 ring-amber-300/25">
                    {i + 1}
                  </div>
                  {i < FLOW_STEPS.length - 1 && (
                    <div className="my-1 min-h-[1.25rem] w-px flex-1 bg-gradient-to-b from-cyan-400/60 via-violet-400/50 to-amber-400/50" />
                  )}
                </div>
                <motion.div
                  initial={reduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: -8 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                  className="pb-6 pt-1"
                >
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/85">
                    {step.title}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-white/75">{step.hint}</p>
                </motion.div>
              </div>
            ))}
          </div>
          {/* Desktop: horizontal */}
          <div className="mx-auto hidden max-w-5xl grid-cols-5 gap-3 px-2 md:grid md:gap-4">
            {FLOW_STEPS.map((step, i) => (
              <motion.div
                key={step.title}
                initial={reduceMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-5%" }}
                transition={{ delay: i * 0.06, duration: 0.4 }}
                className="flex flex-col items-center text-center"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full border border-cyan-400/40 bg-gradient-to-br from-emerald-500/30 to-cyan-600/25 font-mono text-xs font-semibold text-cyan-50 shadow-[0_0_20px_-4px_rgba(34,211,238,0.45)] ring-1 ring-amber-300/25">
                  {i + 1}
                </div>
                <p className="mt-3 font-mono text-[10px] uppercase leading-snug tracking-[0.12em] text-white/85 sm:text-[11px]">
                  {step.title}
                </p>
                <p className="mt-2 text-[10px] leading-snug text-white/72 md:text-[11px]">{step.hint}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function DataSimplification({ reduceMotion }: { reduceMotion: boolean }) {
  return (
    <section className="border-t border-white/[0.06] px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <Kicker>Raw data → usable UI</Kicker>
        <h2 className="mt-4 font-mono text-2xl font-semibold tracking-tight text-white sm:text-3xl">
          Less load on working memory
        </h2>
        <ul className="mt-4 max-w-3xl list-none space-y-2 text-sm leading-relaxed text-white/78 sm:text-[15px]">
          <li className="flex gap-2">
            <span className="text-cyan-300/80">·</span>
            Card and transaction feeds are wide; pricing tables and billing runs do not match row for
            row. I pushed the first screen to a small set of dimensions people actually sort on.
          </li>
          <li className="flex gap-2">
            <span className="text-cyan-300/80">·</span>
            Signals that block money movement—APR bands, fee version skew, assess retries—surface
            before every ledger column does.
          </li>
        </ul>
        <p className="mt-3 max-w-3xl border-l-2 border-cyan-500/40 pl-4 text-sm leading-relaxed text-white/78 sm:text-[15px]">
          <span className="font-medium text-white">Read left vs right:</span> left is how the data
          often arrived—overlapping extracts and mismatched keys before ingestion hardened. Right is
          the same facts shaped as dashboard primitives so the eye finds the exception first.
        </p>
        <div className="mt-12 grid gap-8 lg:grid-cols-2 lg:items-stretch lg:gap-12">
          <motion.div
            initial={reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={`rounded-2xl border border-rose-400/30 bg-gradient-to-b from-rose-950/50 via-slate-950/80 to-black/90 p-6 shadow-[0_0_48px_-16px_rgba(251,113,133,0.25),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-xl sm:p-8`}
          >
            <p className="font-mono text-[10px] uppercase tracking-wider text-rose-200/85">
              Before · fragmented inputs
            </p>
            <h3 className="mt-2 text-sm font-semibold tracking-tight text-white sm:text-base">
              Same portfolio, three different grains
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-white/80 sm:text-sm">
              Customer attributes, posted transactions, and pricing rule outputs each lived in their
              own path. The gap was not missing fields—it was{" "}
              <span className="font-medium text-white">no join key people agreed on in the UI</span>,
              so every review started with spreadsheet cleanup.
            </p>

            <p className="mt-5 font-mono text-[10px] uppercase tracking-wider text-rose-200/70">
              Example · three sources, one cohort
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {["Acct_attrs_Q4.csv", "Stmt_lines_dump.csv", "PricingRules_v3.xlsx"].map((name, i) => (
                <span
                  key={name}
                  className={`rounded-md border px-2 py-1 font-mono text-[9px] ${
                    i === 0
                      ? "border-rose-400/35 bg-rose-950/50 text-rose-100/90"
                      : i === 1
                        ? "border-amber-400/35 bg-amber-950/45 text-amber-100/90"
                        : "border-violet-400/35 bg-violet-950/45 text-violet-100/90"
                  }`}
                >
                  {name}
                </span>
              ))}
            </div>

            <div className="mt-4 overflow-hidden rounded-lg border border-rose-500/25 bg-black/55">
              <div className="border-b border-white/10 bg-rose-950/40 px-2 py-1.5 font-mono text-[9px] text-rose-100/80">
                Snippet (illustrative) — same accounts, keys and units disagree
              </div>
              <div className="max-h-[11rem] overflow-x-auto overflow-y-auto">
                <table className="min-w-[280px] w-full border-collapse text-left font-mono text-[9px] sm:text-[10px]">
                  <thead>
                    <tr className="border-b border-white/10 bg-white/[0.04] text-white/65">
                      <th className="px-2 py-1.5 font-normal">acct_ref</th>
                      <th className="px-2 py-1.5 font-normal">apr_bps</th>
                      <th className="px-2 py-1.5 font-normal">APR_pct</th>
                      <th className="px-2 py-1.5 font-normal">fee_cd</th>
                      <th className="px-2 py-1.5 font-normal">fee$</th>
                    </tr>
                  </thead>
                  <tbody className="text-white/72">
                    <tr className="border-b border-white/[0.06]">
                      <td className="px-2 py-1">…7124</td>
                      <td className="px-2 py-1">1899</td>
                      <td className="px-2 py-1 text-amber-200/90">—</td>
                      <td className="px-2 py-1">CA_ADV</td>
                      <td className="px-2 py-1 text-rose-300/90">ERR</td>
                    </tr>
                    <tr className="border-b border-white/[0.06]">
                      <td className="px-2 py-1">…9041</td>
                      <td className="px-2 py-1 text-rose-200/80">MISS</td>
                      <td className="px-2 py-1">0.1899</td>
                      <td className="px-2 py-1">LATE</td>
                      <td className="px-2 py-1">40</td>
                    </tr>
                    <tr className="border-b border-white/[0.06]">
                      <td className="px-2 py-1">…4410</td>
                      <td className="px-2 py-1">0</td>
                      <td className="px-2 py-1">0.00</td>
                      <td className="px-2 py-1">BT0</td>
                      <td className="px-2 py-1">—</td>
                    </tr>
                    <tr>
                      <td className="px-2 py-1 text-white/45" colSpan={5}>
                        + 41 more columns hidden in scroll…
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <ul className="mt-4 space-y-2 text-xs leading-relaxed text-white/80">
              <li className="flex gap-2">
                <span className="text-rose-300/90">·</span>
                <span>
                  <span className="font-medium text-white">Same field, two encodings</span> — basis
                  points in one file, decimal APR in another.
                </span>
              </li>
              <li className="flex gap-2">
                <span className="text-rose-300/90">·</span>
                <span>
                  <span className="font-medium text-white">Fee codes vs posted amounts</span> — you
                  need both, but not in the first grid people scan.
                </span>
              </li>
              <li className="flex gap-2">
                <span className="text-rose-300/90">·</span>
                <span>
                  <span className="font-medium text-white">No in-place drill</span> — deeper reads
                  opened a new export and dropped the cohort filter.
                </span>
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="flex flex-col justify-center gap-4"
          >
            <div className="rounded-2xl border border-cyan-400/30 bg-gradient-to-br from-cyan-950/55 via-slate-950/70 to-black/70 p-5 shadow-[0_0_40px_-14px_rgba(34,211,238,0.25),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-xl">
              <p className="font-mono text-[10px] uppercase tracking-wider text-cyan-200/85">
                After · same facts, product-shaped layout
              </p>
              <p className="mb-3 mt-2 text-xs leading-relaxed text-white/82">
                KPIs, the volume strip, and the exception line reuse one set of filters. Product rows
                carry the narrative that used to sit in email after someone re-exported a pivot.
              </p>
              <div className="flex h-28 items-end gap-2">
                {[55, 72, 48, 80].map((h, i) => (
                  <motion.div
                    key={i}
                    className={`w-6 rounded-t ${BAR_TINTS[i % BAR_TINTS.length]}`}
                    initial={reduceMotion ? { height: h } : { height: 10 }}
                    whileInView={{ height: h }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 400, damping: 24, delay: 0.15 + i * 0.05 }}
                  />
                ))}
              </div>
              <p className="mt-4 font-mono text-[10px] uppercase tracking-wider text-emerald-200/80">
                Same dataset · prioritized dimensions
              </p>
            </div>
            <div className="rounded-2xl border border-amber-400/35 bg-gradient-to-br from-amber-950/50 via-orange-950/35 to-black/70 p-5 shadow-[0_0_44px_-14px_rgba(251,191,36,0.35),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-xl">
              <p className="font-mono text-xs uppercase tracking-wider text-amber-200/90">
                First screen discipline
              </p>
              <p className="mt-2 text-sm text-white/80">
                I hid the wide ledger behind row drill-down. The opening view answers what changed in
                pricing or billing for the cohort you already filtered—not every column at once.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

const PERF_ROW_STYLES = [
  {
    shell:
      "border-cyan-400/35 bg-gradient-to-br from-cyan-500/[0.12] via-zinc-950/60 to-black/80 shadow-[0_0_48px_-18px_rgba(34,211,238,0.3)]",
    beforeBar: "from-orange-500 via-rose-400 to-amber-300 shadow-[0_0_18px_rgba(251,113,133,0.45)]",
    afterBar: "from-cyan-400 via-emerald-400 to-teal-300 shadow-[0_0_20px_rgba(45,212,191,0.5)]",
    dot: "bg-gradient-to-br from-cyan-300 to-emerald-400 shadow-[0_0_10px_rgba(34,211,238,0.7)]",
  },
  {
    shell:
      "border-violet-400/35 bg-gradient-to-br from-violet-500/[0.14] via-zinc-950/60 to-fuchsia-950/30 shadow-[0_0_48px_-18px_rgba(167,139,250,0.32)]",
    beforeBar: "from-amber-500 via-orange-400 to-red-400 shadow-[0_0_18px_rgba(251,146,60,0.45)]",
    afterBar: "from-violet-400 via-fuchsia-400 to-pink-300 shadow-[0_0_20px_rgba(232,121,249,0.45)]",
    dot: "bg-gradient-to-br from-violet-300 to-fuchsia-500 shadow-[0_0_10px_rgba(192,132,252,0.65)]",
  },
  {
    shell:
      "border-amber-400/35 bg-gradient-to-br from-amber-500/[0.12] via-zinc-950/60 to-rose-950/25 shadow-[0_0_48px_-18px_rgba(251,191,36,0.28)]",
    beforeBar: "from-rose-500 via-amber-500 to-yellow-400 shadow-[0_0_18px_rgba(251,191,36,0.4)]",
    afterBar: "from-amber-300 via-lime-300 to-emerald-300 shadow-[0_0_20px_rgba(190,242,100,0.45)]",
    dot: "bg-gradient-to-br from-amber-300 to-orange-500 shadow-[0_0_10px_rgba(251,191,36,0.65)]",
  },
] as const;

function PerformanceStrip({ reduceMotion }: { reduceMotion: boolean }) {
  /** Bar widths are relative only — not production measurements. */
  const rows = [
    { label: "Time to usable table", before: 100, after: 56 },
    { label: "Re-render cost on filter change", before: 88, after: 40 },
    { label: "Payload / round-trips per drill", before: 92, after: 48 },
  ];

  return (
    <section className="relative border-t border-white/[0.06] px-6 py-16 sm:py-24">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-64 bg-[radial-gradient(ellipse_80%_80%_at_50%_100%,rgba(34,211,238,0.08),transparent_55%),radial-gradient(ellipse_60%_50%_at_20%_100%,rgba(167,139,250,0.1),transparent_50%),radial-gradient(ellipse_50%_50%_at_85%_100%,rgba(251,191,36,0.08),transparent_50%)]" />
      <div className="relative mx-auto max-w-4xl">
        <Kicker>Engineering</Kicker>
        <h2 className="mt-4 font-mono text-2xl font-semibold tracking-tight text-white sm:text-3xl">
          Performance where it shows
        </h2>
        <ul className="mt-4 max-w-2xl list-none space-y-2 text-sm leading-relaxed text-white/78 sm:text-[15px]">
          <li className="flex gap-2">
            <span className={`mt-0.5 h-2 w-2 shrink-0 rounded-full ${PERF_ROW_STYLES[0]!.dot}`} />
            Monthly and cycle-close pulls are huge; list endpoints were easy to over-fetch. I paired
            slimmer REST DTOs and pagination with Spring Data JPA fetch tuning on the service side so
            Postgres stayed out of N+1 land—first paint stayed honest on the UI.
          </li>
          <li className="flex gap-2">
            <span className={`mt-0.5 h-2 w-2 shrink-0 rounded-full ${PERF_ROW_STYLES[1]!.dot}`} />
            Filter changes were re-rendering whole trees. Memoized chart shells, stable row keys, and
            batched state updates cut jank when people scrubbed cohorts quickly—same cadence Kafka
            consumers were catching up downstream.
          </li>
          <li className="flex gap-2">
            <span className={`mt-0.5 h-2 w-2 shrink-0 rounded-full ${PERF_ROW_STYLES[2]!.dot}`} />
            While services split, Kafka lag and slower nodes surfaced as intermittent delays—I kept
            skeletons, guarded refetch, and empty states explicit so analysts never lost context.
          </li>
        </ul>
        <p className="mt-3 max-w-2xl text-xs leading-relaxed text-white/72">
          Bars below are only a before/after visual — lengths are not logged production numbers.
        </p>
        <div className="mt-10 space-y-6">
          {rows.map((row, i) => {
            const style = PERF_ROW_STYLES[i % PERF_ROW_STYLES.length]!;
            return (
              <motion.div
                key={row.label}
                initial={reduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className={`rounded-2xl border p-5 backdrop-blur-xl sm:p-6 ${style.shell}`}
              >
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <p className="max-w-[11rem] font-mono text-xs uppercase tracking-wider text-white/85">
                    {row.label}
                  </p>
                  <div className="flex flex-1 flex-col gap-3 sm:max-w-md">
                    <div>
                      <div className="mb-1 flex justify-between font-mono text-[10px] text-rose-200/85">
                        <span>Before</span>
                        <span className="text-amber-200/90">Higher</span>
                      </div>
                      <div className="h-2.5 overflow-hidden rounded-full bg-black/50 ring-1 ring-white/10">
                        <motion.div
                          className={`h-full rounded-full bg-gradient-to-r ${style.beforeBar}`}
                          initial={reduceMotion ? { width: `${row.before}%` } : { width: 0 }}
                          whileInView={{ width: `${row.before}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.8, ease: "easeOut" }}
                        />
                      </div>
                    </div>
                    <div>
                      <div className="mb-1 flex justify-between font-mono text-[10px] text-emerald-200/95">
                        <span>After</span>
                        <span className="text-cyan-100/90">Lower</span>
                      </div>
                      <div className="h-2.5 overflow-hidden rounded-full bg-black/50 ring-1 ring-emerald-500/25">
                        <motion.div
                          className={`h-full rounded-full bg-gradient-to-r ${style.afterBar}`}
                          initial={reduceMotion ? { width: `${row.after}%` } : { width: 0 }}
                          whileInView={{ width: `${row.after}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.9, delay: 0.15, ease: "easeOut" }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
        <div className="mx-auto mt-10 flex max-w-2xl flex-wrap justify-center gap-2">
          {[
            { t: "Virtualized lists", c: "border-cyan-400/30 bg-cyan-500/15 text-cyan-100/90" },
            { t: "Memoized charts", c: "border-violet-400/30 bg-violet-500/15 text-violet-100/90" },
            { t: "Lean REST + JPA", c: "border-fuchsia-400/30 bg-fuchsia-500/12 text-fuchsia-100/90" },
            { t: "Kafka-aware UX", c: "border-amber-400/30 bg-amber-500/12 text-amber-100/90" },
          ].map((chip) => (
            <span
              key={chip.t}
              className={`rounded-full border px-3 py-1.5 font-mono text-[10px] font-medium uppercase tracking-wider ${chip.c} shadow-[0_0_24px_-8px_rgba(255,255,255,0.08)]`}
            >
              {chip.t}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

export function JPMorganFinancialDashboardCaseStudy() {
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <div className="relative">
      <section className="relative px-6 pb-12 pt-10 sm:pb-16 sm:pt-14 lg:pt-20">
        <div className="pointer-events-none absolute inset-x-0 top-0 mx-auto h-64 max-w-3xl bg-[radial-gradient(ellipse_at_50%_0%,rgba(34,211,238,0.12),transparent_58%),radial-gradient(ellipse_at_20%_40%,rgba(167,139,250,0.08),transparent_50%)]" />
        <div className="relative mx-auto max-w-4xl text-center">
          <Kicker>JPMorganChase · CCB</Kicker>
          <motion.h1
            initial={reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 font-mono text-[clamp(1.75rem,4.5vw,3rem)] font-semibold leading-[1.1] tracking-tight text-white"
          >
            Credit Card Pricing &amp; Data Platform
          </motion.h1>
          <motion.p
            initial={reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-6 max-w-2xl text-base leading-relaxed sm:text-lg"
          >
            <span className="text-white/88">
              Consumer &amp; Community Banking: analyst and ops dashboards on massive cardholder and
              transaction volumes—pricing, fraud monitoring, and account-activity signals—
            </span>
            <span className="bg-gradient-to-r from-cyan-200/95 via-violet-200/90 to-amber-200/90 bg-clip-text text-transparent">
              powered by Spring Boot microservices, Kafka streams, and PostgreSQL
            </span>
            <span className="text-white/88">
              {" "}
              behind REST APIs. I owned the React experience—filters, drill-downs, and rendering that
              stayed fast while that stack moved from monolith toward distributed services.
            </span>
          </motion.p>
        </div>
      </section>

      <DistributedDataArchitectureFlow reduceMotion={reduceMotion} />
      <DistributedTransactionWorkflowSection reduceMotion={reduceMotion} />

      <InteractiveDashboard reduceMotion={reduceMotion} />
      <InteractionFlow reduceMotion={reduceMotion} />
      <DataSimplification reduceMotion={reduceMotion} />
      <PerformanceStrip reduceMotion={reduceMotion} />

      <footer className="mx-auto max-w-4xl px-6 pb-20 pt-12 text-center sm:pb-24">
        <p className="mx-auto max-w-xl bg-gradient-to-r from-cyan-200/90 via-white/80 to-amber-200/85 bg-clip-text font-mono text-[11px] uppercase leading-relaxed tracking-[0.18em] text-transparent">
          React dashboards · Kafka + Spring services · Postgres-backed REST · performance at financial
          scale
        </p>
      </footer>
    </div>
  );
}
