import SectionCard from "../components/SectionCard";

const backgroundItems = [
  {
    period: "2022–2026",
    title: "PhD in Electronic Engineering",
    place: "University of Granada",
    description:
      "Research focused on embedded systems, instrumentation and non-destructive testing devices, with strong emphasis on hardware and firmware integration, signal acquisition and system validation.",
  },
  {
    period: "2022–2024",
    title: "MSc in Acoustic Engineering",
    place: "University of Granada",
    description:
      "Advanced training in acoustic engineering, measurement systems, wave propagation and applied analysis for real-world engineering problems.",
  },
  {
    period: "2021–2022",
    title: "MSc in Industrial Electronics Engineering",
    place: "University of Granada",
    description:
      "Specialisation in industrial electronics, electronic systems, instrumentation and applied engineering development.",
  },
  {
    period: "2016–2021",
    title: "BSc in Telecommunications Engineering (Electronics)",
    place: "University of Granada",
    description:
      "Foundation in electronics, embedded systems, communications and engineering problem-solving.",
  },
];

export default function Background() {
  return (
    <div className="px-6 py-10">
      <SectionCard id="background">
        <h3 className="mb-12 text-3xl font-semibold">Academic Background</h3>

        <div className="space-y-10 border-l border-white/10 pl-6">
          {backgroundItems.map((item) => (
            <div
              key={`${item.period}-${item.title}`}
              className="grid gap-3 md:grid-cols-[140px_1fr]"
            >
              <div className="text-sm font-medium uppercase tracking-[0.12em] text-[#e6c26a]">
                {item.period}
              </div>

              <div className="relative">
                <span className="absolute -left-[32px] top-2 h-2.5 w-2.5 rounded-full bg-[#c58aa5]" />

                <h4 className="text-xl font-semibold text-white">{item.title}</h4>
                <p className="mt-1 text-sm text-neutral-400">{item.place}</p>
                <p className="mt-3 leading-7 text-neutral-300">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}