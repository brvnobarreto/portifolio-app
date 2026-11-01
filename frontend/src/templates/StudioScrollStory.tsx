import { useEffect, useRef, useState } from "react";
import { projects, type PortfolioProject } from "../data/portfolio";
import { ProjectButton } from "./shared";

const staticQuery = "(prefers-reduced-motion: reduce), (max-height: 620px)";
const clamp = (value: number) => Math.min(1, Math.max(0, value));

export function StudioScrollStory({
  onOpen,
}: {
  onOpen: (project: PortfolioProject) => void;
}) {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const progressBar = useRef<HTMLDivElement>(null);
  const scene = useRef(0);
  const [active, setActive] = useState(0);
  const [screen, setScreen] = useState(0);
  const [staticMode, setStaticMode] = useState(
    () => window.matchMedia(staticQuery).matches,
  );

  useEffect(() => {
    const media = window.matchMedia(staticQuery);
    const update = () => setStaticMode(media.matches);
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (staticMode || !section.current || !stage.current) return;
    let frame = 0;
    let lastScreen = -1;
    const update = () => {
      frame = 0;
      if (!section.current || !stage.current) return;
      const bounds = section.current.getBoundingClientRect();
      const inset = parseFloat(getComputedStyle(stage.current).top) || 0;
      const range = Math.max(1, bounds.height - stage.current.offsetHeight);
      const progress = clamp((inset - bounds.top) / range);
      const position = progress * projects.length;
      const index = Math.min(projects.length - 1, Math.floor(position));
      const local = clamp(position - index);
      const nextScreen = local >= 0.6 ? 1 : 0;
      section.current.style.setProperty(
        "--story-progress",
        progress.toFixed(5),
      );
      section.current.style.setProperty("--scene-progress", local.toFixed(5));
      progressBar.current?.setAttribute(
        "aria-valuenow",
        String(Math.round(progress * 100)),
      );
      if (scene.current !== index) {
        scene.current = index;
        setActive(index);
      }
      if (lastScreen !== nextScreen) {
        lastScreen = nextScreen;
        setScreen(nextScreen);
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const observer = new ResizeObserver(schedule);
    observer.observe(section.current);
    observer.observe(stage.current);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    // Warm the six local demonstration captures before the pinned sequence.
    const images = projects.flatMap((project) =>
      project.screenshots.map((shot) => {
        const image = new Image();
        image.src = shot.src;
        return image;
      }),
    );
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      images.length = 0;
    };
  }, [staticMode]);

  function goTo(index: number) {
    if (!section.current || !stage.current) return;
    const top = window.scrollY + section.current.getBoundingClientRect().top;
    const inset = parseFloat(getComputedStyle(stage.current).top) || 0;
    const range = section.current.offsetHeight - stage.current.offsetHeight;
    window.scrollTo({
      top: top - inset + range * ((index + 0.2) / projects.length),
      behavior: "smooth",
    });
  }

  if (staticMode)
    return (
      <section
        className="studio-work"
        id="projetos"
        aria-labelledby="studio-work-title"
      >
        <div className="studio-work__header">
          <h2 className="tp-kicker" id="studio-work-title">
            Trabalhos selecionados
          </h2>
          <span>(03)</span>
        </div>
        <div className="studio-grid">
          {projects.map((project) => (
            <ProjectButton
              key={project.id}
              project={project}
              onOpen={() => onOpen(project)}
            />
          ))}
        </div>
        <p className="tp-note">
          Interfaces reais com dados, nomes de operações e marcas fictícios.
        </p>
      </section>
    );

  const project = projects[active];
  return (
    <section
      className="studio-work studio-scroll"
      id="projetos"
      ref={section}
      aria-labelledby="studio-work-title"
      data-active-project={project.id}
    >
      <div className="studio-story" ref={stage} data-tone={project.tone}>
        <header className="studio-story__header">
          <h2 className="tp-kicker" id="studio-work-title">
            Trabalhos selecionados
          </h2>
          <span>
            Role para explorar <span aria-hidden="true">↓</span>
          </span>
        </header>
        <div className="studio-story__scene">
          <div className="studio-story__copy" key={project.id}>
            <p className="studio-story__number">
              {project.number} <span>/ 03</span>
            </p>
            <p className="tp-kicker">{project.category}</p>
            <h3>{project.name}</h3>
            <p className="studio-story__description">{project.description}</p>
            <p className="studio-story__role">{project.role}</p>
            <div className="tp-chips">
              {project.stack.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>
            <button
              type="button"
              className="studio-story__details"
              aria-label={`Explorar ${project.name}`}
              aria-haspopup="dialog"
              onClick={() => onOpen(project)}
            >
              Conhecer o projeto <span aria-hidden="true">↗</span>
            </button>
          </div>
          <div className="studio-story__visual">
            <button
              className="studio-story__media"
              type="button"
              aria-label={`Ampliar captura de ${project.name}`}
              aria-haspopup="dialog"
              onClick={() => onOpen(project)}
            >
              <span className="studio-story__screens">
                {project.screenshots.map((shot, index) => (
                  <img
                    key={shot.src}
                    src={shot.src}
                    alt={shot.alt}
                    width="1440"
                    height="960"
                    decoding="async"
                    aria-hidden={screen !== index}
                    className={screen === index ? "is-visible" : ""}
                  />
                ))}
              </span>
              <span className="studio-story__media-label">
                Demonstração com dados fictícios{" "}
                <span aria-hidden="true">↗</span>
              </span>
            </button>
            <p className="studio-story__caption">
              <span>{project.screenshots[screen].label}</span>
              <span>0{screen + 1} / 02</span>
            </p>
          </div>
        </div>
        <footer className="studio-story__footer">
          <nav
            className="studio-story__pager"
            aria-label="Navegar pelos projetos"
          >
            {projects.map((item, index) => (
              <button
                key={item.id}
                type="button"
                onClick={() => goTo(index)}
                aria-label={`Ver ${item.name}`}
                aria-current={active === index ? "step" : undefined}
              >
                <span>{item.number}</span>
                <span>{item.name}</span>
              </button>
            ))}
          </nav>
          <div
            className="studio-story__progress"
            role="progressbar"
            ref={progressBar}
            aria-label="Progresso dos projetos na rolagem"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={0}
          >
            <span />
          </div>
        </footer>
      </div>
    </section>
  );
}
