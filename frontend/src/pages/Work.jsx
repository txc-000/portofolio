import { story } from "../data/story";

export default function Work({ t, lang }) {
  return (
    <section id="projects" className="work">
      <h2 className="work-title">
        {t.thenCame} <span>2026</span>
      </h2>
      {story.map((chapter) => (
        <article key={chapter.image} className="chapter">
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
