import type { Project } from "../types";

function GithubIcon() {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true">
      <path d="M8 0C3.58 0 0 3.65 0 8.15c0 3.6 2.29 6.65 5.47 7.73.4.08.55-.18.55-.4 0-.2-.01-.86-.01-1.56-2.01.38-2.53-.5-2.69-.96-.09-.24-.48-.96-.82-1.15-.28-.15-.68-.53-.01-.54.63-.01 1.08.59 1.23.83.72 1.428 1.87 1.028 2.33.78.07-.55.28-.93.51-1.14-1.78-.2-3.64-.9-3.64-3.98 0-.88.31-1.6.82-2.16-.08-.2-.36-1.02.08-2.12 0 0 .67-.22 2.2.83a7.4 7.4 0 0 1 4 0c1.53-1.05 2.2-.83 2.2-.83.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.16 0 3.09-1.87 3.78-3.65 3.98.29.26.54.76.54 1.54 0 1.11-.01 2-.01 2.28 0 .22.15.49.55.4A8.15 8.15 0 0 0 16 8.15C16 3.65 12.42 0 8 0Z" />
    </svg>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const isPublished = Boolean(project.repoUrl);

  return (
    <article
      className={`project-card card ${isPublished ? "project-card--github" : ""}`}
    >
      <div className="project-card__head">
        <h3 className="project-card__title">{project.title}</h3>
        {isPublished ? (
          <span className="badge badge--github project-card__badge">
            <GithubIcon />
            GitHub
          </span>
        ) : (
          project.featured && (
            <span className="project-card__badge project-card__badge--flag">
              Produção
            </span>
          )
        )}
      </div>

      <p className="project-card__desc">{project.description}</p>

      <ul className="project-card__tech">
        {project.techStack.map((tech) => (
          <li key={tech}>{tech}</li>
        ))}
      </ul>

      <div className="project-card__links">
        {project.repoUrl && (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noreferrer"
            className="project-card__repo-link"
          >
            <GithubIcon />
            Ver repositório
          </a>
        )}
        {project.liveUrl && (
          <a href={project.liveUrl} target="_blank" rel="noreferrer">
            Ver online ↗
          </a>
        )}
      </div>
    </article>
  );
}

export function Projects({ projects }: { projects: Project[] }) {
  if (projects.length === 0) return null;

  const published = projects.filter((p) => p.repoUrl);
  const others = projects.filter((p) => !p.repoUrl);

  return (
    <section className="section projects" id="projetos">
      <div className="container">
        <p className="section__eyebrow">Portfólio</p>
        <h2 className="section__title">
          Projetos publicados no <span className="section__title-accent">GitHub</span>
        </h2>
        <p className="projects__lead">
          Repositórios públicos e de código aberto — clique para conferir a
          implementação.
        </p>

        {published.length > 0 && (
          <div className="projects__grid projects__grid--featured">
            {published.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}

        {others.length > 0 && (
          <>
            <p className="projects__other-label">
              Outros projetos em produção (código privado)
            </p>
            <div className="projects__grid">
              {others.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
