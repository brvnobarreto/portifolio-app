import type { Skill } from "../types";

const CATEGORY_LABELS: Record<string, string> = {
  language: "Linguagens",
  frontend: "Frontend",
  backend: "Backend",
  database: "Bancos de dados",
  devops: "DevOps",
  tools: "Ferramentas",
  other: "Outros",
};

export function Skills({ skills }: { skills: Skill[] }) {
  if (skills.length === 0) return null;

  const grouped = skills.reduce<Record<string, Skill[]>>((acc, skill) => {
    (acc[skill.category] ??= []).push(skill);
    return acc;
  }, {});

  return (
    <section className="section skills" id="skills">
      <div className="container">
        <p className="section__eyebrow">Skills</p>
        <h2 className="section__title">Tecnologias que utilizo</h2>

        <div className="skills__grid">
          {Object.entries(grouped).map(([category, items]) => (
            <div className="skills__group card" key={category}>
              <h3 className="skills__group-title">
                {CATEGORY_LABELS[category] ?? category}
              </h3>
              <ul className="skills__list">
                {items.map((skill) => (
                  <li key={skill.id} className="skills__item">
                    <span className="skills__name">{skill.name}</span>
                    <span className="skills__bar" aria-hidden="true">
                      <span
                        className="skills__bar-fill"
                        style={{ width: `${(skill.level / 5) * 100}%` }}
                      />
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
