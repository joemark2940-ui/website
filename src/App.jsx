import React from "react";
import useScrollReveal from "./hooks/useScrollReveal";
import Navbar        from "./components/Navbar";
import Hero          from "./components/Hero";
import About         from "./components/About";
import Services      from "./components/Services";
import CaseStudies   from "./components/CaseStudies";
import Skills        from "./components/Skills";
import Testimonials  from "./components/Testimonials";
import Contact       from "./components/Contact";
import Footer        from "./components/Footer";

export default function App() {
  // Attach scroll-triggered reveal animations to .reveal / .reveal-left elements
  useScrollReveal();

  return (
    <div className="overflow-x-hidden">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <CaseStudies />
      <Skills />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
}
