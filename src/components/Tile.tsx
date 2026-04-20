"use client";

import Link from "next/link";
import { motion } from "framer-motion";

type TileProps = {
  title: string;
  subtitle?: string;
  href?: string;
  className?: string;
  children?: React.ReactNode;
};

export function Tile({ title, subtitle, href, className, children }: TileProps) {
  const inner = (
    <motion.div
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.99 }}
      transition={{ duration: 0.18, ease: "easeOut" }}
      className={[
        "group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.06] p-6",
        "shadow-[0_1px_0_rgba(255,255,255,0.08)_inset]",
        className ?? "",
      ].join(" ")}
    >
      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
        <div className="absolute -inset-40 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.20),transparent_55%)]" />
      </div>

      <div className="relative">
        <p className="text-lg font-semibold tracking-tight text-white">{title}</p>
        {subtitle ? (
          <p className="mt-2 text-sm leading-6 text-white/70">{subtitle}</p>
        ) : null}
        {children ? <div className="mt-4">{children}</div> : null}
      </div>
    </motion.div>
  );

  if (!href) return inner;
  return (
    <Link href={href} className="block focus:outline-none">
      {inner}
    </Link>
  );
}

