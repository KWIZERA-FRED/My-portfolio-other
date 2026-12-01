import { projects } from "../data";

export default function Work() {
  return (
    <section id="work" className="work">
      <h2 className="big-title light">SELECTED WORK</h2>
      <div className="work-grid">
        {projects.map((p, i) => (
          <a
            key={p.name}
            href={p.link}
            target="_blank"
            rel="noreferrer"
            className="work-card"
          >
            <span className="num">0{i + 1}</span>
            <h3>{p.name}</h3>
            <em>{p.stack}</em>
            <p>{p.text}</p>
            <span className="arrow">↗</span>
          </a>
        ))}
      </div>
    </section>
  );
}