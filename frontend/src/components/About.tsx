import { profile, skillGroups } from "../data/portfolio";
export function About() {
  return (
    <section className="section about" id="sobre" aria-labelledby="about-title">
      <div className="container about__grid">
        <div>
          <p className="eyebrow">02 / ALÉM DO CÓDIGO</p>
          <h2 id="about-title">
            Curioso por natureza.
            <br />
            <span>Desenvolvedor por escolha.</span>
          </h2>
          <div className="education">
            <span className="education__icon" aria-hidden="true">
              ↗
            </span>
            <div>
              <strong>Engenharia da Computação</strong>
              <span>Universidade de Fortaleza · Em andamento</span>
            </div>
          </div>
        </div>
        <div className="about__content">
          {profile.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <div className="skills">
            {skillGroups.map((group) => (
              <div className="skill-group" key={group.title}>
                <h3>{group.title}</h3>
                <p>{group.items.join(" / ")}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
