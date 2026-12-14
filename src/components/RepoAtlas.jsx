import { useState } from "react";
import { categories, projects } from "../data/projects.js";
import "./RepoAtlas.css";

const compactSize = 5;
const domainNames = new Map(categories.map((domain) => [domain.id, domain.label]));

function ProjectLink({ project }) {
  if (!project.url) return null;
  const external = !project.url.startsWith("#");
  return (
    <a
      className="project-index__link"
      href={project.url}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
    >
      {project.linkLabel ?? "View repository"}
    </a>
  );
}

function ProjectNotes({ project }) {
  return (
    <div className="project-index__notes">
      <p>{project.why}</p>
      <p className="project-index__stack">{project.stack.join(" · ")}</p>
      {project.url ? <ProjectLink project={project} /> : <small>Private repository</small>}
    </div>
  );
}

function ProjectMap({ matches }) {
  const [pickedDomain, setPickedDomain] = useState(matches[0].category);
  const [pickedName, setPickedName] = useState(matches[0].name);
  const domains = categories.filter((domain) => matches.some((item) => item.category === domain.id));
  const domain = domains.find((item) => item.id === pickedDomain) ?? domains[0];
  const branch = matches.filter((item) => item.category === domain.id);
  const project = branch.find((item) => item.name === pickedName) ?? branch[0];

  return (
    <div className="project-index__map">
      <div className="project-index__branch" role="group" aria-label="Map domains">
        {domains.map((item) => (
          <button type="button" key={item.id} aria-pressed={item.id === domain.id} onClick={() => setPickedDomain(item.id)}>
            {item.label}
          </button>
        ))}
      </div>
      <div className="project-index__branch" role="group" aria-label={`Projects in ${domain.label}`}>
        {branch.map((item) => (
          <button type="button" key={item.name} aria-pressed={item.name === project.name} onClick={() => setPickedName(item.name)}>
            {item.name}
          </button>
        ))}
      </div>
      <div className="project-index__map-detail" aria-live="polite">
        <h3>{project.name}</h3>
        <p>{project.summary}</p>
        <ProjectNotes project={project} />
      </div>
    </div>
  );
}

export function RepoAtlas() {
  const [domain, setDomain] = useState("all");
  const [query, setQuery] = useState("");
  const [showAll, setShowAll] = useState(false);
  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const matches = projects.filter((project) => {
    if (domain !== "all" && domain !== project.category) return false;
    const searchable = [project.name, domainNames.get(project.category), project.summary, project.why, ...project.stack].join(" ").toLowerCase();
    return terms.every((term) => searchable.includes(term));
  });
  const visible = showAll ? matches : matches.slice(0, compactSize);

  return (
    <section className="section project-index" id="atlas" aria-labelledby="project-index-title">
      <div className="shell">
        <h2 className="section-title" id="project-index-title">Project index</h2>
        <div className="project-index__tools">
          <label className="project-index__field">
            <span>Search projects</span>
            <input
              type="search"
              placeholder="Name, topic or technology"
              value={query}
              onChange={(event) => { setQuery(event.target.value); setShowAll(false); }}
            />
          </label>
          <label className="project-index__field">
            <span>Domain</span>
            <select value={domain} onChange={(event) => { setDomain(event.target.value); setShowAll(false); }}>
              <option value="all">All domains</option>
              {categories.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
            </select>
          </label>
        </div>

        <p className="project-index__count" role="status">
          {matches.length ? `${visible.length} of ${matches.length} ${matches.length === 1 ? "project" : "projects"}` : "No matching projects"}
        </p>
        {matches.length > 0 ? (
          <>
            <ul className="project-index__list" id="project-index-results">
              {visible.map((project) => (
                <li key={project.name}>
                  <details className="project-index__entry">
                    <summary>
                      <span className="project-index__name">{project.name}</span>
                      <span className="project-index__summary">{project.summary}</span>
                      <span className="project-index__toggle" aria-hidden="true" />
                    </summary>
                    <ProjectNotes project={project} />
                  </details>
                </li>
              ))}
            </ul>
            {matches.length > compactSize && (
              <button
                type="button"
                className="project-index__more"
                aria-expanded={showAll}
                aria-controls="project-index-results"
                onClick={() => setShowAll(!showAll)}
              >
                {showAll ? "Show fewer projects" : `Show all ${matches.length} projects`}
              </button>
            )}
            <details className="project-index__map-panel">
              <summary>Explore the project map <span className="project-index__toggle" aria-hidden="true" /></summary>
              <ProjectMap matches={matches} />
            </details>
          </>
        ) : (
          <button
            type="button"
            className="project-index__more"
            onClick={() => { setQuery(""); setDomain("all"); setShowAll(false); }}
          >
            Clear filters
          </button>
        )}
      </div>
    </section>
  );
}
