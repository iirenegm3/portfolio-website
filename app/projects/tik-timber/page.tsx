import Image from "next/image";
import Link from "next/link";

export default function TikTimberProjectPage() {
  return (
    <main className="min-h-screen bg-black px-6 py-24 text-white">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/"
          className="mb-8 inline-flex text-sm text-[#c58aa5] transition hover:text-[#e6c26a]"
        >
          ← Back to home
        </Link>

        <div className="mb-10">
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.14em] text-[#c58aa5]">
            Featured Project
          </p>

          <h1 className="max-w-5xl text-4xl font-semibold leading-tight md:text-5xl">
            Portable Embedded System for Non-Destructive Evaluation of Structural Timber
          </h1>

          <p className="mt-6 max-w-4xl text-lg leading-8 text-neutral-300">
            End-to-end development of a portable embedded instrumentation device
            for acoustic inspection of structural timber, integrating custom
            electronics, embedded firmware, signal processing, graphical user
            interface, 3D integration and experimental validation.
          </p>
        </div>

    <div className="mb-12 grid gap-4 md:grid-cols-[1fr_1fr_0.8fr]">

        <div className="relative h-[320px] overflow-hidden rounded-[24px] border border-white/15 bg-[#161616]">
            <Image
            src="/projects/timber-device/featured.png"
            alt="Device overview"
            fill
            className="object-contain p-3"
            />
        </div>

        <div className="relative h-[320px] overflow-hidden rounded-[24px] border border-white/15 bg-[#161616]">
            <Image
            src="/projects/timber-device/AssemblyTIKTIMBER_V03_Pistol.jpg"
            alt="3D integrated device"
            fill
            className="object-contain p-3"
            />
        </div>

        <div className="flex h-[320px] flex-col gap-4">
            <div className="relative flex-1 overflow-hidden rounded-[20px] border border-white/10 bg-[#161616]">
            <Image
                src="/projects/timber-device/tiktimber_v04_pcb_prints.jpg"
                alt="PCB design"
                fill
                className="object-contain p-2"
            />
            </div>

            <div className="relative flex-1 overflow-hidden rounded-[20px] border border-white/10 bg-[#161616]">
            <Image
                src="/projects/timber-device/memory_graph.jpg"
                alt="Embedded UI"
                fill
                className="object-contain p-2"
            />
            </div>
        </div>

        </div>

        <div className="mb-14 flex flex-wrap gap-2">
          {[
            "Embedded Systems",
            "ESP32",
            "PCB Design",
            "Signal Acquisition",
            "FFT Analysis",
            "Embedded UI",
            "3D Integration",
            "Experimental Validation",
          ].map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-white/10 px-3 py-1 text-xs text-[#e6c26a]"
            >
              {tag}
            </span>
          ))}
        </div>

        <section className="mb-14 grid gap-8 md:grid-cols-2">
          <div className="rounded-[24px] border border-white/15 bg-[#161616] p-8">
            <h2 className="mb-4 text-2xl font-semibold">Overview</h2>
            <p className="leading-7 text-neutral-300">
              This project focused on the development of a portable low-cost
              device for the non-destructive evaluation of structural timber.
              The system was conceived as a complete engineering solution,
              combining custom electronics, embedded processing, signal
              acquisition, interface design and real-world validation.
            </p>
          </div>

          <div className="rounded-[24px] border border-white/15 bg-[#161616] p-8">
            <h2 className="mb-4 text-2xl font-semibold">Engineering Scope</h2>
            <p className="leading-7 text-neutral-300">
              The work covered system architecture, PCB design, firmware
              development on ESP32, signal acquisition, FFT-based analysis,
              graphical interface development, 3D device integration and
              validation under practical testing conditions.
            </p>
          </div>
        </section>

        <section className="mb-14 rounded-[28px] border border-white/15 bg-[#161616] p-8">
          <h2 className="mb-8 text-2xl font-semibold">System Visuals</h2>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="overflow-hidden rounded-[22px] border border-white/10 bg-black/20">
              <div className="relative h-[260px]">
                <Image
                  src="/projects/timber-device/system-diagram.jpg"
                  alt="System architecture diagram"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-5">
                <h3 className="mb-2 text-lg font-semibold">System Architecture</h3>
                <p className="text-sm leading-6 text-neutral-400">
                  Overall embedded system architecture, including sensing,
                  acquisition, processing and device-level integration.
                </p>
              </div>
            </div>

            <div className="overflow-hidden rounded-[22px] border border-white/10 bg-black/20">
              <div className="relative h-[260px]">
                <Image
                  src="/projects/timber-device/tiktimber_v04_pcb_prints.jpg"
                  alt="Custom PCB"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-5">
                <h3 className="mb-2 text-lg font-semibold">Custom PCB</h3>
                <p className="text-sm leading-6 text-neutral-400">
                  Electronic design and integration of the custom board for
                  embedded acoustic instrumentation.
                </p>
              </div>
            </div>

            <div className="overflow-hidden rounded-[22px] border border-white/10 bg-black/20">
              <div className="relative h-[260px]">
                <Image
                  src="/projects/timber-device/TIKTimber_v04_popsocket.jpg"
                  alt="Embedded user interface"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-5">
                <h3 className="mb-2 text-lg font-semibold">Embedded Interface</h3>
                <p className="text-sm leading-6 text-neutral-400">
                  User interface designed for practical device operation and
                  configuration in measurement workflows.
                </p>
              </div>
            </div>

            <div className="overflow-hidden rounded-[22px] border border-white/10 bg-black/20">
              <div className="relative h-[260px]">
                <Image
                  src="/projects/timber-device/AssemblyTIKTIMBER_V03_Pistol.jpg"
                  alt="3D integrated device"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-5">
                <h3 className="mb-2 text-lg font-semibold">3D Integration</h3>
                <p className="text-sm leading-6 text-neutral-400">
                  Mechanical integration and enclosure development for a compact
                  portable system.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-14 rounded-[28px] border border-white/15 bg-[#161616] p-8">
          <h2 className="mb-8 text-2xl font-semibold">Development Highlights</h2>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-[18px] border border-white/10 bg-black/20 p-5">
              <h3 className="mb-2 text-lg font-semibold text-[#e6c26a]">
                Hardware Design
              </h3>
              <p className="leading-7 text-neutral-300">
                Custom electronics and PCB development for embedded acoustic
                measurement and instrumentation.
              </p>
            </div>

            <div className="rounded-[18px] border border-white/10 bg-black/20 p-5">
              <h3 className="mb-2 text-lg font-semibold text-[#e6c26a]">
                Firmware
              </h3>
              <p className="leading-7 text-neutral-300">
                Real-time firmware development for acquisition, control and
                embedded device operation on ESP32.
              </p>
            </div>

            <div className="rounded-[18px] border border-white/10 bg-black/20 p-5">
              <h3 className="mb-2 text-lg font-semibold text-[#e6c26a]">
                Signal Processing
              </h3>
              <p className="leading-7 text-neutral-300">
                FFT-based analysis and signal processing for extracting relevant
                acoustic information from measurements.
              </p>
            </div>

            <div className="rounded-[18px] border border-white/10 bg-black/20 p-5">
              <h3 className="mb-2 text-lg font-semibold text-[#e6c26a]">
                Embedded Interface
              </h3>
              <p className="leading-7 text-neutral-300">
                User interface development to support device configuration and
                field-oriented operation.
              </p>
            </div>

            <div className="rounded-[18px] border border-white/10 bg-black/20 p-5">
              <h3 className="mb-2 text-lg font-semibold text-[#e6c26a]">
                Mechanical Integration
              </h3>
              <p className="leading-7 text-neutral-300">
                3D modelling and device integration for a compact and deployable
                measurement system.
              </p>
            </div>

            <div className="rounded-[18px] border border-white/10 bg-black/20 p-5">
              <h3 className="mb-2 text-lg font-semibold text-[#e6c26a]">
                Experimental Validation
              </h3>
              <p className="leading-7 text-neutral-300">
                Real-world testing on structural timber elements to evaluate the
                system performance and usability.
              </p>
            </div>
          </div>
        </section>

        <section className="mb-14 grid gap-6 md:grid-cols-2">
          <div className="overflow-hidden rounded-[24px] border border-white/15 bg-[#161616]">
            <div className="relative h-[260px]">
              <Image
                src="/projects/timber-device/signal-analysis.png"
                alt="Signal analysis results"
                fill
                className="object-cover"
              />
            </div>
            <div className="p-6">
              <h2 className="mb-3 text-xl font-semibold">Signal Analysis</h2>
              <p className="leading-7 text-neutral-300">
                Processing and visual analysis of measured acoustic responses,
                including spectral interpretation and feature extraction.
              </p>
            </div>
          </div>

          <div className="overflow-hidden rounded-[24px] border border-white/15 bg-[#161616]">
            <div className="relative h-[260px]">
              <Image
                src="/projects/timber-device/validation-results.png"
                alt="Validation results"
                fill
                className="object-cover"
              />
            </div>
            <div className="p-6">
              <h2 className="mb-3 text-xl font-semibold">Validation Results</h2>
              <p className="leading-7 text-neutral-300">
                Experimental results demonstrating the applicability of the
                system in timber inspection workflows.
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}