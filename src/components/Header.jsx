import { useEffect, useRef, useState } from "react";
import { useC } from "../ctx.js";

const LINKS = [
  ["experience", "roadmap"],
  ["work", "work"],
  ["skills-section", "skills"],
  ["opensource", "opensource"],
  ["writing", "writing"],
];

export default function Header({ lang, setLang, onToggleTheme }) {
  const { d } = useC();
  const [active, setActive] = useState(null);
  const [hot, setHot] = useState(null);
  const [open, setOpen] = useState(false);
  const navRef = useRef(null);
  const indRef = useRef(null);
  const barRef = useRef(null);
  const linkRefs = useRef([]);

  useEffect(() => {
    let tick = false;
    const upd = () => {
      tick = false;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (barRef.current) barRef.current.style.transform = "scaleX(" + (max > 0 ? Math.min(1, window.scrollY / max) : 0) + ")";
    };
    const onScroll = () => { if (!tick) { tick = true; requestAnimationFrame(upd); } };
    window.addEventListener("scroll", onScroll, { passive: true });
    upd();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) setActive(en.target.id); });
    }, { rootMargin: "-40% 0px -55% 0px" });
    LINKS.forEach(([id]) => { const s = document.getElementById(id); if (s) spy.observe(s); });
    return () => spy.disconnect();
  }, []);

  useEffect(() => {
    const place = () => {
      const ind = indRef.current;
      if (!ind) return;
      const idx = hot !== null ? hot : LINKS.findIndex(([id]) => id === active);
      const a = linkRefs.current[idx];
      if (!a || window.innerWidth <= 900) { ind.style.opacity = 0; return; }
      ind.style.opacity = 1;
      ind.style.width = a.offsetWidth + "px";
      ind.style.transform = "translateX(" + a.offsetLeft + "px)";
    };
    place();
    const t = setTimeout(place, 0);
    window.addEventListener("resize", place);
    return () => { clearTimeout(t); window.removeEventListener("resize", place); };
  }, [active, hot, lang]);

  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="site-header">
      <i className="scrollbar" ref={barRef} aria-hidden="true" />
      <div className="wrap bar">
        <a href="#top" className="brand" aria-label="Nour El Imen">
          <span>Nour El Imen Ha</span>
          <b className="brand-dot" aria-hidden="true">.</b>
        </a>
        <nav
          id="nav"
          ref={navRef}
          className={"nav" + (open ? " open" : "")}
          aria-label="Main"
          onClick={(e) => { if (e.target.tagName === "A") setOpen(false); }}
          onMouseLeave={() => setHot(null)}
        >
          <span className="nav-ind" ref={indRef} aria-hidden="true" />
          {LINKS.map(([id, key], i) => (
            <a
              key={id}
              href={"#" + id}
              ref={(el) => (linkRefs.current[i] = el)}
              className={(active === id ? "active" : "") + (hot === i ? " hot" : "")}
              onMouseEnter={() => setHot(i)}
            >
              {d.ui.nav[key]}
            </a>
          ))}
        </nav>
        <div className="tools">
          <a className="btn primary nav-cta" href="#contact">
            <span>{d.ui.nav.contact}</span> ↗
          </a>
          <div className="lang" role="group" aria-label="Language">
            {["en", "fr"].map((l) => (
              <button key={l} type="button" aria-pressed={lang === l} onClick={() => setLang(l)}>
                {l.toUpperCase()}
              </button>
            ))}
          </div>
          <button type="button" className="icon-btn" aria-label={d.ui.theme} onClick={onToggleTheme}>
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
            </svg>
          </button>
          <button type="button" className="icon-btn menu-btn" aria-expanded={open} aria-controls="nav" aria-label={d.ui.menu} onClick={() => setOpen((o) => !o)}>
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
