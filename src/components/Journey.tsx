import { journey } from "../data";

export default function Journey() {
  return (
    <section className="journey">
      <div className="journey-head">
        <p className="mini">DESIGN PROTOTYPE</p>
        <h2>
          BUILT THROUGH
          <br />
          EXPERIENCE
        </h2>
      </div>
      <div className="journey-grid">
        {journey.map((j) => (
          <article key={j.year} className={`jcard ${j.variant}`}>
            <span className="year">{j.year}</span>
            <h4>{j.title}</h4>
            <p>{j.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}