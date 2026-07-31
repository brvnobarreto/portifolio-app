import type { Experience } from "../types";

function formatPeriod(exp: Experience): string {
  const fmt = (date: string) => {
    const d = new Date(date);
    return d.toLocaleDateString("pt-BR", { month: "short", year: "numeric" });
  };
  const start = fmt(exp.startDate);
  const end = exp.isCurrent ? "Atual" : exp.endDate ? fmt(exp.endDate) : "";
  return `${start} — ${end}`;
}

export function Timeline({ experiences }: { experiences: Experience[] }) {
  if (experiences.length === 0) return null;

  return (
    <section className="section experience" id="experiencia">
      <div className="container">
        <p className="section__eyebrow">Trajetória</p>
        <h2 className="section__title">Experiência</h2>

        <ol className="timeline">
          {experiences.map((exp) => (
            <li className="timeline__item" key={exp.id}>
              <div className="timeline__marker" aria-hidden="true" />
              <div className="timeline__content card">
                <span className="timeline__period">{formatPeriod(exp)}</span>
                <h3 className="timeline__role">{exp.role}</h3>
                <p className="timeline__company">{exp.company}</p>
                {exp.description && (
                  <p className="timeline__desc">{exp.description}</p>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
