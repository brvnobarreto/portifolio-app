const STACK = [
  "Node.js",
  "TypeScript",
  "React",
  "Express",
  "MySQL",
  "Docker",
];

export function LogoStrip() {
  return (
    <section className="logo-strip">
      <div className="container">
        <p className="logo-strip__label">Construído com</p>
        <ul className="logo-strip__list">
          {STACK.map((item) => (
            <li key={item} className="logo-strip__item">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
