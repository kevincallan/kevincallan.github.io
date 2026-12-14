import { useState } from "react";
import { Activity, BookOpen, Database, FileSearch, GitBranch, Hexagon, LockKeyhole, MessagesSquare, Workflow } from "lucide-react";
import { site } from "../data/site.js";

const stages = [
  { id: "evidence", label: "Evidence", icon: Database, slide: "rna-seq" },
  { id: "plan", label: "Plan", icon: GitBranch, slide: "panomica" },
  { id: "run", label: "Run", icon: Activity, slide: "coexpression" },
  { id: "review", label: "Review", icon: BookOpen, slide: "prioritise" },
];

// Dissertation, Figure 11. Module membership is a correlation with the module eigengene.
const targets = [
  ["TBK1", 0.927],
  ["GSK3B", 0.913],
  ["VCP", 0.885],
  ["SIGMAR1", 0.757],
  ["HDAC6", 0.403],
];

function StudyStage({ stage }) {
  switch (stage) {
    case "evidence":
      return (
        <>
          <h3>Two sources of ALS gene expression data</h3>
          <p>These studies capture different tissues. I kept their results separate so a signal in one could be checked against the other.</p>
          <dl className="study__rows">
            <div><dt><a href="https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE124439">GSE124439</a></dt><dd>Post-mortem brain tissue. I used 176 cortex samples for the gene network.</dd></div>
            <div><dt><a href="https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE76220">GSE76220</a></dt><dd>Motor neurons isolated from the lumbar spinal cord in sporadic ALS.</dd></div>
          </dl>
        </>
      );
    case "plan":
      return (
        <>
          <h3>How should we compare five targets?</h3>
          <dl className="study__rows">
            <div><dt>Expression</dt><dd>Check which genes are detectable and whether expression changes in ALS.</dd></div>
            <div><dt>Network</dt><dd>Group genes that change together and measure how closely each target follows its group.</dd></div>
            <div><dt>Screening</dt><dd>Compare that biological evidence with how well each screen recovers known active compounds.</dd></div>
          </dl>
        </>
      );
    case "run":
      return (
        <>
          <h3>Gene network membership</h3>
          <p>Correlation with each gene’s module (kME) across 176 cortex samples.</p>
          <ul className="study__chart" aria-label="Module membership by target">
            {targets.map(([gene, score]) => (
              <li key={gene}>
                <span>{gene}</span>
                <span className="study__track" aria-hidden="true"><i style={{ width: `${score * 100}%` }} /></span>
                <span>{score.toFixed(3)}</span>
              </li>
            ))}
          </ul>
          <p className="study__note">TBK1 ranked highest. None of the five passed the corrected significance test.</p>
        </>
      );
    case "review":
      return (
        <>
          <h3>The answer depends on the question</h3>
          <dl className="study__rows">
            <div><dt>TBK1</dt><dd>Showed the closest fit to its gene network, alongside genetic evidence linking it to ALS.</dd></div>
            <div><dt>SIGMAR1</dt><dd>Showed the clearest agreement across the computational screening methods.</dd></div>
          </dl>
          <p className="study__note">The screen nominated compounds for testing. Binding and biological effects still require experiments.</p>
        </>
      );
  }
}

export function Panomica() {
  const [selected, setSelected] = useState(stages[2]);
  return (
    <section className="section feature" id="panomica" aria-labelledby="panomica-title">
      <div className="shell feature__layout">
        <div className="feature__copy">
          <p className="eyebrow">Current project</p>
          <h2 className="section-title" id="panomica-title">Panomica</h2>
          <p className="feature__lead">A research workspace that lets a scientist trace a finding back to the data and decisions behind it.</p>
          <p>Panomica began as an RNA-seq pipeline for my MSc. I’ve since built a workspace around it where collaborators can plan an analysis, inspect a figure and question a result together.</p>
          <p>This walkthrough uses my dissertation on amyotrophic lateral sclerosis (ALS) to show how the workflow fits together.</p>
          <a className="feature__access" href={site.links.panomica} target="_blank" rel="noreferrer">
            <LockKeyhole size={15} aria-hidden="true" /> Open private workspace
          </a>
        </div>
        <div className="study" role="region" aria-label="Panomica study walkthrough">
          <div className="study__bar">
            <span><Hexagon size={18} aria-hidden="true" /> Panomica</span>
            <span>ALS target prioritisation</span>
          </div>
          <div className="study__stages" role="group" aria-label="Study stage">
            {stages.map((stage) => (
              <button type="button" key={stage.id} aria-pressed={selected.id === stage.id}
                onClick={() => setSelected(stage)} aria-controls="study-content">
                <stage.icon size={16} aria-hidden="true" /> {stage.label}
              </button>
            ))}
          </div>
          <div className="study__body" id="study-content" aria-live="polite">
            <StudyStage stage={selected.id} />
          </div>
          <div className="study__source">
            <a href={`${site.links.dissertationApp}?slide=${selected.slide}`} target="_blank" rel="noreferrer">View this step in the interactive study</a>
          </div>
        </div>
      </div>
      <div className="shell feature__tools">
        <div>
          <h3><FileSearch aria-hidden="true" /> Research library</h3>
          <p>Start with a paper or a dataset. The research assistant keeps citations attached to the passages it retrieves, so readers can check the original evidence.</p>
        </div>
        <div>
          <h3><Workflow aria-hidden="true" /> Workflow planning</h3>
          <p>Turn a research question into steps for analysis. Scientists can examine the inputs, assumptions and estimated cost before approving a run.</p>
        </div>
        <div>
          <h3><MessagesSquare aria-hidden="true" /> Experiment reports</h3>
          <p>Follow a finding back to the run and figure that support it. Collaborators can comment on that specific result and see which decisions depend on it.</p>
        </div>
      </div>
    </section>
  );
}
