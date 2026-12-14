import { useLayoutEffect } from "react";
import { Nav } from "./components/Nav.jsx";
import { Hero } from "./components/Hero.jsx";
import { Panomica } from "./components/Panomica.jsx";
import { CaseStudies } from "./components/CaseStudies.jsx";
import { RepoAtlas } from "./components/RepoAtlas.jsx";
import { Research } from "./components/Research.jsx";
import { Timeline } from "./components/Timeline.jsx";
import { Skills } from "./components/Skills.jsx";
import { Contact } from "./components/Contact.jsx";
import { Footer } from "./components/Footer.jsx";
import "./App.css";

export default function App() {
  useLayoutEffect(() => {
    // On a fresh visit, the browser can resolve the fragment before React adds the sections.
    const section = window.location.hash.slice(1);
    if (section) document.getElementById(section)?.scrollIntoView({ behavior: "instant" });
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <div id="focus"><Panomica /></div>
        <Research />
        <CaseStudies />
        <RepoAtlas />
        <Timeline />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
