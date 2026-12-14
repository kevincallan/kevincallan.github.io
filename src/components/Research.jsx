import { BookOpen, FileText } from "lucide-react";
import { researchItems } from "../data/research.js";

export function Research() {
  const [thesis, ...otherWork] = researchItems;
  return (
    <section className="section research" id="research">
      <div className="shell">
        <h2 className="section-title">Research &amp; writing</h2>
        <article className="thesis">
          <div>
            <p className="eyebrow">{thesis.type} · 2026</p>
            <h3>{thesis.title}</h3>
          </div>
          <div>
            <p className="thesis__venue">MSc in Genomic Medicine, Trinity College Dublin</p>
            <p>{thesis.detail}</p>
            <div className="thesis__links">
              <a href={thesis.href} target="_blank" rel="noreferrer">
                <FileText size={17} aria-hidden="true" />{thesis.hrefLabel}
              </a>
              <a href={thesis.companion.href} target="_blank" rel="noreferrer">
                <BookOpen size={17} aria-hidden="true" />{thesis.companion.label}
              </a>
            </div>
          </div>
        </article>
        <div className="research__list">
          {otherWork.map((item) => (
            <article key={item.title}>
              <p className="label-mono">{item.type}</p>
              <h3>{item.title}</h3>
              <p>{item.venue}</p>
              <p>{item.detail}</p>
              <div className="research__links">
                <a href={item.href} target="_blank" rel="noreferrer">{item.hrefLabel}</a>
                {item.companion && (
                  <a href={item.companion.href} target="_blank" rel="noreferrer">{item.companion.label}</a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
