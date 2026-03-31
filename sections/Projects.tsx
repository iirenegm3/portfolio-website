import Image from "next/image";
import Link from "next/link";
import SectionCard from "../components/SectionCard";
import CapabilityCard from "../components/CapabilityCard";
import SmallWorkCard from "../components/SmallWorkCard";

export default function Projects() {
  return (
    <div className="px-6 py-10">
      <SectionCard id="projects">
        <h3 className="mb-6 text-3xl font-semibold">Selected Projects</h3>

        <p className="mb-12 max-w-3xl leading-7 text-neutral-300">
          My work focuses on the design and development of embedded
          instrumentation systems combining hardware, firmware,
          signal acquisition and experimental validation.
        </p>

        <div className="mb-16 overflow-hidden rounded-[28px] border border-white/20 bg-[#161616]">
          <div className="grid lg:grid-cols-[1.1fr_1fr]">
            <div className="relative min-h-[280px] bg-black/20">
              <Image
                src="/projects/timber-device/featured.png"
                alt="Portable embedded system for structural timber inspection"
                fill
                className="object-cover"
              />
            </div>

            <div className="p-8">
              <p className="mb-3 text-sm font-medium uppercase tracking-[0.14em] text-[#c58aa5]">
                Featured Project
              </p>

              <h4 className="mb-4 text-2xl font-semibold leading-snug">
                Portable Embedded System for Non-Destructive Evaluation of Structural Timber
              </h4>

              <p className="mb-6 leading-7 text-neutral-300">
                Design and development of a portable embedded measurement device
                for structural timber inspection. The system integrates custom
                hardware, firmware, signal acquisition and signal processing,
                together with experimental validation on real structural elements.
              </p>

              <div className="mb-8 flex flex-wrap gap-2">
                {[
                  "Embedded Systems",
                  "ESP32",
                  "PCB Design",
                  "Signal Processing",
                  "Instrumentation",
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

              <Link
                href="/projects/tik-timber"
                className="inline-flex rounded-2xl bg-[#e6c26a] px-5 py-3 text-sm font-medium text-black transition hover:bg-[#f0cf7a]"
              >
                View Project
              </Link>
            </div>
          </div>

          <div className="border-t border-white/10 px-8 py-8">
            <h5 className="mb-5 text-lg font-semibold">Key Technical Areas</h5>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              <CapabilityCard
                title="Custom Hardware Design"
                description="Design of custom electronic boards for acoustic measurement and embedded instrumentation."
              />

              <CapabilityCard
                title="ESP32 Firmware Development"
                description="Implementation of real-time firmware for acquisition, control and communication."
              />

              <CapabilityCard
                title="Signal Acquisition System"
                description="High-rate acoustic signal acquisition using embedded ADC and I2S interfaces."
              />

              <CapabilityCard
                title="FFT-Based Signal Analysis"
                description="Embedded signal processing pipeline for spectral analysis and feature extraction."
              />

              <CapabilityCard
                title="Embedded Graphical Interface"
                description="Development of user interfaces for measurement devices using LVGL."
              />

              <CapabilityCard
                title="3D Device Integration"
                description="Mechanical integration and enclosure design for deployable field instrumentation."
              />
            </div>
          </div>
        </div>

        <h4 className="mb-6 text-xl font-semibold">Additional Technical Work</h4>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <SmallWorkCard
            title="Embedded Signal Acquisition Systems"
            description="Design of data acquisition pipelines for acoustic and vibration measurements."
          />

          <SmallWorkCard
            title="Experimental Acoustic Measurement"
            description="Development of experimental setups for non-destructive evaluation of structural timber."
          />

          <SmallWorkCard
            title="Embedded UI Development"
            description="Graphical interfaces for measurement devices using LVGL."
          />

          <SmallWorkCard
            title="Electromagnetic Simulation"
            description="Waveguide filter modelling and simulation using Ansys HFSS."
          />

        </div>
      </SectionCard>
    </div>
  );
}