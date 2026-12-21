import { useState } from "react";
import { profile } from "../data/portfolio";

export function Hero() {
  const [failed, setFailed] = useState(false);
  return (
    <section className="hero container" id="top" aria-labelledby="hero-title">
      <div className="hero__copy">
        <p className="eyebrow">
          <span className="status-dot" /> Desenvolvimento full stack
        </p>
        <h1 id="hero-title">
          Da ideia
          <br />
          <em>à experiência.</em>
        </h1>
        <p className="hero__intro">{profile.intro}</p>
        <div className="hero__actions">
          <a className="btn btn--primary" href="#projetos">
            Explorar projetos <span aria-hidden="true">↗</span>
          </a>
          <a
            className="text-link"
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            Meu GitHub <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
      <figure className="hero__visual">
        <span className="hero__asterisk" aria-hidden="true">
          ∗
        </span>
        <div className="portrait-image">
          {failed ? (
            <span
              className="portrait-fallback"
              role="img"
              aria-label="Bruno Barreto"
            >
              BB.
            </span>
          ) : (
            <img
              src={profile.portrait}
              alt="Retrato de Bruno Barreto"
              width="510"
              height="640"
              fetchPriority="high"
              onError={() => setFailed(true)}
            />
          )}
        </div>
        <figcaption className="portrait-caption">
          <span>Bruno Barreto</span>
          <span>Em constante aprendizado.</span>
        </figcaption>
      </figure>
      <div className="hero__bottom">
        <span>React · TypeScript · Node.js</span>
        <a href="#projetos">
          Conheça meu trabalho <span aria-hidden="true">↓</span>
        </a>
      </div>
    </section>
  );
}
