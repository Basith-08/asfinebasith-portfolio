export default function ProjectCard({ project, index }) {
  return (
    <article className={`project-card ${project.accentClass}`}>
      <span className="project-index">{String(index).padStart(2, "0")}</span>
      <div className="project-main">
        <div className="project-meta">
          <span className="project-badge">{project.badge}</span>
          {project.isLatest ? <span className="project-latest">Terbaru</span> : null}
        </div>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
      </div>
      <div className="project-aside">
        <ul className="tag-list">
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        <div className="project-links">
          {project.repoUrl ? (
            <a href={project.repoUrl} target="_blank" rel="noreferrer">
              {project.ctaLabel ?? "Repo"} <i className="bi bi-arrow-up-right" aria-hidden="true"></i>
            </a>
          ) : (
            <span className="project-link-disabled" aria-label="Repository privat">
              {project.ctaLabel ?? "Repo Privat"}
            </span>
          )}
          {project.apiUrl ? (
            <a href={project.apiUrl} target="_blank" rel="noreferrer">
              {project.apiLabel ?? "Repo API"} <i className="bi bi-arrow-up-right" aria-hidden="true"></i>
            </a>
          ) : null}
          {project.liveUrl ? (
            <a href={project.liveUrl} target="_blank" rel="noreferrer">
              Lihat Demo <i className="bi bi-arrow-up-right" aria-hidden="true"></i>
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
