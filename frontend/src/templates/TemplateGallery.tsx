import { templateCatalog, templateHref, templatePreview } from "./catalog";
export function TemplateGallery() {
  const previousHref =
    document.documentElement.dataset.standalone === "true"
      ? "?template=previous"
      : "/?versao=anterior";
  return (
    <main className="template-gallery" id="template-main">
      <header className="tg-header">
        <a href={previousHref}>
          Bruno Barreto<span> / exploração visual</span>
        </a>
        <span>PORTFÓLIO · 3 DIREÇÕES</span>
      </header>
      <section className="tg-intro">
        <p className="tg-kicker">UM CONTEÚDO. TRÊS FORMAS DE CONTAR.</p>
        <h1>
          Encontre um caminho
          <br />
          que <em>pareça com você.</em>
        </h1>
        <p>
          Três templates com composições próprias, inspirados em portfólios
          reais. Todos já usam seus projetos, sua foto e suas capturas.
        </p>
      </section>
      <section className="tg-options" aria-label="Templates disponíveis">
        {templateCatalog.map((item) => (
          <article className={`tg-card tg-card--${item.id}`} key={item.id}>
            <a
              className="tg-preview"
              href={templateHref(item.id)}
              tabIndex={-1}
              aria-hidden="true"
            >
              <img
                src={templatePreview(item.id)}
                alt=""
                width="1200"
                height="900"
                loading="lazy"
              />
            </a>
            <div className="tg-card__head">
              <span>{item.number}</span>
              <h2>{item.name}</h2>
            </div>
            <h3>{item.subtitle}</h3>
            <p>{item.description}</p>
            <ul>
              {item.characteristics.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <a className="tg-open" href={templateHref(item.id)}>
              Explorar template <span aria-hidden="true">↗</span>
              <span className="sr-only"> {item.name}</span>
            </a>
            <p className="tg-source">
              Referência:{" "}
              {item.references.map((source, i) => (
                <span key={source.url}>
                  {i > 0 ? " + " : ""}
                  <a
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {source.name} ↗
                  </a>
                </span>
              ))}
            </p>
          </article>
        ))}
      </section>
      <section className="tg-how">
        <h2>
          Compare a sensação,
          <br />
          <em>depois os detalhes.</em>
        </h2>
        <div>
          <p>
            Abra cada template e navegue pelos projetos. A barra superior
            permite trocar de direção ou se esconder para ver a página sem
            interferências.
          </p>
          <p>
            As referências orientaram composição, escala e navegação. Cada
            proposta foi criada com seu conteúdo e seus próprios recursos
            visuais.
          </p>
          <a href={previousHref}>Ver a versão anterior ↗</a>
        </div>
      </section>
      <footer className="tg-footer">
        <span>Bruno Barreto / Estudos de direção visual</span>
        <span>Conteúdo real. Interfaces com dados demonstrativos.</span>
      </footer>
    </main>
  );
}
