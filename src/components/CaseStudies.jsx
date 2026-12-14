import { Plus } from "lucide-react";
import { caseStudies } from "../data/caseStudies.js";
import { PipelineDiagram } from "./visuals/PipelineDiagram.jsx";
import { AgentGraph } from "./visuals/AgentGraph.jsx";
import { GenomeTrack } from "./visuals/GenomeTrack.jsx";
import { NetworkGraph } from "./visuals/NetworkGraph.jsx";
import { CVPipeline } from "./visuals/CVPipeline.jsx";

const visuals = {
  pipeline: PipelineDiagram,
  agent: AgentGraph,
  genome: GenomeTrack,
  network: NetworkGraph,
  vision: CVPipeline,
};

function CaseStudy({ study }) {
  const Visual = visuals[study.visual];
  return (
    <details className="case">
      <summary>
        <span className="case__title">{study.title}</span>
        <span className="case__subtitle">{study.subtitle}</span>
        <Plus size={23} strokeWidth={1.6} aria-hidden="true" />
      </summary>
      <div className="case__content">
        <div>
          <p className="label-mono">{study.affiliation}</p>
          <p>{study.summary}</p>
          <ul className="case__points">
            {study.points.map((point) => <li key={point}>{point}</li>)}
          </ul>
          {study.links.length > 0 && (
            <div className="case__links">
              {study.links.map((link) => (
                <a key={link.href} href={link.href} target="_blank" rel="noreferrer">{link.label}</a>
              ))}
            </div>
          )}
        </div>
        <figure>
          <Visual />
          <figcaption>{study.caption}</figcaption>
        </figure>
      </div>
    </details>
  );
}

export function CaseStudies() {
  return (
    <section className="section" id="work">
      <div className="shell">
        <h2 className="section-title">Selected work</h2>
        {caseStudies.map((study) => <CaseStudy study={study} key={study.id} />)}
      </div>
    </section>
  );
}
