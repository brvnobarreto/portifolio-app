import { useRef, useState } from "react";
import { profile, type PortfolioProject } from "../data/portfolio";
import { templateCatalog, templateHref, type TemplateId } from "./catalog";

export function PreviewBar({ current }: { current: TemplateId }) {
  const [visible, setVisible] = useState(true);
  if (!visible)
    return (
      <button
        className="tp-show-bar"
        type="button"
        onClick={() => setVisible(true)}
      >
        Comparar templates
      </button>
    );
  return (
    <div className="tp-preview-bar">
      <a href={templateHref()}>← Comparar</a>
      <nav aria-label="Trocar template">
        {templateCatalog.map((item) => (
          <a
            href={templateHref(item.id)}
            key={item.id}
            aria-current={current === item.id ? "page" : undefined}
          >
            {item.number} <span>{item.name}</span>
          </a>
        ))}
      </nav>
      <button
        type="button"
        onClick={() => setVisible(false)}
        aria-label="Ocultar barra de comparação"
      >
        ×
      </button>
    </div>
  );
}
export function SocialLinks() {
  return (
    <div className="tp-socials">
      <a href={profile.github} target="_blank" rel="noopener noreferrer">
        GitHub ↗
      </a>
      <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
        LinkedIn ↗
      </a>
      <a href={profile.resume} download>
        Currículo ↓
      </a>
    </div>
  );
}
export function ProjectButton({
  project,
  onOpen,
  compact = false,
}: {
  project: PortfolioProject;
  onOpen: () => void;
  compact?: boolean;
}) {
  return (
    <button
      type="button"
      className={`tp-project ${compact ? "tp-project--compact" : ""}`}
      onClick={onOpen}
      aria-label={`Explorar ${project.name}`}
      aria-haspopup="dialog"
    >
      <span className="tp-project__image">
        <img
          src={project.screenshots[0].src}
          alt={project.screenshots[0].alt}
          width="1440"
          height="960"
          loading="lazy"
          decoding="async"
        />
        <span className="tp-project__view">Ver projeto ↗</span>
      </span>
      <span className="tp-project__copy">
        <span className="tp-project__number">
          {project.number} / {project.category}
        </span>
        <span className="tp-project__title">
          {project.name}
          <span aria-hidden="true">↗</span>
        </span>
        <span className="tp-project__desc">{project.description}</span>
        <span className="tp-chips">
          {project.stack.map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </span>
      </span>
    </button>
  );
}
export function CaseDialog({
  project,
  onClose,
}: {
  project: PortfolioProject | null;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement | null>(null);
  const [screen, setScreen] = useState(0);
  const [previous, setPrevious] = useState(project);
  if (previous !== project) {
    setPrevious(project);
    setScreen(0);
  }
  return (
    <dialog
      ref={(node) => {
        dialog.current = node;
        if (node && project && !node.open) node.showModal();
      }}
      className="tp-case"
      aria-labelledby="tp-case-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) dialog.current?.close();
      }}
    >
      {project && (
        <div className="tp-case__inner">
          <button
            type="button"
            className="tp-case__close"
            aria-label="Fechar projeto"
            onClick={() => dialog.current?.close()}
          >
            Fechar ×
          </button>
          <p className="tp-kicker">PROJETO {project.number}</p>
          <h2 id="tp-case-title">{project.name}</h2>
          <p className="tp-case__note">
            Interface real em ambiente local, com dados demonstrativos.
          </p>
          <div
            className="tp-case__tabs"
            role="group"
            aria-label="Capturas do projeto"
          >
            {project.screenshots.map((shot, i) => (
              <button
                type="button"
                key={shot.src}
                aria-pressed={screen === i}
                onClick={() => setScreen(i)}
              >
                {shot.label}
              </button>
            ))}
          </div>
          <figure>
            <img
              src={project.screenshots[screen].src}
              alt={project.screenshots[screen].alt}
              width="1440"
              height="960"
            />
            <figcaption>
              {project.screenshots[screen].label}
              <a
                href={project.screenshots[screen].src}
                target="_blank"
                rel="noopener noreferrer"
              >
                Abrir imagem ↗
              </a>
            </figcaption>
          </figure>
          <div className="tp-case__story">
            <div>
              <h3>O desafio</h3>
              <p>{project.challenge}</p>
            </div>
            <div>
              <h3>A solução</h3>
              <p>{project.solution}</p>
            </div>
          </div>
          <h3>Minha contribuição</h3>
          <ul>
            {project.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          {project.repository ? (
            <a
              className="tp-link-button"
              href={project.repository}
              target="_blank"
              rel="noopener noreferrer"
            >
              Ver repositório ↗
            </a>
          ) : (
            <a className="tp-link-button" href={`mailto:${profile.email}`}>
              Conversar sobre este projeto ↗
            </a>
          )}
        </div>
      )}
    </dialog>
  );
}
export function ContactBlock() {
  return (
    <section className="tp-contact" id="contato">
      <p className="tp-kicker">VAMOS CONVERSAR</p>
      <h2>
        O próximo projeto
        <br />
        começa com um oi.
      </h2>
      <p>Uma oportunidade, uma ideia ou uma boa conversa sobre tecnologia.</p>
      <a className="tp-email" href={`mailto:${profile.email}`}>
        {profile.email} ↗
      </a>
      <SocialLinks />
    </section>
  );
}
