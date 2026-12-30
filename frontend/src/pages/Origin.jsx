import { Journey } from "../components/Carving";

// Where each caption stands along the drawing (0 to 520).
const CAPTION_X = [8, 125, 298, 408];

export default function Origin({ t }) {
  return (
    <section id="about" className="origin" aria-label={t.origin}>
      <div className="origin-stage">
        <span className="origin-moon" aria-hidden="true" />
        <div className="origin-world">
          {CAPTION_X.map((x, n) => (
            <p key={x} style={{ "--x": x }}>
              {t.captions[n].split(" ").map((word, i) => (
                <span key={i} style={{ "--i": i }}>
                  {word}{" "}
                </span>
              ))}
            </p>
          ))}
          <Journey />
        </div>
      </div>
    </section>
  );
}
