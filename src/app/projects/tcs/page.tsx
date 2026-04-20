import Link from "next/link";
import type { Metadata } from "next";
import { TCSInsuranceQuoteCaseStudy } from "@/components/case-studies/TCSInsuranceQuoteCaseStudy";

export const metadata: Metadata = {
  title: "Insurance Quote Experience Platform — Revati P",
  description:
    "USAA insurance quote flows: guided multi-step UX, validation, reusable components, and responsive enterprise frontend work.",
};

export default function TCSProjectPage() {
  return (
    <div className="min-h-full bg-black text-white">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-black/70 backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
          <Link
            href="/projects"
            className="text-sm font-semibold tracking-tight text-white/90 hover:text-white"
          >
            ← Projects
          </Link>
          <Link href="/" className="text-sm text-white/50 hover:text-white/80">
            Home
          </Link>
        </div>
      </header>

      <main className="bg-grid">
        <TCSInsuranceQuoteCaseStudy />
      </main>
    </div>
  );
}
