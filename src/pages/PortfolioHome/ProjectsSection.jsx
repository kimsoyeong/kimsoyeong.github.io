import { FILTERS, PROJECTS, UI } from "./data";

export default function ProjectsSection({ lang, filter, expanded, flashId, onFilterChange, onToggleDetail }) {
  const t = UI[lang];
  const list = PROJECTS.filter((p) => filter === "all" || p.cat === filter);

  return (
    <section id="projects" aria-labelledby="projects-title">
      <div className="section-head">
        <div className="section-title-group">
          <span className="section-num">03</span>
          <h2 className="section-title" id="projects-title">{t.secProjects}</h2>
        </div>
        <span className="section-sub">{t.secProjectsSub}</span>
      </div>

      <div className="filter-row" id="filterRow" role="group" aria-label="Filter projects">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            className="filter-btn"
            aria-pressed={filter === f.id}
            onClick={() => onFilterChange(f.id)}
          >
            {f[lang]}
          </button>
        ))}
      </div>

      <div className="projects-grid" id="projectsGrid">
        {list.map((p) => {
          const isOpen = Boolean(expanded[p.id]);
          const cardClass = ["proj-card", p.featured ? "featured" : "", flashId === p.id ? "flash" : ""]
            .filter(Boolean)
            .join(" ");
          return (
            <article key={p.id} id={`proj-${p.id}`} className={cardClass}>
              <div className="proj-top">
                <h3 className="proj-title">{p.title}</h3>
                <span className="proj-period">{p.period}</span>
              </div>
              <p className="proj-summary">{p.summary[lang]}</p>
              <button
                type="button"
                className="proj-detail-btn"
                aria-expanded={isOpen}
                onClick={() => onToggleDetail(p.id)}
              >
                {(isOpen ? "− " : "+ ") + (isOpen ? t.hideDetails : t.showDetails)}
              </button>
              {isOpen && (
                <div className="proj-extra">
                  <p className="proj-role">
                    <strong>{t.rolePrefix}: </strong>
                    {p.role[lang]}
                  </p>
                  <div className="chip-row">
                    {p.stack.map((item) => (
                      <span className="chip" key={item}>{item}</span>
                    ))}
                  </div>
                </div>
              )}
              {p.links.length > 0 && (
                <div className="proj-links">
                  {p.links.map((link) => (
                    <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer">
                      {link.label}
                    </a>
                  ))}
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
