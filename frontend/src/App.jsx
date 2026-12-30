import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import { Gate } from "./components/Carving";
import Hero from "./pages/Hero";
import Origin from "./pages/Origin";
import Work from "./pages/Work";
import Toolkit from "./pages/Toolkit";
import Resume from "./pages/Resume";
import Contact from "./pages/Contact";
import { profile, experiences } from "./data/content";
import { TEXT } from "./data/text";
import "./App.css";

// The visitor's earlier choice, otherwise the language of their browser.
function initialLang() {
  try {
    const saved = localStorage.getItem("lang");
    if (saved in TEXT) return saved;
  } catch {
    // storage can be blocked; the browser language still works
  }
  return navigator.language.startsWith("id") ? "id" : "en";
}

export default function App() {
  const [lang, setLang] = useState(initialLang);
  const t = TEXT[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // The browser looks for the #section before React has drawn it.
  useEffect(() => {
    document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });
  }, []);

  function switchLang() {
    const next = lang === "en" ? "id" : "en";
    setLang(next);
    try {
      localStorage.setItem("lang", next);
    } catch {
      // not remembered, but the page still switches
    }
  }

  return (
    <>
      <Gate />
      <Navbar t={t} lang={lang} onSwitch={switchLang} />
      <main>
        <Hero profile={profile} t={t} />
        <Origin t={t} />
        <Work t={t} lang={lang} />
        <Toolkit profile={profile} t={t} lang={lang} />
        <Resume profile={profile} experiences={experiences} t={t} lang={lang} />
      </main>
      <Contact profile={profile} t={t} />
    </>
  );
}
