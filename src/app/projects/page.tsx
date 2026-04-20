import Link from "next/link";
import type { Metadata } from "next";
import { projectsSortedForIndex } from "@/content/projects";

export const metadata: Metadata = {
  title: "Projects — Revati P",
  description:
    "Selected work across conversational AI, security insights, data dashboards, and scalable UI systems.",
};

export default function ProjectsPage() {
  const list = projectsSortedForIndex();

  return (
    <div className="min-h-full bg-black text-white">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-black/70 backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/" className="text-sm font-semibold tracking-tight text-white hover:text-white/90">
            ← Home
          </Link>
          <span className="text-sm text-white/50">Projects</span>
        </div>
      </header>

      <main className="bg-grid">
        <div className="mx-auto w-full max-w-3xl px-6 py-14 sm:py-20">
          <h1 className="font-mono text-5xl font-semibold leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
            Projects
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-white/65 sm:text-lg sm:leading-9">
            Work spanning AI-first interfaces, dashboards, enterprise UI systems, and structured
            presentation of model-driven output.
          </p>

          <ul className="mt-16 space-y-12 sm:mt-20 sm:space-y-16">
            {list.map((project) => (
              <li key={project.slug}>
                <Link
                  href={`/projects/${project.slug}`}
                  className="group block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white/30"
                >
                  {project.featured ? (
                    <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-amber-200/80">
                      Featured — {project.company}
                    </p>
                  ) : (
                    <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-white/40">
                      {project.company}
                    </p>
                  )}
                  <h2
                    className={`mt-2 font-mono font-semibold tracking-tight text-white transition-opacity group-hover:opacity-85 ${
                      project.featured
                        ? "text-2xl sm:text-3xl lg:text-4xl"
                        : "text-xl sm:text-2xl lg:text-3xl"
                    }`}
                  >
                    {project.title}
                  </h2>
                  <p className="mt-3 max-w-2xl text-sm leading-7 text-white/55 sm:text-base sm:leading-8">
                    {project.problem.length > 180
                      ? `${project.problem.slice(0, 177).trim()}…`
                      : project.problem}
                  </p>
                  <span className="mt-4 inline-block font-mono text-lg text-white/80 underline-offset-4 group-hover:underline sm:text-xl">
                    Read case study →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </main>
    </div>
  );
}
