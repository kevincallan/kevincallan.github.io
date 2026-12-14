import { timeline } from "../data/timeline.js";
import { site } from "../data/site.js";

export function Timeline() {
  return (
    <section className="section" id="timeline">
      <div className="shell">
        <h2 className="section-title">Experience &amp; education</h2>
        {timeline.map((era) => (
          <div className="timeline__era" key={era.period}>
            <p className="timeline__period label-mono">{era.period}</p>
            <div>
              {era.entries.map((entry) => (
                <article className="timeline__entry" key={entry.role}>
                  <div>
                    <h3>{entry.role}</h3>
                    <p>{entry.org === "DCU Molecular Design Group" ? (
                      <a href={site.links.dcu} target="_blank" rel="noreferrer">{entry.org}</a>
                    ) : entry.org}</p>
                  </div>
                  <p>{entry.detail}</p>
                </article>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
