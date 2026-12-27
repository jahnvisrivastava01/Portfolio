import { useMemo } from "react";
import Nav from "./components/Nav";
import { navLinks as links } from "./data";
import Hero from "./components/Hero";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Hackathons from "./components/Hackathons";
import Certifications from "./components/Certifications";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { useActiveSection, useRevealOnScroll, useScrollProgress } from "./hooks";

export default function App() {
  const ids = useMemo(() => links.map((l) => l.id), []);
  const active = useActiveSection(ids);
  useScrollProgress();
  useRevealOnScroll();

  return (
    <div className="min-h-screen bg-bg text-ink">
      <Nav active={active} />
      <div>
        <main>
          <Hero />
          <Experience />
          <About />
          <Projects />
          <Skills />
          <Hackathons />
          <Certifications />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
}
