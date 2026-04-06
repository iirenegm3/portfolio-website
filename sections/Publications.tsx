import SectionCard from "../components/SectionCard";

export default function Publications() {
  return (
    <div className="px-6 py-10">
      <SectionCard id="publications">
        <h3 className="mb-6 text-3xl font-semibold">Publications</h3>

        <p className="mb-10 max-w-3xl leading-7 text-neutral-300">
          Selected peer-reviewed work related to embedded instrumentation,
          non-destructive testing and signal-based material characterization.
        </p>

        <div className="rounded-[24px] border border-white/15 bg-[#161616] p-8">
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.14em] text-[#c58aa5]">
            Peer-Reviewed Publication
          </p>

          <h4 className="mb-3 text-xl font-semibold leading-snug">
            Calibration strategy for a nondestructive wood characterization tool
            using optimized time-of-flight determination and material propagation
            analysis
          </h4>

          <p className="mb-3 text-sm text-neutral-500">
            DOI: 10.1088/1361-6501/adc75c
          </p>

          <p className="mb-6 leading-7 text-neutral-300">
            Publication focused on calibration methodology for a non-destructive
            wood characterization device, including optimized time-of-flight
            estimation and propagation-based material analysis.
          </p>

          <div className="mb-6 flex flex-wrap gap-2">
            {[
              "Non-Destructive Testing",
              "Instrumentation",
              "Time-of-Flight Analysis",
              "Wood Characterization",
              "Signal Processing",
              "Calibration Strategy",
            ].map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/10 px-3 py-1 text-xs text-[#e6c26a]"
              >
                {tag}
              </span>
            ))}
          </div>

          <a
            href="https://doi.org/10.1088/1361-6501/adc75c"
            target="_blank"
            rel="noreferrer"
            className="inline-flex rounded-xl border border-[#e6c26a] px-4 py-2 text-sm text-[#e6c26a] transition hover:bg-[#e6c26a] hover:text-black"
          >
            View Publication
          </a>
        </div>
      </SectionCard>
    </div>
  );
}