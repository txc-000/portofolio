import { IconMail } from "../components/icons";
import { socialIconFor } from "../utils/social";

export default function Contact({ profile, t }) {
  return (
    <footer id="contact" className="contact">
      <h2>{t.next}</h2>
      <p>{t.status} {t.invite}</p>
      <div className="contact-links">
        <a href={`mailto:${profile.email}`} className="btn btn-solid">
          <IconMail /> {profile.email}
        </a>
        {Object.entries(profile.social_links).map(([label, url]) => {
          const Icon = socialIconFor(label);
          return (
            <a key={label} href={url} target="_blank" rel="noreferrer" className="btn btn-line">
              <Icon /> {label === "github" ? "GitHub" : "LinkedIn"}
            </a>
          );
        })}
      </div>
      <p className="contact-copy">&copy; {new Date().getFullYear()} {profile.name}</p>
    </footer>
  );
}
