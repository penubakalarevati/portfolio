import Link from "next/link";
import type { Metadata } from "next";
import { MphasisConversationalBankingCaseStudy } from "@/components/case-studies/MphasisConversationalBankingCaseStudy";

export const metadata: Metadata = {
  title: "Conversational Banking Interface — Revati P",
  description:
    "Mphasis: chat and voice banking flows—intent-led automation, dynamic responses, and reusable conversational UI.",
};

export default function MphasisProjectPage() {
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
        <MphasisConversationalBankingCaseStudy />
      </main>
    </div>
  );
}
