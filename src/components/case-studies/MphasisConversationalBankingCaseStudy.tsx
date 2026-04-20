"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const glass =
  "rounded-[1.75rem] border border-white/[0.08] bg-gradient-to-b from-white/[0.07] via-zinc-950/40 to-black/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_32px_96px_-40px_rgba(99,102,241,0.35),0_24px_64px_-32px_rgba(0,0,0,0.85)] backdrop-blur-2xl";

const CHIPS = ["Savings", "Checking", "Recent transactions", "Report card issue"] as const;

const CHIP_STYLES = [
  "border-emerald-400/45 bg-gradient-to-r from-emerald-500/30 to-teal-500/25 text-emerald-50 shadow-[0_0_28px_-8px_rgba(52,211,153,0.55)] hover:shadow-[0_0_36px_-6px_rgba(52,211,153,0.7)]",
  "border-sky-400/45 bg-gradient-to-r from-sky-500/30 to-cyan-500/25 text-sky-50 shadow-[0_0_28px_-8px_rgba(56,189,248,0.5)] hover:shadow-[0_0_36px_-6px_rgba(56,189,248,0.65)]",
  "border-violet-400/45 bg-gradient-to-r from-violet-500/35 to-fuchsia-500/25 text-violet-50 shadow-[0_0_28px_-8px_rgba(167,139,250,0.5)] hover:shadow-[0_0_36px_-6px_rgba(192,132,252,0.65)]",
  "border-rose-400/45 bg-gradient-to-r from-rose-500/30 to-orange-500/25 text-rose-50 shadow-[0_0_28px_-8px_rgba(251,113,133,0.45)] hover:shadow-[0_0_36px_-6px_rgba(251,113,133,0.6)]",
] as const;

type BotTone = "mint" | "lavender" | "ocean" | "sun";

const BOT_TONE_CLASS: Record<
  BotTone,
  string
> = {
  mint: "border-emerald-400/40 bg-gradient-to-br from-emerald-500/25 via-teal-950/50 to-zinc-950/90 text-emerald-50/95 shadow-[0_12px_40px_-16px_rgba(52,211,153,0.45)] ring-1 ring-emerald-300/20",
  lavender:
    "border-violet-400/45 bg-gradient-to-br from-violet-500/28 via-purple-950/55 to-zinc-950/90 text-violet-50/95 shadow-[0_12px_40px_-16px_rgba(167,139,250,0.45)] ring-1 ring-violet-300/25",
  ocean:
    "border-cyan-400/45 bg-gradient-to-br from-cyan-500/25 via-sky-950/50 to-zinc-950/90 text-cyan-50/95 shadow-[0_12px_40px_-16px_rgba(34,211,238,0.4)] ring-1 ring-cyan-300/20",
  sun: "border-amber-400/45 bg-gradient-to-br from-amber-500/25 via-orange-950/45 to-zinc-950/90 text-amber-50/95 shadow-[0_12px_40px_-16px_rgba(251,191,36,0.4)] ring-1 ring-amber-300/25",
};

type VoiceState = "idle" | "listening" | "processing";

type ChatPhase =
  | "m1"
  | "m2"
  | "voice_listen"
  | "user1"
  | "m3"
  | "m4"
  | "chips";

/** Each step and how long to wait on that step before advancing. */
const TIMELINE: { phase: ChatPhase; dwellMs: number }[] = [
  { phase: "m1", dwellMs: 720 },
  { phase: "m2", dwellMs: 980 },
  { phase: "voice_listen", dwellMs: 820 },
  { phase: "user1", dwellMs: 1050 },
  { phase: "m3", dwellMs: 880 },
  { phase: "m4", dwellMs: 1050 },
  { phase: "chips", dwellMs: 0 },
];

function MicIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12 14a3 3 0 0 0 3-3V6a3 3 0 1 0-6 0v5a3 3 0 0 0 3 3Z"
        className="stroke-current"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M19 11a7 7 0 0 1-14 0M12 18v3"
        className="stroke-current"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function VoiceDock({
  state,
  reduceMotion,
}: {
  state: VoiceState;
  reduceMotion: boolean;
}) {
  const label =
    state === "listening" ? "Listening…" : state === "processing" ? "Processing…" : "Voice ready";

  return (
    <div className="relative overflow-hidden border-t border-white/10 bg-gradient-to-t from-fuchsia-950/40 via-indigo-950/55 to-cyan-950/30 px-4 pb-4 pt-3">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent"
        aria-hidden
      />
      <div className="pointer-events-none absolute -right-6 bottom-0 h-24 w-24 rounded-full bg-fuchsia-500/20 blur-2xl" />
      <div className="pointer-events-none absolute -left-4 top-0 h-20 w-20 rounded-full bg-cyan-400/15 blur-2xl" />
      <div className="relative flex items-center justify-between gap-3">
        <div className="min-w-0 flex-1">
          <p className="truncate bg-gradient-to-r from-cyan-200/80 via-fuchsia-200/75 to-amber-200/70 bg-clip-text font-mono text-[10px] uppercase tracking-[0.18em] text-transparent">
            Secure session · voice + chat
          </p>
          <p
            className={`mt-0.5 truncate text-xs font-semibold tracking-tight transition-colors duration-500 ${
              state === "listening"
                ? "text-cyan-100"
                : state === "processing"
                  ? "text-amber-100"
                  : "text-emerald-100/90"
            }`}
          >
            {label}
          </p>
        </div>
        <div className="relative flex h-12 w-12 shrink-0 items-center justify-center">
          {state === "listening" && !reduceMotion ? (
            <>
              <motion.span
                className="absolute inset-0 rounded-full bg-gradient-to-br from-cyan-400/40 to-fuchsia-500/35"
                animate={{ scale: [1, 1.5, 1], opacity: [0.65, 0, 0.65] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.span
                className="absolute inset-[-6px] rounded-full border-2 border-cyan-300/40"
                animate={{ scale: [1, 1.4], opacity: [0.7, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeOut" }}
              />
              <motion.span
                className="absolute inset-[-2px] rounded-full border border-fuchsia-400/50"
                animate={{ scale: [1, 1.25], opacity: [0.5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeOut", delay: 0.2 }}
              />
            </>
          ) : null}
          <div
            className={`relative flex h-11 w-11 items-center justify-center rounded-full border-2 transition-all duration-500 ${
              state === "listening"
                ? "border-cyan-300/60 bg-gradient-to-br from-cyan-500/35 to-indigo-600/40 text-cyan-50 shadow-[0_0_32px_-4px_rgba(34,211,238,0.75)]"
                : state === "processing"
                  ? "border-amber-300/55 bg-gradient-to-br from-amber-500/35 to-orange-600/35 text-amber-50 shadow-[0_0_28px_-4px_rgba(251,191,36,0.55)]"
                  : "border-emerald-400/35 bg-gradient-to-br from-emerald-600/25 to-teal-950/50 text-emerald-100 shadow-[0_0_20px_-6px_rgba(52,211,153,0.45)]"
            }`}
          >
            <MicIcon className="h-5 w-5" />
          </div>
        </div>
      </div>
    </div>
  );
}

function BotBubble({
  children,
  reduceMotion,
  tone,
}: {
  children: string;
  reduceMotion: boolean;
  tone: BotTone;
}) {
  return (
    <motion.div
      layout
      initial={reduceMotion ? { opacity: 1, y: 0, filter: "blur(0px)" } : { opacity: 0, y: 14, filter: "blur(6px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      whileHover={reduceMotion ? undefined : { scale: 1.01 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={`max-w-[92%] rounded-2xl rounded-bl-md border px-4 py-3 text-[13px] leading-snug sm:text-sm sm:leading-relaxed ${BOT_TONE_CLASS[tone]}`}
    >
      {children}
    </motion.div>
  );
}

/** Status-bar style: 12h, no leading zero on hour (e.g. 9:41). */
function formatPhoneStatusTime(d: Date): string {
  let h = d.getHours() % 12;
  if (h === 0) h = 12;
  const m = d.getMinutes().toString().padStart(2, "0");
  return `${h}:${m}`;
}

/** For `<time dateTime>` — local minute precision. */
function toDatetimeLocalMinute(d: Date): string {
  const y = d.getFullYear();
  const mo = String(d.getMonth() + 1).padStart(2, "0");
  const da = String(d.getDate()).padStart(2, "0");
  const h = String(d.getHours()).padStart(2, "0");
  const mi = String(d.getMinutes()).padStart(2, "0");
  return `${y}-${mo}-${da}T${h}:${mi}`;
}

function UserBubble({ children, reduceMotion }: { children: string; reduceMotion: boolean }) {
  return (
    <motion.div
      layout
      initial={reduceMotion ? { opacity: 1, y: 0, filter: "blur(0px)" } : { opacity: 0, y: 14, filter: "blur(6px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      whileHover={reduceMotion ? undefined : { scale: 1.02 }}
      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
      className="ml-auto max-w-[90%] rounded-2xl rounded-br-md border-2 border-fuchsia-400/40 bg-gradient-to-br from-pink-500/35 via-fuchsia-600/30 to-indigo-700/35 px-4 py-3 text-[13px] font-medium leading-snug text-white shadow-[0_16px_48px_-14px_rgba(236,72,153,0.5),0_0_40px_-12px_rgba(99,102,241,0.35)] sm:text-sm"
    >
      {children}
    </motion.div>
  );
}

function BankingPhoneMock({ reduceMotion }: { reduceMotion: boolean }) {
  const [phase, setPhase] = useState<ChatPhase>("m1");
  const [cycle, setCycle] = useState(0);
  const [statusClock, setStatusClock] = useState(() => new Date());
  const scrollRef = useRef<HTMLDivElement>(null);

  const voiceState: VoiceState = useMemo(() => {
    if (phase === "voice_listen") return "listening";
    if (phase === "user1" || phase === "m3") return "processing";
    return "idle";
  }, [phase]);

  useEffect(() => {
    setPhase("m1");
    const timers: ReturnType<typeof setTimeout>[] = [];
    let elapsed = 0;

    for (let i = 1; i < TIMELINE.length; i++) {
      elapsed += TIMELINE[i - 1]!.dwellMs;
      const target = TIMELINE[i]!.phase;
      timers.push(
        setTimeout(() => {
          setPhase(target);
        }, elapsed),
      );
    }

    return () => timers.forEach(clearTimeout);
  }, [cycle]);

  useEffect(() => {
    if (phase !== "chips") return;
    const id = setTimeout(() => setCycle((c) => c + 1), 12_000);
    return () => clearTimeout(id);
  }, [phase, cycle]);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTo({ top: el.scrollHeight, behavior: reduceMotion ? "auto" : "smooth" });
  }, [phase, cycle, reduceMotion]);

  /** Real device clock; updates each minute (aligned to wall clock) + when tab becomes visible. */
  useEffect(() => {
    const bump = () => setStatusClock(new Date());
    bump();
    let intervalId: number | undefined;
    const timeoutId = window.setTimeout(() => {
      bump();
      intervalId = window.setInterval(bump, 60_000);
    }, 60_000 - (Date.now() % 60_000));
    const onVis = () => {
      if (document.visibilityState === "visible") bump();
    };
    document.addEventListener("visibilitychange", onVis);
    return () => {
      window.clearTimeout(timeoutId);
      if (intervalId !== undefined) window.clearInterval(intervalId);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  const showM1 = phase === "m1" || phase === "m2" || phase === "voice_listen" || phase === "user1" || phase === "m3" || phase === "m4" || phase === "chips";
  const showM2 = phase === "m2" || phase === "voice_listen" || phase === "user1" || phase === "m3" || phase === "m4" || phase === "chips";
  const showUser = phase === "user1" || phase === "m3" || phase === "m4" || phase === "chips";
  const showM3 = phase === "m3" || phase === "m4" || phase === "chips";
  const showM4 = phase === "m4" || phase === "chips";
  const showChips = phase === "chips";

  return (
    <motion.div
      className="relative rounded-[2.85rem] p-[3px] shadow-[0_0_0_1px_rgba(255,255,255,0.06)_inset,0_32px_100px_-28px_rgba(236,72,153,0.35),0_40px_120px_-36px_rgba(34,211,238,0.25),0_24px_80px_-24px_rgba(251,191,36,0.15)]"
      style={{
        background:
          "linear-gradient(135deg, rgba(34,211,238,0.85) 0%, rgba(192,132,252,0.9) 42%, rgba(251,113,133,0.75) 72%, rgba(251,191,36,0.65) 100%)",
      }}
      whileHover={reduceMotion ? undefined : { scale: 1.015 }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
    >
      <div className="pointer-events-none absolute inset-0 rounded-[2.85rem] bg-[conic-gradient(from_180deg_at_50%_50%,transparent_0deg,rgba(255,255,255,0.08)_64deg,transparent_120deg)] opacity-60" />
      <div className="relative flex flex-col overflow-hidden rounded-[2.7rem] bg-gradient-to-b from-slate-950 via-indigo-950/95 to-zinc-950 ring-1 ring-white/10">
        {/* status */}
        <div className="relative flex items-center justify-center px-6 pb-2 pt-4">
          <time
            dateTime={toDatetimeLocalMinute(statusClock)}
            className="absolute left-6 top-1/2 -translate-y-1/2 bg-gradient-to-r from-cyan-200 to-emerald-200 bg-clip-text font-mono text-[10px] font-semibold tabular-nums tracking-[0.12em] text-transparent"
            suppressHydrationWarning
          >
            {formatPhoneStatusTime(statusClock)}
          </time>
          <div className="h-6 w-[min(32%,88px)] rounded-full bg-gradient-to-r from-zinc-800 via-zinc-900 to-black ring-1 ring-fuchsia-400/35 shadow-[0_0_20px_-6px_rgba(232,121,249,0.35)]" />
          <div className="absolute right-6 top-1/2 flex -translate-y-1/2 items-center gap-1">
            <span className="h-1 w-1 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
            <span className="h-1 w-1 rounded-full bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.8)]" />
            <span className="h-1 w-1 rounded-full bg-rose-400 shadow-[0_0_8px_rgba(251,113,133,0.75)]" />
          </div>
        </div>
        <div className="border-b border-white/10 bg-gradient-to-r from-cyan-500/10 via-transparent to-fuchsia-500/10 px-6 pb-3">
          <p className="text-center font-mono text-[11px] font-semibold uppercase tracking-[0.16em]">
            <span className="bg-gradient-to-r from-cyan-200 via-white to-fuchsia-200 bg-clip-text text-transparent">
              Private banking · assistant
            </span>
          </p>
        </div>

        {/* messages */}
        <div className="relative min-h-[min(58vh,28rem)] flex-1 overflow-hidden">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_90%_60%_at_20%_0%,rgba(34,211,238,0.18),transparent_50%),radial-gradient(ellipse_70%_50%_at_100%_30%,rgba(192,132,252,0.2),transparent_52%),radial-gradient(ellipse_60%_40%_at_50%_100%,rgba(251,113,133,0.12),transparent_50%)]" />
          <div className="pointer-events-none absolute inset-0 opacity-[0.15] bg-[linear-gradient(105deg,transparent_0%,rgba(255,255,255,0.04)_45%,transparent_90%)]" />
          <div ref={scrollRef} className="relative h-full overflow-y-auto px-4 py-5 sm:px-5">
            <div key={cycle} className="flex min-h-full flex-col gap-3.5 pb-2">
              <AnimatePresence initial={false} mode="popLayout">
                {showM1 ? (
                  <BotBubble key="m1" tone="mint" reduceMotion={reduceMotion}>
                    Hi there 👋
                  </BotBubble>
                ) : null}
                {showM2 ? (
                  <BotBubble key="m2" tone="lavender" reduceMotion={reduceMotion}>
                    How can I help you today?
                  </BotBubble>
                ) : null}
                {showUser ? (
                  <UserBubble key="u1" reduceMotion={reduceMotion}>
                    I want to check my account balance
                  </UserBubble>
                ) : null}
                {showM3 ? (
                  <BotBubble key="m3" tone="ocean" reduceMotion={reduceMotion}>
                    Sure — I can help with that.
                  </BotBubble>
                ) : null}
                {showM4 ? (
                  <BotBubble key="m4" tone="sun" reduceMotion={reduceMotion}>
                    Would you like savings or checking?
                  </BotBubble>
                ) : null}
                {showChips ? (
                  <motion.div
                    key="chips"
                    initial={reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="mt-2 flex flex-wrap gap-2.5"
                  >
                    {CHIPS.map((label, i) => (
                      <motion.button
                        key={label}
                        type="button"
                        initial={reduceMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.92 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: reduceMotion ? 0 : 0.06 + i * 0.07, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        whileHover={reduceMotion ? undefined : { scale: 1.05, y: -2 }}
                        whileTap={reduceMotion ? undefined : { scale: 0.97 }}
                        className={`rounded-full border-2 px-3.5 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider backdrop-blur-sm transition-colors ${CHIP_STYLES[i]!}`}
                      >
                        {label}
                      </motion.button>
                    ))}
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
          </div>
        </div>

        <VoiceDock state={voiceState} reduceMotion={reduceMotion} />
      </div>
    </motion.div>
  );
}

function SupportingCard({
  title,
  body,
  accent,
  delay,
  reduceMotion,
}: {
  title: string;
  body: string;
  accent: "indigo" | "violet" | "coral";
  delay: number;
  reduceMotion: boolean;
}) {
  const ring =
    accent === "indigo"
      ? "shadow-[0_0_48px_-20px_rgba(99,102,241,0.35)]"
      : accent === "violet"
        ? "shadow-[0_0_48px_-20px_rgba(167,139,250,0.32)]"
        : "shadow-[0_0_48px_-20px_rgba(251,113,133,0.28)]";
  const border =
    accent === "indigo"
      ? "border-indigo-400/30"
      : accent === "violet"
        ? "border-violet-400/30"
        : "border-rose-400/30";
  const wash =
    accent === "indigo"
      ? "from-indigo-500/[0.08] via-transparent to-transparent"
      : accent === "violet"
        ? "from-violet-500/[0.1] via-transparent to-fuchsia-500/[0.06]"
        : "from-rose-500/[0.1] via-transparent to-amber-500/[0.06]";

  return (
    <motion.div
      initial={reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8%" }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`${glass} ${ring} relative flex flex-col overflow-hidden border ${border} p-6 sm:p-7`}
    >
      <div className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${wash} opacity-90`} />
      <div className="relative z-[1] mb-4 h-px w-12 rounded-full bg-gradient-to-r from-white/60 via-cyan-200/40 to-transparent" />
      <h3 className="relative z-[1] font-mono text-sm font-semibold tracking-tight text-white sm:text-base">{title}</h3>
      <p className="relative z-[1] mt-3 text-sm leading-relaxed text-white/62">{body}</p>
    </motion.div>
  );
}

export function MphasisConversationalBankingCaseStudy() {
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <div className="relative overflow-hidden">
      {/* distinct wash from Amazon cyan / JP teal */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_45%_at_70%_-10%,rgba(79,70,229,0.22),transparent_50%),radial-gradient(ellipse_55%_45%_at_15%_85%,rgba(236,72,153,0.12),transparent_48%),radial-gradient(ellipse_50%_40%_at_10%_90%,rgba(30,27,75,0.45),transparent_45%),radial-gradient(ellipse_40%_35%_at_90%_60%,rgba(34,211,238,0.1),transparent_50%)]" />

      <section className="relative mx-auto max-w-6xl px-6 pb-10 pt-12 sm:pb-14 sm:pt-16 lg:pt-20">
        <motion.p
          initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-indigo-200/70"
        >
          Mphasis
        </motion.p>
        <motion.h1
          initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 max-w-2xl bg-gradient-to-br from-white via-cyan-100/95 to-fuchsia-200/90 bg-clip-text font-mono text-3xl font-semibold leading-[1.08] tracking-tight text-transparent sm:text-4xl lg:text-[2.65rem]"
        >
          Conversational banking interface
        </motion.h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/58 sm:text-base">
          Chat and voice paths for authenticated retail flows—intent-led, minimal chrome, built for
          completion instead of screen-hopping.
        </p>
      </section>

      {/* two-column hero */}
      <section className="relative mx-auto grid max-w-6xl gap-12 px-6 pb-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-center lg:gap-16 lg:pb-24">
        <motion.div
          initial={reduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-[1.75rem] border border-cyan-400/30 bg-gradient-to-br from-cyan-500/[0.1] via-zinc-950/85 to-fuchsia-950/45 p-7 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_32px_96px_-36px_rgba(34,211,238,0.2),0_24px_80px_-32px_rgba(167,139,250,0.2)] backdrop-blur-2xl sm:p-9"
        >
          <p className="bg-gradient-to-r from-cyan-200/70 to-fuchsia-200/70 bg-clip-text font-mono text-[10px] uppercase tracking-[0.2em] text-transparent">
            What I worked on
          </p>
          <h2 className="mt-4 font-mono text-xl font-semibold tracking-tight text-white sm:text-2xl">
            Automated service flows in natural language
          </h2>
          <ul className="mt-6 space-y-4 text-sm leading-relaxed text-white/65 sm:text-[15px]">
            <li className="flex gap-3">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-br from-cyan-300 to-teal-500 shadow-[0_0_10px_rgba(34,211,238,0.7)]" />
              Guided customers through balance and servicing tasks without traditional nested menus.
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-br from-fuchsia-300 to-violet-600 shadow-[0_0_10px_rgba(192,132,252,0.65)]" />
              Paired typed chat with a voice layer—states for listen, transcribe, and confirm—so the
              same flow worked hands-free.
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-br from-amber-300 to-orange-500 shadow-[0_0_10px_rgba(251,191,36,0.6)]" />
              Shipped reusable message shells, quick-reply chips, and resilient loading for delayed
              banking responses.
            </li>
          </ul>
        </motion.div>

        <motion.div
          initial={reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-8%" }}
          transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-[360px] lg:mx-0 lg:max-w-[380px] lg:justify-self-end"
        >
          <div className="pointer-events-none absolute -inset-8 rounded-[3.25rem] bg-[radial-gradient(circle_at_30%_20%,rgba(34,211,238,0.35),transparent_55%),radial-gradient(circle_at_80%_70%,rgba(232,121,249,0.38),transparent_50%),radial-gradient(circle_at_50%_100%,rgba(251,191,36,0.22),transparent_45%)] blur-2xl" />
          <div className="pointer-events-none absolute -inset-3 rounded-[3rem] border border-cyan-400/20 shadow-[0_0_60px_-12px_rgba(34,211,238,0.25)]" />
          <div className="relative rounded-[3rem] border border-white/10 bg-gradient-to-br from-cyan-500/[0.08] via-fuchsia-500/[0.06] to-amber-500/[0.07] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-sm sm:p-6">
            <BankingPhoneMock reduceMotion={reduceMotion} />
          </div>
          <p className="mt-5 text-center font-mono text-[10px] uppercase tracking-[0.2em] lg:text-left">
            <span className="bg-gradient-to-r from-cyan-300/80 via-fuchsia-300/75 to-amber-300/70 bg-clip-text text-transparent">
              Simulated transcript · loops for demo
            </span>
          </p>
        </motion.div>
      </section>

      <section className="relative border-t border-white/[0.06] px-6 py-14 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <p className="text-center font-mono text-[10px] uppercase tracking-[0.22em] text-white/40">
            System surface
          </p>
          <h2 className="mx-auto mt-3 max-w-xl text-center font-mono text-lg font-semibold tracking-tight text-white sm:text-xl">
            Built for banking operations
          </h2>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            <SupportingCard
              title="Intent-based interaction flows"
              body="Flows were modeled around customer intents—balance, transfers, card controls—so the UI could branch without exposing every legacy screen."
              accent="indigo"
              delay={0}
              reduceMotion={reduceMotion}
            />
            <SupportingCard
              title="Dynamic response handling"
              body="Components adapted to backend outcomes: confirmations, soft failures, and retry paths stayed inside the thread instead of throwing users to errors pages."
              accent="violet"
              delay={0.06}
              reduceMotion={reduceMotion}
            />
            <SupportingCard
              title="Reusable conversational UI components"
              body="Message frames, composer affordances, and chip groups were standardized so new intents shipped as configuration plus content, not one-off screens."
              accent="coral"
              delay={0.12}
              reduceMotion={reduceMotion}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
