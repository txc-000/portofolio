const SECTIONS = ["about", "projects", "resume", "contact"];

export default function Navbar({ t, lang, onSwitch }) {
  return (
    <header className="nav">
      <nav aria-label={t.menu}>
        {SECTIONS.map((id) => (
          <a key={id} href={`#${id}`}>
            {t.nav[id]}
          </a>
        ))}
        <button type="button" onClick={onSwitch} aria-label={t.switchTo}>
          {lang === "en" ? "ID" : "EN"}
        </button>
      </nav>
      <span className="nav-progress" aria-hidden="true" />
    </header>
  );
}
