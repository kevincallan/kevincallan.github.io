import { FileText } from "lucide-react";
import { site } from "../data/site.js";

export function Hero() {
  return (
    <section className="hero" id="hero" aria-labelledby="headline">
      <img className="hero__art" src="/protein.webp" alt="" fetchpriority="high" />
      <div className="hero__inner shell">
        <h1 id="headline">AI systems for<br />the life sciences.</h1>
        <p>{site.intro}</p>
        <div className="hero__actions">
          <a className="btn btn--primary" href="#panomica">Explore Panomica</a>
          <a className="hero__paper" href={site.links.dissertation} target="_blank" rel="noreferrer">
            <FileText size={17} aria-hidden="true" /> Read my dissertation
          </a>
        </div>
      </div>
    </section>
  );
}
