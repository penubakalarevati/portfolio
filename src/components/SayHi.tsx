"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ConfettiBurst } from "@/components/ConfettiBurst";

function playCelebrationSound() {
  try {
    const AudioCtx =
      (window as any).AudioContext || (window as any).webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.12, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.55);
    gain.connect(ctx.destination);

    const osc = ctx.createOscillator();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(880, now + 0.08);
    osc.frequency.exponentialRampToValueAtTime(620, now + 0.22);
    osc.frequency.exponentialRampToValueAtTime(980, now + 0.38);
    osc.connect(gain);
    osc.start(now);
    osc.stop(now + 0.55);

    // Close to free resources.
    osc.onended = () => {
      try {
        ctx.close();
      } catch {}
    };
  } catch {
    // no-op: audio is best-effort
  }
}

function buildMailto({
  to,
  subject,
  body,
}: {
  to: string;
  subject: string;
  body: string;
}) {
  const params = new URLSearchParams();
  params.set("subject", subject);
  params.set("body", body);
  return `mailto:${encodeURIComponent(to)}?${params.toString()}`;
}

export function SayHi({
  toEmail,
  triggerLabel = "Say Hi",
  buttonClassName,
  attention = false,
}: {
  toEmail: string;
  triggerLabel?: string;
  buttonClassName?: string;
  attention?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);
  const [confetti, setConfetti] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const reducedMotion = useReducedMotion();

  const mailtoHref = useMemo(() => {
    const subject = "Hello — from your portfolio";
    const body =
      message.trim().length > 0
        ? message.trim()
        : "Hi Revati — I found your portfolio and would love to connect.";
    return buildMailto({ to: toEmail, subject, body });
  }, [message, toEmail]);

  useEffect(() => {
    if (!open) return;
    const t = window.setTimeout(() => textareaRef.current?.focus(), 60);
    return () => window.clearTimeout(t);
  }, [open]);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    if (open) window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  function onSend() {
    setSent(true);
    setConfetti(true);
    playCelebrationSound();
    window.setTimeout(() => setConfetti(false), 2600);

    // Open the user's mail client with the composed message.
    // This is the simplest "connect" flow without needing a backend.
    window.setTimeout(() => {
      window.location.href = mailtoHref;
    }, 650);
  }

  function openPanel() {
    setSent(false);
    setConfetti(false);
    setMessage("");
    setOpen(true);
  }

  return (
    <>
      <motion.button
        onClick={openPanel}
        className={[
          "inline-flex items-center justify-center rounded-full border border-white/15 bg-white/[0.06] font-medium text-white hover:bg-white/[0.10]",
          "h-11 px-5 text-sm",
          buttonClassName ?? "",
        ].join(" ")}
        animate={
          attention && !open && !reducedMotion
            ? {
                x: [0, 8, -6, 10, -4, 0],
                y: [0, -6, 4, -8, 5, 0],
                rotate: [0, -1.2, 1.1, -1.4, 0.8, 0],
              }
            : undefined
        }
        transition={
          attention && !open && !reducedMotion
            ? {
                duration: 0.85,
                repeat: Infinity,
                repeatDelay: 1.1,
                ease: "easeInOut",
              }
            : undefined
        }
      >
        → {triggerLabel}
      </motion.button>

      <AnimatePresence>
        {open ? (
          <motion.div
            className="fixed inset-0 z-[60] flex items-end justify-center p-4 sm:items-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <button
              aria-label="Close"
              className="absolute inset-0 bg-black/70"
              onClick={() => setOpen(false)}
            />

            <motion.div
              role="dialog"
              aria-modal="true"
              className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-white/10 bg-black/80 shadow-2xl backdrop-blur"
              initial={{ y: 16, opacity: 0, scale: 0.98 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 16, opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
            >
              <ConfettiBurst active={confetti} />

              <div className="relative p-6 sm:p-7">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-lg font-semibold tracking-tight text-white">
                      Say hi
                    </p>
                    <p className="mt-1 text-sm leading-6 text-white/70">
                      Send a message to connect. It’ll open your email client with a
                      pre-filled note.
                    </p>
                  </div>
                  <button
                    onClick={() => setOpen(false)}
                    className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-xs text-white hover:bg-white/[0.10]"
                  >
                    esc
                  </button>
                </div>

                <div className="mt-5">
                  <textarea
                    ref={textareaRef}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Type your message…"
                    className="h-36 w-full resize-none rounded-2xl border border-white/10 bg-black/40 p-4 text-sm leading-6 text-white outline-none placeholder:text-white/40 focus:border-white/20"
                  />
                </div>

                <div className="mt-4 flex items-center justify-between gap-3">
                  <button
                    onClick={() => setOpen(false)}
                    className="rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-sm text-white hover:bg-white/[0.10]"
                  >
                    ← go back
                  </button>
                  <button
                    onClick={onSend}
                    className="rounded-full bg-white px-5 py-2 text-sm font-medium text-black hover:bg-white/90"
                  >
                    send
                  </button>
                </div>

                <AnimatePresence>
                  {sent ? (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      className="mt-4 rounded-2xl border border-white/10 bg-white/[0.06] p-4 text-sm text-white/80"
                    >
                      Message ready — opening your email client now.
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}

