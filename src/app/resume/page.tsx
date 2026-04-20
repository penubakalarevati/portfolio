import Link from "next/link";

export const metadata = {
  title: "Resume — Revati P",
};

export default function ResumePage() {
  return (
    <div className="min-h-full bg-black text-white">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-black/70 backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/" className="text-sm font-semibold tracking-tight text-white">
            ← Home
          </Link>
          <div className="text-sm text-white/70">Resume</div>
          <a
            href="/Revati_P_Resume.pdf"
            className="rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-sm font-medium text-white hover:bg-white/[0.10]"
          >
            Download PDF
          </a>
        </div>
      </header>

      <main className="bg-grid">
        <div className="mx-auto w-full max-w-6xl px-6 py-14">
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            Resume
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-7 text-white/70">
            Replace the file at <span className="font-medium text-white">public/Revati_P_Resume.pdf</span>{" "}
            with your real resume to update this page.
          </p>

          <div className="mt-10 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.06]">
            <iframe
              title="Resume PDF"
              src="/Revati_P_Resume.pdf"
              className="h-[78vh] w-full bg-black"
            />
          </div>
        </div>
      </main>
    </div>
  );
}

