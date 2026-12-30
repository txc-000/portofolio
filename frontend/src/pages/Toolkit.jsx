import { techIconFor } from "../utils/techIconFor";

export default function Toolkit({ profile, t, lang }) {
  return (
    <section id="skills" className="toolkit">
      <h2>{t.tools}</h2>
      <ul className="tools">
        {[...profile.skills, ...profile.tools].map((item) => {
          const Icon = techIconFor(item);
          return (
            <li key={item}>
              <Icon className="tool-icon" aria-hidden="true" />
              {item}
            </li>
          );
        })}
      </ul>
      <h3>{t.certified}</h3>
      <ul className="certs">
        {profile.certifications.map((cert) => (
          <li key={cert.name}>
            <span>{lang === "id" ? cert.name_id : cert.name}</span>
            <span>
              {cert.issuer}, {cert.year}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
