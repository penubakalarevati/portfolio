"use client";

import { Reveal } from "@/components/Reveal";

export function Section({
  id,
  eyebrow,
  title,
  children,
}: {
  id: string;
  eyebrow?: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24">
      <Reveal>
        <div className="mx-auto w-full max-w-5xl px-6 py-16 sm:py-20">
          <div className="space-y-3">
            {eyebrow ? (
              <p className="text-sm tracking-wide text-zinc-500">{eyebrow}</p>
            ) : null}
            <h2 className="text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl">
              {title}
            </h2>
          </div>
          <div className="mt-8">{children}</div>
        </div>
      </Reveal>
    </section>
  );
}

