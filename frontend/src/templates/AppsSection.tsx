import { apps } from "../data/portfolio";

export function AppsSection() {
  return (
    <section className="studio-apps" id="apps" aria-labelledby="apps-title">
      <div className="studio-apps__header">
        <div>
          <p className="tp-kicker">02 / APLICATIVOS</p>
          <h2 id="apps-title">
            Produtos que cabem
            <br />
            na palma da <em>mão.</em>
          </h2>
        </div>
        <p>
          Ideias que viraram experiências mobile, com utilidade clara e espaço
          para crescer.
        </p>
      </div>
      <div className="studio-apps__grid">
        {apps.map((app, index) => (
          <a className={`studio-app studio-app--${app.accent}`} key={app.id} href={`/apps/${app.slug}`}>
            <div className="studio-app__topline">
              <span>{String(index + 1).padStart(2, "0")}</span>
              <span>{app.status}</span>
            </div>
            <div className="studio-app__mark" aria-hidden="true">
              {app.id === "pagamentos" ? "₿" : "✳"}
            </div>
            <p className="tp-kicker">{app.eyebrow}</p>
            <h3>{app.name}</h3>
            <p className="studio-app__description">{app.description}</p>
            <p className="studio-app__detail">{app.detail}</p>
            <div className="studio-app__stack" aria-label={`Tecnologias de ${app.name}`}>
              {app.stack.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
