import { services } from "../data";

export default function Services() {
  return (
    <section id="services" className="services">
      <h2 className="big-title">SERVICES</h2>
      <ul>
        {services.map((s, i) => (
          <li key={s}>
            <small>0{i + 1}</small>
            <span>{s}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}