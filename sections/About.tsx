import SectionCard from "../components/SectionCard";

export default function About() {
  return (
    <div className="px-6 py-10">
      <SectionCard id="about">
        <h3 className="mb-8 text-3xl font-semibold">About</h3>

        <div className="space-y-6 text-lg leading-8 text-neutral-300">
          <p>
            I am an embedded electronics engineer specialised in the design
            and development of electronic devices that integrate hardware,
            firmware and signal acquisition for real-world measurement and
            instrumentation systems.
          </p>

          <p>
            I have hands-on experience in microcontroller-based platforms
            such as ESP32, analogue and digital electronics, sensor
            integration, high-rate data acquisition and embedded software
            development. My work typically involves the full development
            cycle, from system architecture and electronic design to
            firmware implementation, prototyping and experimental validation.
          </p>

          <p>
            I am interested in industrial roles related to embedded systems,
            hardware and firmware development, and engineering-driven R&amp;D
            environments where robust and practical solutions are required.
          </p>
        </div>
      </SectionCard>
    </div>
  );
}