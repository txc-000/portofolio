import { story } from "../data/story";

// One stretch of the road that carries on from the drawing in Origin.
// The bend has the same curve as the "turn" easing in App.css, so the cursor stays on the line.
function Road() {
  const line = (
    <svg viewBox="0 0 100 100" preserveAspectRatio="none">
      <path d="M0 0C0 50 100 50 100 100" vectorEffect="non-scaling-stroke" />
    </svg>
  );
  return (
    <div className="road" aria-hidden="true">
      <div className="road-line">{line}</div>
      <div className="road-line road-lit">{line}</div>
      <span className="road-stop" />
      <svg className="road-cursor" viewBox="-3 -3 58 80">
        <path d="M0 0L0 62L16 47L27 72L40 66L29 42H52Z" />
      </svg>
    </div>
  );
}

export default function Work({ t, lang }) {
  return (
    <section id="projects" className="work">
      <h2 className="work-title">
        {t.thenCame} <span>2026</span>
      </h2>
      {story.map((chapter) => (
        <article key={chapter.image} className="chapter">
          <Road />
          <div className="chapter-text">
            <p className="chapter-when">{chapter[lang].when}</p>
            <h3>{chapter[lang].title}</h3>
            <p className="chapter-body">{chapter[lang].text}</p>
            {chapter.link && (
              <a href={chapter.link.url} target="_blank" rel="noreferrer" className="btn btn-line">
                {chapter.link.label}
              </a>
            )}
          </div>
          <div className="chapter-media">
            <img src={chapter.image} alt={chapter.alt} width="1400" height="788" loading="lazy" />
          </div>
        </article>
      ))}
    </section>
  );
}
