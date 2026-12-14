import { site } from "../data/site.js";

export function Footer() {
  return (
    <footer className="footer">
      <div className="shell">
        <span>© {new Date().getFullYear()} {site.name}</span>
        <a href="#hero">Back to top</a>
      </div>
    </footer>
  );
}
