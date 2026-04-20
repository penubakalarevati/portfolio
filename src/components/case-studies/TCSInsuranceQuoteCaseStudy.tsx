"use client";

import { useCallback, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { TCSScrollStoryShell } from "@/components/case-studies/TCSScrollStoryShell";

const REF_QUOTE_FLOW =
  "https://www.usaa.com/insurance/pilot-state?bundlingIntent=auto&wa_ref=pub_home_tiles_ins_veh_auto_quote";
const REF_USAA_HOME = "https://www.usaa.com/";

const glass =
  "rounded-2xl border border-white/[0.08] bg-gradient-to-b from-white/[0.06] via-zinc-950/50 to-black/85 shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_28px_80px_-32px_rgba(180,83,9,0.12),0_24px_64px_-28px_rgba(15,23,42,0.9)] backdrop-blur-xl";

const JOURNEY = [
  {
    id: "zip",
    title: "ZIP code entry",
    hint: "Where coverage is priced—starts every bundle path.",
  },
  {
    id: "products",
    title: "Product selection",
    hint: "Auto, home, renters—stack what applies before questions unlock.",
  },
  {
    id: "questions",
    title: "Quote questions",
    hint: "Follow-up fields driven by rules; layout stays on-rails.",
  },
  {
    id: "continue",
    title: "Continue / next step",
    hint: "Primary action only arms when the slice is valid—no mystery submits.",
  },
] as const;

type ProductId = "auto" | "home" | "renters";

function Eyebrow({ children, className = "" }: { children: string; className?: string }) {
  return (
    <p
      className={`bg-gradient-to-r from-amber-200/95 via-amber-100/90 to-sky-200/85 bg-clip-text font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-transparent ${className}`}
    >
      {children}
    </p>
  );
}

function JourneyRail({
  active,
  onSelect,
  reduceMotion,
}: {
  active: number;
  onSelect: (i: number) => void;
  reduceMotion: boolean;
}) {
  return (
    <div className="relative">
      <div className="pointer-events-none absolute left-[1.15rem] top-8 bottom-8 w-px bg-gradient-to-b from-amber-400/40 via-white/10 to-sky-500/30" />
      <ol className="relative space-y-4 sm:space-y-5">
        {JOURNEY.map((step, i) => {
          const on = i === active;
          return (
            <li key={step.id}>
              <button
                type="button"
                onClick={() => onSelect(i)}
                className="group flex w-full gap-4 rounded-2xl border border-transparent py-2 text-left transition-colors hover:border-white/[0.06] hover:bg-white/[0.03] sm:gap-5 sm:py-2.5"
              >
                <span
                  className={`relative mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border font-mono text-xs font-semibold transition-colors ${
                    on
                      ? "border-amber-400/50 bg-amber-500/20 text-amber-50 shadow-[0_0_24px_-8px_rgba(251,191,36,0.45)]"
                      : "border-white/10 bg-white/[0.04] text-sky-200/70 group-hover:border-amber-400/35 group-hover:text-amber-50/90"
                  }`}
                >
                  {i + 1}
                  {on && !reduceMotion ? (
                    <motion.span
                      layoutId="journeyPulse"
                      className="absolute inset-0 rounded-full border border-amber-300/40"
                      initial={{ opacity: 0.6, scale: 1 }}
                      animate={{ opacity: 0, scale: 1.35 }}
                      transition={{ duration: 1.6, repeat: Infinity, ease: "easeOut" }}
                    />
                  ) : null}
                </span>
                <span className="min-w-0 flex-1">
                  <span
                    className={`block font-mono text-sm font-semibold tracking-tight transition-colors ${
                      on ? "text-white" : "text-slate-200/90 group-hover:text-white"
                    }`}
                  >
                    {step.title}
                  </span>
                  <span className="mt-1 block text-xs leading-relaxed text-sky-100/72 group-hover:text-sky-100/85">
                    {step.hint}
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

function QuotePreview({
  zip,
  setZip,
  products,
  toggleProduct,
  zipError,
  setZipError,
  canContinue,
  onContinue,
  activeJourneyStep,
  reduceMotion,
}: {
  zip: string;
  setZip: (v: string) => void;
  products: Record<ProductId, boolean>;
  toggleProduct: (p: ProductId) => void;
  zipError: boolean;
  setZipError: (v: boolean) => void;
  canContinue: boolean;
  onContinue: () => void;
  activeJourneyStep: number;
  reduceMotion: boolean;
}) {
  const productMeta: { id: ProductId; label: string; sub: string }[] = [
    { id: "auto", label: "Auto", sub: "Vehicles & drivers" },
    { id: "home", label: "Home", sub: "Property coverages" },
    { id: "renters", label: "Renters", sub: "Contents & liability" },
  ];

  return (
    <div className={`relative overflow-hidden ${glass} border-amber-400/15 p-5 sm:p-7`}>
      <div className="pointer-events-none absolute -right-16 top-0 h-56 w-56 rounded-full bg-amber-500/10 blur-3xl" />
      <div className="pointer-events-none absolute -left-10 bottom-0 h-48 w-48 rounded-full bg-sky-500/10 blur-3xl" />

      <div className="relative flex flex-col gap-6">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/[0.07] pb-5">
          <div>
            <Eyebrow>Guided surface · excerpt</Eyebrow>
            <p className="mt-2 max-w-md font-mono text-lg font-semibold tracking-tight text-white sm:text-xl">
              Quote intake slice
            </p>
            <p className="mt-2 max-w-sm text-xs leading-relaxed text-sky-100/80 sm:text-sm">
              Mock layout—same primitives I used on the flow: ZIP, bundle cards, gated continue.
            </p>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-amber-400/25 bg-black/50 px-3 py-1.5 font-mono text-[10px] font-medium uppercase tracking-wider text-amber-100/90">
            <span className={`h-1.5 w-1.5 rounded-full ${canContinue ? "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" : "bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.55)]"}`} />
            {canContinue ? "Ready" : "Needs input"}
          </div>
        </div>

        <motion.div
          animate={
            reduceMotion
              ? undefined
              : {
                  boxShadow:
                    activeJourneyStep === 0 ? "0 0 0 1px rgba(251,191,36,0.35)" : "0 0 0 1px rgba(255,255,255,0.06)",
                }
          }
          className="rounded-xl border border-white/[0.08] bg-black/35 p-4 sm:p-5"
        >
          <label className="block font-mono text-[10px] uppercase tracking-wider text-sky-300/90">
            Where do you need coverage?
          </label>
          <input
            type="text"
            inputMode="numeric"
            autoComplete="postal-code"
            placeholder="ZIP code"
            value={zip}
            onChange={(e) => {
              const v = e.target.value.replace(/\D/g, "").slice(0, 5);
              setZip(v);
              if (zipError && v.length > 0) setZipError(false);
            }}
            onBlur={() => {
              if (zip.length > 0 && zip.length < 5) setZipError(true);
            }}
            className="mt-2 w-full max-w-xs rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2.5 font-mono text-sm text-slate-50 outline-none ring-0 transition-shadow placeholder:text-sky-200/40 focus:border-amber-400/40 focus:shadow-[0_0_24px_-10px_rgba(251,191,36,0.35)]"
          />
          <AnimatePresence>
            {zipError ? (
              <motion.p
                initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                className="mt-2 flex items-center gap-2 text-xs font-medium text-rose-300/95"
              >
                <span className="inline-block h-1 w-1 rounded-full bg-rose-400" />
                Enter a valid 5-digit ZIP to continue.
              </motion.p>
            ) : null}
          </AnimatePresence>
          <p className="mt-2 text-[11px] leading-relaxed text-emerald-100/65">
            Helpers and masks came from the same field primitive everywhere in the quote path.
          </p>
        </motion.div>

        <motion.div
          animate={
            reduceMotion
              ? undefined
              : {
                  boxShadow:
                    activeJourneyStep === 1 ? "0 0 0 1px rgba(56,189,248,0.3)" : "0 0 0 1px rgba(255,255,255,0.06)",
                }
          }
          className="rounded-xl border border-white/[0.08] bg-black/30 p-4 sm:p-5"
        >
          <p className="font-mono text-[10px] uppercase tracking-wider text-amber-200/85">What do you want to quote?</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {productMeta.map((p) => {
              const on = products[p.id];
              return (
                <motion.button
                  key={p.id}
                  type="button"
                  onClick={() => toggleProduct(p.id)}
                  whileTap={reduceMotion ? undefined : { scale: 0.98 }}
                  className={`rounded-xl border px-4 py-4 text-left transition-colors ${
                    on
                      ? "border-amber-400/45 bg-gradient-to-br from-amber-500/20 via-amber-950/20 to-black/60 shadow-[0_0_28px_-12px_rgba(251,191,36,0.35)]"
                      : "border-white/10 bg-white/[0.03] hover:border-sky-400/30 hover:bg-sky-950/20"
                  }`}
                >
                  <span className="flex items-center justify-between gap-2">
                    <span className="font-mono text-sm font-semibold text-white">{p.label}</span>
                    <span
                      className={`h-2 w-2 rounded-full ${on ? "bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.7)]" : "bg-white/20"}`}
                    />
                  </span>
                  <span className={`mt-1 block text-[11px] ${on ? "text-amber-100/75" : "text-sky-100/65"}`}>{p.sub}</span>
                </motion.button>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          animate={
            reduceMotion
              ? undefined
              : {
                  boxShadow:
                    activeJourneyStep === 2 ? "0 0 0 1px rgba(148,163,184,0.35)" : "0 0 0 1px rgba(255,255,255,0.06)",
                }
          }
          className="rounded-xl border border-dashed border-white/15 bg-white/[0.02] p-4 sm:p-5"
        >
          <p className="font-mono text-[10px] uppercase tracking-wider text-violet-200/85">Question stack</p>
          <p className="mt-2 text-sm leading-relaxed text-slate-200/88">
            Dynamic fields slot here—wording, order, and visibility follow API payloads; the shell stays
            identical across bundles.
          </p>
          <div className="mt-4 space-y-2">
            <div className="h-2 w-[80%] max-w-md rounded bg-white/[0.08]" />
            <div className="h-2 w-[60%] max-w-sm rounded bg-white/[0.06]" />
            <div className="h-2 w-[40%] max-w-xs rounded bg-white/[0.05]" />
          </div>
        </motion.div>

        <motion.div
          animate={
            reduceMotion
              ? undefined
              : {
                  boxShadow:
                    activeJourneyStep === 3 ? "0 0 0 1px rgba(52,211,153,0.28)" : "0 0 0 1px rgba(255,255,255,0.06)",
                }
          }
          className="flex flex-col gap-3 rounded-xl border border-white/[0.08] bg-black/40 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5"
        >
          <p className="text-xs leading-relaxed text-emerald-100/75 sm:max-w-xs">
            Continue stays disabled until ZIP validates and at least one bundle is selected—mirrors how
            the production gate behaved.
          </p>
          <motion.button
            type="button"
            disabled={!canContinue}
            onClick={onContinue}
            whileHover={reduceMotion || !canContinue ? undefined : { scale: 1.02 }}
            whileTap={reduceMotion || !canContinue ? undefined : { scale: 0.98 }}
            className={`shrink-0 rounded-full px-6 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider transition-shadow ${
              canContinue
                ? "bg-gradient-to-r from-amber-500/90 to-amber-600/90 text-black shadow-[0_0_32px_-8px_rgba(251,191,36,0.55)]"
                : "cursor-not-allowed border border-white/15 bg-white/[0.06] text-slate-400"
            }`}
          >
            Continue
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}

export function TCSInsuranceQuoteCaseStudy() {
  const reduceMotion = useReducedMotion() ?? false;
  const [journeyStep, setJourneyStep] = useState(0);
  const [zip, setZip] = useState("");
  const [products, setProducts] = useState<Record<ProductId, boolean>>({
    auto: false,
    home: false,
    renters: false,
  });
  const [zipError, setZipError] = useState(false);

  const zipValid = zip.length === 5;
  const anyProduct = products.auto || products.home || products.renters;
  const canContinue = zipValid && anyProduct;

  const toggleProduct = useCallback((p: ProductId) => {
    setProducts((prev) => ({ ...prev, [p]: !prev[p] }));
  }, []);

  const handleContinue = useCallback(() => {
    if (!zipValid) {
      setZipError(true);
      setJourneyStep(0);
      return;
    }
    if (!anyProduct) {
      setJourneyStep(1);
      return;
    }
    setZipError(false);
    setJourneyStep((s) => Math.min(s + 1, JOURNEY.length - 1));
  }, [anyProduct, zipValid]);

  return (
    <TCSScrollStoryShell reduceMotion={reduceMotion}>
      <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_42%_at_15%_-5%,rgba(251,191,36,0.11),transparent_55%),radial-gradient(ellipse_50%_45%_at_95%_10%,rgba(56,189,248,0.1),transparent_50%),radial-gradient(ellipse_60%_50%_at_50%_100%,rgba(15,23,42,0.85),transparent_55%)]" />

      {/* Hero */}
      <section className="relative mx-auto max-w-5xl px-6 pb-16 pt-14 sm:pb-20 sm:pt-20 lg:pt-24">
        <motion.div
          initial={reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <Eyebrow>TCS · enterprise quote UX</Eyebrow>
          <h1 className="mt-6 max-w-4xl font-mono text-[clamp(1.85rem,4.8vw,3.25rem)] font-semibold leading-[1.05] tracking-tight text-white">
            Insurance Quote Experience Platform
          </h1>
          <p className="mx-auto mt-8 max-w-2xl text-base leading-relaxed sm:text-lg sm:leading-relaxed">
            <span className="text-sky-100/88">
              Designed responsive, step-based insurance workflows that simplified form-heavy user journeys
              and{" "}
            </span>
            <span className="text-amber-100/90">improved clarity across quote screens.</span>
          </p>
          <div className="mt-12 flex flex-col gap-3 border-l-2 border-amber-400/50 pl-6 sm:mt-14">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-sky-300/85">
              Client: <span className="text-amber-100/95">USAA</span>
            </p>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-sky-300/85">
              Project area:{" "}
              <span className="text-emerald-100/90">Insurance quote flow (auto / home / renters)</span>
            </p>
          </div>
        </motion.div>
      </section>

      {/* Reference */}
      <section className="relative mx-auto max-w-5xl px-6 pb-20 sm:pb-24">
        <motion.div
          initial={reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.5 }}
          className={`${glass} border-sky-400/20 p-6 sm:flex sm:items-center sm:justify-between sm:gap-10 sm:p-8`}
        >
          <div className="max-w-xl">
            <Eyebrow>Public reference</Eyebrow>
            <p className="mt-3 text-sm leading-relaxed text-sky-100/82">
              Links point to live USAA marketing and quote entry for product context only—not a claim on
              owning the full public site.
            </p>
          </div>
          <div className="mt-6 flex shrink-0 flex-col items-start gap-3 sm:mt-0 sm:items-end">
            <a
              href={REF_QUOTE_FLOW}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-gradient-to-r from-amber-500/25 to-amber-600/15 px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-amber-50 shadow-[0_0_28px_-10px_rgba(251,191,36,0.4)] transition-colors hover:border-amber-300/60 hover:text-white"
            >
              View public reference
              <span aria-hidden>→</span>
            </a>
            <a
              href={REF_USAA_HOME}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[11px] text-cyan-300/95 underline-offset-4 hover:text-cyan-100 hover:underline"
            >
              usaa.com
            </a>
          </div>
        </motion.div>
        <p className="mx-auto mt-5 max-w-2xl text-center text-[11px] leading-relaxed sm:text-left">
          <span className="text-amber-100/70">Reference link provided for product context.</span>{" "}
          <span className="text-sky-100/78">
            My contributions focused on frontend workflows, validation, and reusable UI components within
            the quote experience.
          </span>
        </p>
      </section>

      {/* Journey + preview */}
      <section className="relative border-t border-white/[0.06] px-6 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-2xl text-center">
            <Eyebrow>Journey</Eyebrow>
            <h2 className="mt-4 font-mono text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Guided quote progression
            </h2>
            <p className="mx-auto mt-5 max-w-lg text-sm leading-relaxed text-slate-200/88">
              Four beats the UI had to choreograph—each step reused the same{" "}
              <span className="text-amber-100/85">spacing, motion, and action hierarchy</span> so users never
              had to relearn the surface.
            </p>
          </div>

          <div className="mt-16 grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-16 lg:items-start">
            <JourneyRail active={journeyStep} onSelect={setJourneyStep} reduceMotion={reduceMotion} />
            <QuotePreview
              zip={zip}
              setZip={setZip}
              products={products}
              toggleProduct={toggleProduct}
              zipError={zipError}
              setZipError={setZipError}
              canContinue={canContinue}
              onContinue={handleContinue}
              activeJourneyStep={journeyStep}
              reduceMotion={reduceMotion}
            />
          </div>
        </div>
      </section>

      {/* Validation strip */}
      <section className="relative border-t border-white/[0.06] px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between sm:gap-8">
            <div>
              <Eyebrow>Validation & feedback</Eyebrow>
              <h2 className="mt-3 font-mono text-xl font-semibold tracking-tight text-white sm:text-2xl">
                States the flow had to earn
              </h2>
            </div>
            <p className="max-w-md text-sm text-violet-100/78">
              Inline, immediate, and tied to the same button primitive—no modal detours for routine fixes.
            </p>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {[
              {
                title: "Empty ZIP",
                body: "Continue disabled. Blur or submit surfaces concise helper—field keeps focus for correction.",
                tone: "border-rose-400/25 bg-rose-950/20",
              },
              {
                title: "Bundle chosen",
                body: "Selection card locks in with warm rim + live dot. Other cards stay calm—no layout jump.",
                tone: "border-amber-400/30 bg-amber-950/15",
              },
              {
                title: "Ready gate",
                body: "ZIP valid + ≥1 product → primary action energizes. Still one predictable control at the bottom.",
                tone: "border-emerald-400/25 bg-emerald-950/15",
              },
            ].map((c, i) => (
              <motion.div
                key={c.title}
                initial={reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07, duration: 0.45 }}
                className={`rounded-2xl border p-6 ${glass} ${c.tone}`}
              >
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-amber-50/95">{c.title}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-100/82">{c.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Component atlas */}
      <section className="relative border-t border-white/[0.06] px-6 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <Eyebrow>System surface</Eyebrow>
          <h2 className="mt-4 max-w-xl font-mono text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            Reusable patterns across steps
          </h2>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed">
            <span className="text-sky-100/85">Same atoms everywhere</span>
            <span className="text-slate-200/85">
              —fewer surprises for users, less bespoke CSS for teams shipping adjacent quote branches.
            </span>
          </p>

          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-6 lg:grid-rows-2 lg:gap-5">
            <motion.div
              initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`${glass} flex flex-col justify-between p-6 lg:col-span-2 lg:row-span-2`}
            >
              <p className="font-mono text-[10px] uppercase tracking-wider text-amber-200/90">Step indicator</p>
              <div className="mt-8 space-y-3">
                {[0, 1, 2, 3].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setJourneyStep(n)}
                    className="flex w-full items-center gap-3 rounded-lg text-left transition-colors hover:bg-white/[0.03]"
                  >
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border font-mono text-xs ${
                        n === journeyStep
                          ? "border-amber-400/50 bg-amber-500/20 text-amber-50"
                          : "border-sky-400/25 text-sky-200/75"
                      }`}
                    >
                      {n + 1}
                    </span>
                    <span className="h-px flex-1 bg-gradient-to-r from-white/15 to-transparent" />
                  </button>
                ))}
              </div>
              <p className="mt-8 text-xs leading-relaxed text-emerald-100/72">
                Progress readout stayed in the same vertical rhythm as the live flow—tappable in this
                portfolio demo to scrub context.
              </p>
            </motion.div>

            {[
              { label: "Input field", span: "lg:col-span-2", body: "Masked ZIP, shared focus + error styles." },
              { label: "Selection card", span: "lg:col-span-2", body: "Radio/stack behaviors with one card shell." },
              { label: "Action button", span: "lg:col-span-2", body: "Single primary treatment; disabled read." },
              { label: "Feedback message", span: "lg:col-span-4", body: "Inline helpers + validation text slotted under fields." },
            ].map((b, i) => (
              <motion.div
                key={b.label}
                initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.05 + i * 0.04 }}
                className={`${glass} flex flex-col justify-between p-6 ${b.span}`}
              >
                <p className="font-mono text-[10px] uppercase tracking-wider text-amber-200/90">{b.label}</p>
                <p className="mt-6 text-sm leading-relaxed text-sky-100/80">{b.body}</p>
                <div className="mt-8 h-16 rounded-lg border border-white/[0.06] bg-gradient-to-br from-white/[0.05] to-transparent" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Consistency strip */}
      <section className="relative border-t border-white/[0.06] px-6 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <Eyebrow>Delivery</Eyebrow>
          <h2 className="mt-4 font-mono text-xl font-semibold tracking-tight text-white sm:text-2xl">
            What stayed consistent
          </h2>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                t: "Responsive interaction",
                d: "Breakpoints reused the same stacking rules—cards first, actions anchored, no orphaned CTAs.",
              },
              {
                t: "Reusable UI patterns",
                d: "Field + card + CTA triads copied across auto, home, and renters without forked layouts.",
              },
              {
                t: "Clearer validation",
                d: "Errors surfaced next to the offending control with copy that matched API reasons.",
              },
              {
                t: "Cross-step UI",
                d: "Typography, spacing, and motion matched from ZIP through follow-ups so the journey felt one product.",
              },
            ].map((x, i) => (
              <motion.div
                key={x.t}
                initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className={`${glass} border-white/[0.06] p-5 sm:p-6`}
              >
                <div className="mb-4 h-0.5 w-8 rounded-full bg-gradient-to-r from-amber-300/80 to-sky-400/60" />
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-amber-50/95">{x.t}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-100/82">{x.d}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <footer className="relative mx-auto max-w-4xl px-6 pb-20 pt-10 text-center sm:pb-24">
        <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-amber-400/50 to-transparent" />
        <div className="pointer-events-none mx-auto mb-6 h-12 max-w-lg bg-[radial-gradient(ellipse_at_50%_0%,rgba(251,191,36,0.2),transparent_70%)]" />
        <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-2 font-mono text-[10px] font-medium uppercase tracking-[0.16em] sm:text-[11px] sm:tracking-[0.18em]">
          {[
            { t: "Guided workflows", c: "text-sky-200/95" },
            { t: "Form UX", c: "text-amber-100/95" },
            { t: "Validation", c: "text-rose-200/90" },
            { t: "Reusable components", c: "text-violet-200/92" },
            { t: "API-driven UI", c: "text-emerald-200/90" },
          ].map((item, i) => (
            <span key={item.t} className="flex items-center gap-2">
              {i > 0 ? <span className="text-white/25" aria-hidden>·</span> : null}
              <span className={item.c}>{item.t}</span>
            </span>
          ))}
        </div>
        <p className="mx-auto mt-5 max-w-xl bg-gradient-to-r from-sky-100/90 via-white/88 to-amber-100/88 bg-clip-text font-mono text-[10px] uppercase leading-relaxed tracking-[0.2em] text-transparent sm:text-[11px]">
          Enterprise quote surfaces · responsive steps · clear progression
        </p>
      </footer>
    </div>
    </TCSScrollStoryShell>
  );
}
