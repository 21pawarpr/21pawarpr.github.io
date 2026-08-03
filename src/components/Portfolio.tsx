import { useState } from "react";
import { projectCategories, projects } from "../data/projects";

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectOpen, setSelectOpen] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const visibleProjects = projects.filter(
    (p) => activeFilter === "All" || p.category.toLowerCase() === activeFilter.toLowerCase(),
  );

  return (
    <article className="portfolio active" data-page="portfolio">
      <header>
        <h2 className="h2 article-title">Portfolio</h2>
      </header>

      <section className="projects">
        <ul className="filter-list">
          {projectCategories.map((cat) => (
            <li className="filter-item" key={cat}>
              <button className={activeFilter === cat ? "active" : ""} onClick={() => setActiveFilter(cat)}>
                {cat}
              </button>
            </li>
          ))}
        </ul>

        <div className="filter-select-box">
          <button className={`filter-select${selectOpen ? " active" : ""}`} onClick={() => setSelectOpen((v) => !v)}>
            <div className="select-value">{activeFilter === "All" ? "Select category" : activeFilter}</div>
            <div className="select-icon">
              <ion-icon name="chevron-down"></ion-icon>
            </div>
          </button>

          <ul className="select-list">
            {projectCategories.map((cat) => (
              <li className="select-item" key={cat}>
                <button
                  onClick={() => {
                    setActiveFilter(cat);
                    setSelectOpen(false);
                  }}
                >
                  {cat}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <ul className="project-list">
          {visibleProjects.map((project) => (
            <li
              className={`project-item active${expandedId === project.id ? " expanded" : ""}`}
              data-category={project.category.toLowerCase()}
              key={project.id}
            >
              <div className="project-card">
                <a href={project.link} target="_blank" rel="noreferrer">
                  <figure className="project-img">
                    <div className="project-item-icon-box">
                      <ion-icon name="eye-outline"></ion-icon>
                    </div>
                    <img src={project.image} alt={project.title} loading="lazy" />
                  </figure>
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-category">{project.category}</p>
                </a>
                <button
                  className="project-more-info-btn"
                  onClick={() => setExpandedId((id) => (id === project.id ? null : project.id))}
                >
                  {expandedId === project.id ? "Show Less" : "Learn More"}
                </button>
              </div>

              <div className="project-details">
                <div className="project-links">
                  {project.sourceUrl && (
                    <a href={project.sourceUrl} target="_blank" rel="noreferrer" className="project-link-btn">
                      <ion-icon name="logo-github"></ion-icon>
                      <span>Source Code</span>
                    </a>
                  )}
                  {project.demoUrl && (
                    <a href={project.demoUrl} target="_blank" rel="noreferrer" className="project-link-btn">
                      <ion-icon name="globe-outline"></ion-icon>
                      <span>{project.demoLabel ?? "View Demo"}</span>
                    </a>
                  )}
                </div>

                {project.description}

                <ul className="courses">
                  {project.tags.map((tag, i) => (
                    <li key={i}>{tag}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
