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

function Split({ split, t }) {
  return (
    <table>
      <caption>{t.caption}</caption>
      <thead>
        <tr>
          <th scope="col">{t.size}</th>
          {split.sizes.map((size) => <th key={size} scope="col">{size}</th>)}
          <th scope="col">{t.total}</th>
        </tr>
      </thead>
      <tbody>
        {split.pairs.map((pairs, i) => (
          <tr key={t.rows[i]}>
            <th scope="row">{t.rows[i]}</th>
            {pairs.map((n, j) => <td key={split.sizes[j]}>{n}</td>)}
            <td>{pairs.reduce((a, b) => a + b)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

// The problem behind a project, opened by clicking its question.
function How({ how, split, t }) {
  return (
    <details className="how">
      <summary>{how.question}</summary>
      <dl>
        {how.answers.map((answer, i) => (
          <div key={t.answers[i]}>
            <dt>{t.answers[i]}</dt>
            <dd>{answer}</dd>
          </div>
        ))}
      </dl>
      {split && <Split split={split} t={t.split} />}
    </details>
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
            {chapter[lang].how && <How how={chapter[lang].how} split={chapter.split} t={t} />}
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
