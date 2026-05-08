import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { SayHi } from "@/components/SayHi";
import { HandwrittenCallout } from "@/components/HandwrittenCallout";
import { SkillsSection } from "@/components/SkillsSection";
import { ExploreProjectsLink } from "@/components/ExploreProjectsLink";

const CONTACT = {
  email: "revatipenubakala1998@gmail.com",
};

export default function Home() {
  return (
    <div className="min-h-full bg-black text-white">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-black/70 backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
          <span className="text-sm font-semibold tracking-tight text-white">
            Revati P
          </span>
        </div>
      </header>

      <main className="bg-grid">
        <div className="mx-auto w-full max-w-6xl px-6 py-14 sm:py-20">
          <section className="min-h-[62vh] pt-6 sm:pt-10">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <Reveal>
                  <h1 className="font-mono text-6xl leading-[0.92] tracking-tight sm:text-7xl lg:text-8xl">
                    <span className="block">hi.</span>
                    <span className="block">i&apos;m</span>
                    <span className="block">revati.</span>
                  </h1>
                  <p className="mt-5 max-w-2xl font-mono text-sm leading-snug tracking-tight text-white/75 sm:text-base sm:leading-snug">
                    Full Stack Software Engineer focused on AI-powered applications &amp; distributed systems
                  </p>
                  <p className="mt-5 max-w-2xl text-sm leading-7 text-white/70 sm:text-base">
                    I build end-to-end products: APIs, data layers, and interfaces for AI-driven workflows.
                    I care about reliability, performance, and clear UX from prototype to production.
                  </p>
                </Reveal>

                <Reveal delay={0.06}>
                  <div className="mt-8">
                    <HandwrittenCallout />
                  </div>
                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <SayHi
                      toEmail={CONTACT.email}
                      attention
                      triggerLabel="Say Hi.. 👋"
                      buttonClassName="h-14 px-9 text-lg"
                    />
                  </div>
                </Reveal>

              </div>

              <div className="lg:col-span-5">
                <Reveal delay={0.1}>
                  <div className="relative overflow-hidden rounded-[2.25rem] border border-white/10 bg-white/[0.06] p-3">
                    <div className="relative aspect-square overflow-hidden rounded-[2rem]">
                      <Image src="/profile.png" alt="Revati P" fill className="object-cover" />
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>

            {/* Keep skills under Say Hi, but don't break the hero 2-column layout */}
            <SkillsSection />
          </section>

          <section
            className="mt-24 pb-8 sm:mt-28 sm:pb-12"
            aria-labelledby="projects-heading"
          >
            <Reveal>
              <div className="max-w-3xl">
                <h2
                  id="projects-heading"
                  className="font-mono text-6xl font-semibold leading-[0.95] tracking-tight sm:text-7xl lg:text-8xl"
                >
                  Projects
                </h2>
                <p className="mt-6 max-w-2xl text-base leading-8 text-white/65 sm:text-lg sm:leading-9">
                  I build AI-first interfaces that feel fast and clear: streaming chat,
                  structured outputs, resilient states, and dashboards that highlight
                  signals over noise.
                </p>
                <div className="mt-10">
                  <ExploreProjectsLink />
                </div>
              </div>
            </Reveal>
          </section>

          <section
            id="contact"
            className="mt-40 scroll-mt-24 sm:mt-52 lg:mt-64 xl:mt-72"
          >
            <Reveal>
              <div className="mx-auto max-w-xl text-center">
                <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                  Get in touch
                </h2>
                <p className="mt-3 text-sm leading-7 text-white/60 sm:text-base">
                  For collaborations, roles, or a quick hello — reach out by email.
                </p>
                <div className="mt-8 flex justify-center">
                  <a
                    href={`mailto:${CONTACT.email}`}
                    className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.06] px-5 py-3.5 text-sm text-white/90 shadow-[0_18px_60px_rgba(0,0,0,0.35)] transition-colors hover:bg-white/[0.10]"
                  >
                    <span className="font-mono text-xs uppercase tracking-wider text-white/45">
                      Email
                    </span>
                    <span className="font-medium">{CONTACT.email}</span>
                  </a>
                </div>
              </div>
            </Reveal>
          </section>

          <footer className="mt-24 border-t border-white/10 py-12 text-sm text-white/50 sm:mt-28">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <p>© {new Date().getFullYear()} Revati P</p>
            </div>
          </footer>
        </div>
      </main>
    </div>
  );
}
