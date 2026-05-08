import Link from "next/link";
import type { Metadata } from "next";
import { JPMorganFinancialDashboardCaseStudy } from "@/components/case-studies/JPMorganFinancialDashboardCaseStudy";

export const metadata: Metadata = {
  title: "Credit Card Pricing & Data Platform — Revati P",
  description:
    "JPMC CCB: credit pricing & data platform—Kafka event streams, Spring Boot microservices, PostgreSQL + JPA-backed REST, and high-performance React dashboards for analysts.",
};

export default function JPMorganProjectPage() {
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
        <JPMorganFinancialDashboardCaseStudy />
      </main>
    </div>
  );
}
