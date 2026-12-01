import { profile, services } from "../data";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-box">
        <h2>
          LET'S BRING
          <br />
          IDEAS TO LIFE
        </h2>
        <a href={`mailto:${profile.email}`} className="pill">
          CONTACT ME NOW
        </a>

        <div className="footer-cols">
          <div>
            <small>ESSENTIALS</small>
            <a href="#hero">HOME</a>
            <a href="#about">ABOUT ME</a>
            <a href="#work">MY WORK</a>
            <a href="#services">SERVICES</a>
            <a href="#contact">CONTACT ME</a>
          </div>
          <div className="center">
            <small>SERVICES</small>
            {services.map((s) => (
              <span key={s}>{s}</span>
            ))}
          </div>
          <div className="right">
            <small>SOCIAL INFO</small>
            <a href={profile.socials.GH} target="_blank" rel="noreferrer">
              GITHUB
            </a>
            <a href={profile.socials.IN} target="_blank" rel="noreferrer">
              LINKEDIN
            </a>
            <a href={profile.socials.EM}>EMAIL</a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} KWIZERA IYERA FRED. ALL RIGHTS RESERVED.
          </span>
        </div>
      </div>
    </footer>
  );
}