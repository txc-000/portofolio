import { Halo } from "../components/Carving";

// Position of the pointer from -1 to 1, read by the hero layers in CSS.
function trackPointer({ currentTarget, clientX, clientY }) {
  currentTarget.style.setProperty("--mx", (clientX / window.innerWidth) * 2 - 1);
  currentTarget.style.setProperty("--my", (clientY / window.innerHeight) * 2 - 1);
}

export default function Hero({ profile, t }) {
  return (
    <section id="home" className="hero" onPointerMove={trackPointer}>
      <div className="hero-figure">
        <Halo />
        <img
          src="/images/portrait.webp"
          alt={`${t.portrait} ${profile.name}`}
          className="hero-portrait"
          fetchPriority="high"
        />
      </div>
      <h1 className="hero-name">
        <span className="sr-only">{profile.name}</span>
        <span className="hero-name-inner" aria-hidden="true">
          {[...profile.name].map((letter, i) => (
            <span key={i} className="hero-letter" style={{ "--i": i }}>
              {letter === " " ? "\u00a0" : letter}
            </span>
          ))}
        </span>
      </h1>
      <p className="hero-intro">
        {t.intro} <strong>{t.status}</strong>
      </p>
      <div className="hero-actions">
        <a href="#about" className="btn btn-solid">{t.readStory}</a>
        <a href="#resume" className="btn btn-line">{t.getResume}</a>
      </div>
    </section>
  );
}
