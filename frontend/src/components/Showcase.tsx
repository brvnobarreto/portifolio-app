import { useEffect, useState } from "react";
import type { Profile, Skill } from "../types";

function LiveClock() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const day = now.toLocaleDateString("pt-BR", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
  const time = now.toLocaleTimeString("pt-BR", { hour12: false });

  return (
    <div className="clock">
      <span className="clock__day">{day}</span>
      <span className="clock__time">{time}</span>
    </div>
  );
}

// Editable placeholder — troque pelo depoimento real de um cliente/colega.
const TESTIMONIAL = {
  quote:
    "O trabalho do Bruno é consistentemente de alta qualidade. Entrega com cuidado, comunica bem e transforma requisitos em produtos sólidos. Recomendo sem hesitar.",
  author: "Cliente",
  role: "Depoimento de projeto",
};

export function Showcase({
  profile,
  skills,
}: {
  profile: Profile;
  skills: Skill[];
}) {
  const devSkills = skills
    .filter((s) => ["backend", "language", "database"].includes(s.category))
    .slice(0, 6);
  const designSkills = skills
    .filter((s) => ["frontend", "devops", "tools"].includes(s.category))
    .slice(0, 6);

  return (
    <section className="section showcase" id="sobre">
      <div className="container showcase__grid">
        {/* Left — intro + say hello + live clock */}
        <article className="card showcase__intro">
          <p className="showcase__intro-text">
            {profile.headline} com experiência em levar produtos do conceito ao
            lançamento.
          </p>
          <a href="#contato" className="btn btn--ghost showcase__hello">
            Say hello
          </a>
          <LiveClock />
        </article>

        {/* Center — testimonial (light surface) */}
        <article className="showcase__testimonial">
          <p className="showcase__quote">“{TESTIMONIAL.quote}”</p>
          <div className="showcase__author">
            <strong>{TESTIMONIAL.author}</strong>
            <span>{TESTIMONIAL.role}</span>
          </div>
        </article>

        {/* Right — dev + design stacks */}
        <div className="showcase__stacks">
          <article className="card showcase__stack">
            <h3 className="showcase__stack-title">Desenvolvimento web</h3>
            <p className="showcase__stack-sub">
              Backend e APIs com tecnologias modernas.
            </p>
            <ul className="tech-tiles">
              {devSkills.map((s) => (
                <li key={s.id} className="tech-tile" title={s.name}>
                  {s.name.slice(0, 2)}
                </li>
              ))}
            </ul>
          </article>

          <article className="card showcase__stack">
            <h3 className="showcase__stack-title">Interface & produto</h3>
            <p className="showcase__stack-sub">
              Do design à entrega, com foco em detalhe.
            </p>
            <ul className="tech-tiles">
              {designSkills.map((s) => (
                <li key={s.id} className="tech-tile tech-tile--alt" title={s.name}>
                  {s.name.slice(0, 2)}
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
