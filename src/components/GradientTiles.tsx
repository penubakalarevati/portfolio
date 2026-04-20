"use client";

import Image from "next/image";
import { motion } from "framer-motion";

type SmallTile = {
  label: string;
  className: string;
};

const SMALL: SmallTile[] = [
  { label: "Systems", className: "from-fuchsia-500/30 via-sky-500/20 to-emerald-500/20" },
  { label: "Motion", className: "from-rose-500/30 via-purple-500/20 to-sky-500/20" },
  { label: "Dashboards", className: "from-amber-500/25 via-fuchsia-500/15 to-sky-500/20" },
  { label: "Chat UI", className: "from-emerald-500/25 via-cyan-500/15 to-purple-500/25" },
  { label: "RAG", className: "from-sky-500/25 via-indigo-500/15 to-fuchsia-500/25" },
  { label: "UX", className: "from-pink-500/25 via-orange-500/10 to-emerald-500/20" },
  { label: "Perf", className: "from-teal-500/25 via-sky-500/15 to-violet-500/25" },
  { label: "AI", className: "from-indigo-500/25 via-fuchsia-500/15 to-amber-500/20" },
];

export function GradientTiles() {
  return (
    <div className="grid grid-cols-12 gap-3">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="col-span-12 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.06]"
      >
        <div className="relative h-64 w-full">
          <Image
            src="/landing/mosaic.svg"
            alt="Creative mosaic"
            fill
            className="object-cover opacity-90"
            priority
          />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.20),transparent_55%)]" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/60" />
          <div className="absolute bottom-5 left-6 right-6">
            <p className="text-sm text-white/70">Creative surface</p>
            <p className="mt-1 text-lg font-semibold tracking-tight text-white">
              Vibrant tiles — replace with your own work
            </p>
          </div>
        </div>
      </motion.div>

      {SMALL.map((t) => (
        <motion.div
          key={t.label}
          whileHover={{ y: -2 }}
          transition={{ duration: 0.18, ease: "easeOut" }}
          className={[
            "col-span-6 sm:col-span-4 lg:col-span-3",
            "overflow-hidden rounded-3xl border border-white/10 bg-white/[0.06]",
          ].join(" ")}
        >
          <div className={"relative h-24 bg-gradient-to-br " + t.className}>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(255,255,255,0.22),transparent_55%)]" />
            <div className="absolute bottom-4 left-5">
              <p className="text-sm font-semibold text-white">{t.label}</p>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

