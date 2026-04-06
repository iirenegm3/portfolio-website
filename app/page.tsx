import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Hero from "../sections/Hero";
import About from "../sections/About";
import Projects from "../sections/Projects";
import Background from "../sections/Background";
import Publications from "../sections/Publications";


export default function Home() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-black text-white">
        <Hero />
        <About />
        <Projects />
        <Publications />
        <Background />
      </main>

      <Footer />
    </>
  );
}