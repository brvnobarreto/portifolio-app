import type { PortfolioProject } from "../data/portfolio";
export function ProjectPreview({
  project,
  onOpen,
}: {
  project: PortfolioProject;
  onOpen: () => void;
}) {
  const screenshot = project.screenshots[0];
  return (
    <button
      className="project-preview"
      type="button"
      onClick={onOpen}
      aria-label={`Ampliar capturas de ${project.name}`}
      aria-haspopup="dialog"
    >
      <span className="project-preview__screen">
        <img
          src={screenshot.src}
          alt={screenshot.alt}
          width="1440"
          height="960"
          loading="lazy"
          decoding="async"
        />
        <span className="project-preview__zoom" aria-hidden="true">
          Ampliar ↗
        </span>
      </span>
      <span className="project-preview__caption">
        <span>{screenshot.label}</span>
        <span aria-hidden="true">Fig. {project.number}</span>
      </span>
    </button>
  );
}
