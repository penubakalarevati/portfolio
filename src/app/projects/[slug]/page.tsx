import type { ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getProjectBySlug, PROJECTS } from "@/content/projects";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  /* Dedicated interactive case study routes */
  return PROJECTS.filter(
    (p) =>
      p.slug !== "amazon" &&
      p.slug !== "jp-morgan" &&
      p.slug !== "mphasis" &&
      p.slug !== "tcs" &&
      p.slug !== "university",
  ).map((p) => ({
    slug: p.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project — Revati P" };
  return {
    title: `${project.title} — Revati P`,
    description: project.problem.slice(0, 155),
  };
}

function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-white/45">
      {children}
    </h2>
  );
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <div className="min-h-full bg-black text-white">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-black/70 backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/projects" className="text-sm font-semibold tracking-tight text-white/90 hover:text-white">
            ← Projects
          </Link>
          <Link href="/" className="text-sm text-white/50 hover:text-white/80">
            Home
          </Link>
        </div>
      </header>

      <main className="bg-grid">
        <article className="mx-auto w-full max-w-3xl px-6 py-14 sm:py-20">
          <p className="font-mono text-xs uppercase tracking-widest text-white/40">{project.company}</p>
          <h1 className="mt-3 font-mono text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-[2.5rem] lg:leading-[1.12]">
            {project.title}
          </h1>

          <div className="mt-14 space-y-14 sm:mt-16 sm:space-y-16">
            <section>
              <SectionLabel>Problem</SectionLabel>
              <p className="mt-4 text-base leading-8 text-white/70 sm:text-lg sm:leading-9">
                {project.problem}
              </p>
            </section>

            <section>
              <SectionLabel>What I built</SectionLabel>
              <ul className="mt-4 list-none space-y-3 text-base leading-8 text-white/70 sm:text-lg sm:leading-9">
                {project.solution.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-white/35" aria-hidden />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <SectionLabel>Impact</SectionLabel>
              <ul className="mt-4 list-none space-y-3 text-base leading-8 text-white/70 sm:text-lg sm:leading-9">
                {project.impact.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-white/35" aria-hidden />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <SectionLabel>Skills used</SectionLabel>
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-xs text-white/75"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </article>
      </main>
    </div>
  );
}
