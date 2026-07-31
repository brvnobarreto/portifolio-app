import { useState } from "react";
import type { Profile } from "../types";

function Portrait({ name, src }: { name: string; src: string }) {
  const [failed, setFailed] = useState(false);
  const initials = name
    .split(" ")
    .slice(0, 2)
    .map((p) => p[0])
    .join("")
    .toUpperCase();

  if (failed) {
    return (
      <div className="portrait portrait--fallback" aria-label={name}>
        <span>{initials}</span>
      </div>
    );
  }

  return (
    <div className="portrait">
      <img src={src} alt={name} onError={() => setFailed(true)} loading="eager" />
    </div>
  );
}

export function Hero({ profile }: { profile: Profile }) {
  return (
    <section className="hero" id="top">
      <div className="container hero__inner">
        <div className="hero__content">
          <span className="badge hero__badge">
            <span className="badge__dot" />
            Aberto a novos projetos
          </span>

          <h1 className="hero__title">
            Experiências bem construídas,
            <span className="hero__title-accent"> feitas para durar.</span>
          </h1>

          <p className="hero__lead">{profile.bio}</p>

          <div className="hero__actions">
            <a href="#projetos" className="btn btn--primary">
              Ver projetos no GitHub
              <span className="btn__arrow">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path
                    d="M5 12h14M13 6l6 6-6 6"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </a>
            <a href="#contato" className="btn btn--ghost">
              Entrar em contato
            </a>
          </div>

          <p className="hero__find">
            Me encontre no{" "}
            {profile.githubUrl && (
              <a href={profile.githubUrl} target="_blank" rel="noreferrer">
                GitHub
              </a>
            )}
            {profile.githubUrl && profile.linkedinUrl && " e "}
            {profile.linkedinUrl && (
              <a href={profile.linkedinUrl} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            )}
            .
          </p>
        </div>

        <Portrait name={profile.name} src={profile.avatarUrl ?? "/portrait.jpg"} />
      </div>
    </section>
  );
}
