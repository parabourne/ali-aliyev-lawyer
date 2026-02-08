import Hero from "../src/components/Hero";
import About from "../src/components/About";
import Services from "../src/components/Services";
import Features from "../src/components/Features";
import Contact from "../src/components/Contact";

export default function Home() {
  return (
    <main className="bg-white text-gray-800 scroll-smooth">

      {/* HERO + NAV */}
      <Hero />

      {/* HAQQIMDA */}
      <About />

      {/* XİDMƏTLƏR */}
      <Services />

      {/* ÜSTÜNLÜKLƏR */}
      <Features />

      {/* ƏLAQƏ */}
      <Contact />

    </main>
  );
}
