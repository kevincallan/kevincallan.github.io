import { skillClusters } from "../data/skills.js";

export function Skills() {
  return (
    <section className="section skills" id="skills">
      <div className="shell">
        <h2 className="section-title">Tools &amp; methods</h2>
        <dl className="skills__grid">
          {skillClusters.map((cluster) => (
            <div key={cluster.id}>
              <dt>{cluster.label}</dt>
              <dd>{cluster.skills.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
