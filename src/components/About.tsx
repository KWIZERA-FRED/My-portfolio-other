import { about } from "../data";

export default function About() {
  return (
    <section id="about" className="about">
      <h2 className="big-title">ABOUT ME</h2>
      <div className="about-grid">
        {about.map((a, i) => (
          <div key={a.no} className={`about-item item-${i}`}>
            <small>{a.no}</small>
            <h3>{a.title}</h3>
            <p>{a.text}</p>
            {i === 2 && (
              <a href="#contact" className="pill dark">
                GET TO KNOW ME
              </a>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}