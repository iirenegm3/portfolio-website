export type Project = {
  slug: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "timber-device",
    title: "Portable Embedded System for Non-Destructive Evaluation of Structural Timber",
    description:
      "Design and development of a portable embedded measurement device integrating custom PCB design, ESP32 firmware, signal acquisition, FFT analysis, 3D integration and experimental validation.",
    image: "/projects/timber-device/device.jpg",
    tags: ["ESP32", "PCB Design", "Signal Acquisition", "FFT", "Embedded UI"],
    featured: true,
  },
  {
    slug: "hfss-filter",
    title: "Waveguide Band-Pass Filter Design using HFSS",
    description:
      "Electromagnetic design and simulation of a waveguide band-pass filter, including parametric modelling, S-parameter analysis and field distribution evaluation.",
    image: "/projects/hfss-filter/hfss-geometry.png",
    tags: ["HFSS", "Waveguide", "RF Design", "Electromagnetic Simulation"],
  },
  {
    slug: "simion-quadrupole",
    title: "Charged Particle Dynamics Simulation in Quadrupole Fields",
    description:
      "Numerical simulation of charged particle trajectories in oscillating quadrupole fields using SIMION, including field modelling and trajectory analysis.",
    image: "/projects/simion-quadrupole/trajectory.png",
    tags: ["SIMION", "Particle Simulation", "Field Modelling", "Lua"],
  },
];