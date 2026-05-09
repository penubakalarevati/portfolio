/**
 * Short Web Audio “car crash” — crunch + low boom (no external assets).
 * Safe to call from scroll-driven timing; may be silent if autoplay blocks until a gesture.
 */
export function playTcsCarCollisionSound() {
  try {
    const Ctx =
      window.AudioContext ||
      (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctx) return;

    const ctx = new Ctx();
    if (ctx.state === "suspended") void ctx.resume();
    const t0 = ctx.currentTime;

    const n = Math.floor(ctx.sampleRate * 0.16);
    const buf = ctx.createBuffer(1, n, ctx.sampleRate);
    const ch = buf.getChannelData(0);
    for (let i = 0; i < n; i++) {
      const e = 1 - i / n;
      ch[i] = (Math.random() * 2 - 1) * (0.55 + 0.45 * e * e);
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buf;
    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.setValueAtTime(5200, t0);
    bp.frequency.exponentialRampToValueAtTime(700, t0 + 0.11);
    bp.Q.setValueAtTime(2.8, t0);
    const gN = ctx.createGain();
    gN.gain.setValueAtTime(0, t0);
    gN.gain.linearRampToValueAtTime(0.62, t0 + 0.004);
    gN.gain.exponentialRampToValueAtTime(0.0008, t0 + 0.15);
    noise.connect(bp);
    bp.connect(gN);
    gN.connect(ctx.destination);
    noise.start(t0);
    noise.stop(t0 + 0.17);

    const boom = ctx.createOscillator();
    boom.type = "sine";
    boom.frequency.setValueAtTime(95, t0);
    boom.frequency.exponentialRampToValueAtTime(32, t0 + 0.22);
    const gB = ctx.createGain();
    gB.gain.setValueAtTime(0, t0);
    gB.gain.linearRampToValueAtTime(0.58, t0 + 0.005);
    gB.gain.exponentialRampToValueAtTime(0.0008, t0 + 0.32);
    boom.connect(gB);
    gB.connect(ctx.destination);
    boom.start(t0);
    boom.stop(t0 + 0.34);

    const scrape = ctx.createOscillator();
    scrape.type = "sawtooth";
    scrape.frequency.setValueAtTime(180, t0 + 0.012);
    scrape.frequency.linearRampToValueAtTime(70, t0 + 0.09);
    const gS = ctx.createGain();
    gS.gain.setValueAtTime(0, t0 + 0.01);
    gS.gain.linearRampToValueAtTime(0.08, t0 + 0.014);
    gS.gain.exponentialRampToValueAtTime(0.0008, t0 + 0.1);
    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.setValueAtTime(2200, t0);
    lp.frequency.exponentialRampToValueAtTime(400, t0 + 0.1);
    scrape.connect(lp);
    lp.connect(gS);
    gS.connect(ctx.destination);
    scrape.start(t0 + 0.01);
    scrape.stop(t0 + 0.12);

    window.setTimeout(() => {
      try {
        ctx.close();
      } catch {
        /* ignore */
      }
    }, 500);
  } catch {
    /* ignore */
  }
}
