export default function Hero() {
  return (
    <section className="flex min-h-screen items-center justify-center px-6 pt-24">
      <div className="max-w-4xl text-center">
        <p className="mb-4 text-sm uppercase tracking-[0.2em] text-neutral-400">
          Embedded Systems Engineer
        </p>

        <h1 className="mb-6 text-5xl font-semibold leading-tight md:text-7xl">
          Irene Gil Martin
        </h1>

        <h2 className="mb-6 text-xl text-[#e6c26a] md:text-2xl">
          Hardware &amp; Firmware | Instrumentation &amp; Applied R&amp;D
        </h2>

        <p className="mx-auto max-w-3xl text-base leading-8 text-neutral-400 md:text-lg">
          Embedded electronics engineer specialised in the design and
          development of electronic devices, combining hardware and firmware
          with real-world signal acquisition and system validation.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a
            href="#projects"
            className="rounded-2xl bg-[#e6c26a] px-6 py-3 text-sm font-medium text-black transition hover:bg-[#f0cf7a]"
          >
            View Projects
          </a>

          <a
            href="/docs/20260331_CV_IreneGilMartin.pdf"
            target="_blank"
            rel="noreferrer"
            className="rounded-2xl border border-white/15 px-6 py-3 text-sm font-medium text-white transition hover:border-[#e6c26a] hover:text-[#e6c26a]"
          >
            Download CV
          </a>

          <a
            href="https://www.linkedin.com/in/iirenegm/"
            target="_blank"
            rel="noreferrer"
            className="rounded-2xl border border-white/15 px-6 py-3 text-sm font-medium text-white transition hover:border-[#e6c26a] hover:text-[#e6c26a]"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}