import { useEffect, useMemo, useState } from "react";
import CONTENT from "./content.js";
import { LangContext } from "./ctx.js";
import { store } from "./lib.js";
import useInteractions from "./hooks/useInteractions.js";
import useSmoothDetails from "./hooks/useSmoothDetails.js";
import useReveal from "./hooks/useReveal.js";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Roadmap from "./components/Roadmap.jsx";
import Skills from "./components/Skills.jsx";
import Blog from "./components/Blog.jsx";
import { Stats, Work, Principles, OpenSource, Community, Testimonials, Faq, Contact, Footer, CvFab } from "./components/Sections.jsx";

function initialLang() {
  const saved = store("lang");
  if (saved && CONTENT[saved]) return saved;
  return (navigator.language || "en").slice(0, 2) === "fr" ? "fr" : "en";
}

function initialTheme() {
  const t = store("theme");
  return t === "dark" || t === "light" ? t : null; // null = follow the system
}

export default function App() {
  const [lang, setLangState] = useState(initialLang);
  const [theme, setTheme] = useState(initialTheme);
  const d = CONTENT[lang];
  const ctx = useMemo(() => ({ C: CONTENT, d, lang }), [d, lang]);

  useInteractions();
  useSmoothDetails();
  useReveal();

  const setLang = (l) => { setLangState(l); store("lang", l); };

  useEffect(() => {
    document.documentElement.setAttribute("lang", lang);
    document.title = "Nour El Imen Hassine | " + (lang === "fr" ? "Ingénieure Logiciel" : "Software Engineer");
  }, [lang]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme) root.setAttribute("data-theme", theme);
    else root.removeAttribute("data-theme");
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta && theme) meta.setAttribute("content", theme === "dark" ? "#0e1315" : "#f6f4ef");
  }, [theme]);

  const toggleTheme = () => {
    const current = theme || (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    const next = current === "dark" ? "light" : "dark";
    setTheme(next);
    store("theme", next);
  };

  return (
    <LangContext.Provider value={ctx}>
      <a className="skip" href="#main">{d.ui.skip}</a>
      <Header lang={lang} setLang={setLang} onToggleTheme={toggleTheme} />
      <main id="main">
        <Hero />
        <Stats />
        <Roadmap />
        <Work />
        <Skills />
        <Principles />
        <OpenSource />
        <Community />
        <Blog />
        <Testimonials />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <CvFab />
    </LangContext.Provider>
  );
}
