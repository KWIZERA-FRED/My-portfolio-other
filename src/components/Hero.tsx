import { useEffect, useState } from "react";
import { profile } from "../data";

const links = ["hero", "about", "work", "services", "contact"];

const socialNames: Record<string, string> = {
  GH: "GitHub",
  IN: "LinkedIn",
  EM: "Email",
};

function Badge({ text }: { text: string }) {
  return (
    <svg className="badge" viewBox="0 0 120 120" aria-hidden="true">
      <defs>
        <path id="circ" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" />
      </defs>
      <circle cx="60" cy="60" r="58" fill="none" stroke="currentColor" strokeWidth="1" />
      <text fontSize="9" letterSpacing="2" fill="currentColor">
        <textPath href="#circ">{text.repeat(2)}</textPath>
      </text>
      <text x="60" y="68" textAnchor="middle" fontSize="22" fontWeight="700" fill="currentColor">
        {"</>"}
      </text>
    </svg>
  );
}

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("hero");

  // add background once the page scrolls
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // highlight the section currently in view
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    links.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // close mobile menu with Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={`nav ${scrolled ? "scrolled" : ""} ${open ? "open" : ""}`}>
      <div className="nav-inner">
        <a href="#hero" className="logo" onClick={close}>
          <span>✕</span>
          {profile.logo}
        </a>

        <nav id="menu" className="menu" aria-label="Main">
          {links.map((l) => (
            <a
              key={l}
              href={`#${l}`}
              className={active === l ? "active" : ""}
              onClick={close}
            >
              {l.toUpperCase()}
            </a>
          ))}
        </nav>

        <a href="#contact" className="nav-cta" onClick={close}>
          <span className="circle-btn">→</span>
          <span className="pill">HIRE ME</span>
        </a>

        <button
          className="burger"
          aria-label="Toggle menu"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}

export default function Hero() {
  return (
    <section id="hero" className="hero">
      <Nav />

      <div className="photo-wrap">
        <img
          className="hero-photo"
          src={profile.photo}
          alt="Portrait of Kwizera Iyera Fred"
          width={600}
          height={800}
        />
        <div className="hero-badge">
          <Badge text={profile.badge} />
        </div>
      </div>

      <div className="hero-text">
        
        <p className="tagline">{profile.tagline}</p>
        <h1>
          <span className="copy">©</span>
          {profile.firstName}
          <br />
          {profile.lastName}
        </h1>
        <div className="hero-actions">
          <a href="#work" className="pill">
            VIEW MY WORK
          </a>
          <a href="#contact" className="pill ghost">
            LET'S TALK
          </a>
        </div>
      </div>

      <ul className="socials">
        {Object.entries(profile.socials).map(([k, v]) => (
          <li key={k}>
            <a
              href={v}
              target={v.startsWith("mailto:") ? undefined : "_blank"}
              rel="noreferrer"
              aria-label={socialNames[k] ?? k}
              title={socialNames[k] ?? k}
            >
              {k}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}