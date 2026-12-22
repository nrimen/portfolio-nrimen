import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { useC } from "../ctx.js";
import { pad2, reduceMotion, openWork } from "../lib.js";
import Logo from "./Logo.jsx";
import { SiteLinks } from "./Bits.jsx";

export default function Roadmap() {
  const { d } = useC();
  const items = d.roadmap;
  const n = items.length;
  const [cur, setCur] = useState(0);
  const [hintGone, setHintGone] = useState(false);
  const pinRef = useRef(null);
  const cardsRef = useRef(null);
  const st = useRef({ pinned: false, seg: 0, current: 0, ticking: false, n });
  st.current.n = n;

  const setCurrent = useCallback((i) => {
    st.current.current = i;
    setCur(i);
  }, []);

  const update = useCallback(() => {
    const s = st.current;
    if (!s.n) return;
    if (s.pinned) {
      const top = pinRef.current.getBoundingClientRect().top;
      const total = (s.n - 1) * s.seg;
      const p = total ? Math.min(1, Math.max(0, (60 - top) / total)) : 0;
      setCurrent(Math.round(p * (s.n - 1)));
      setHintGone(p > 0.03);
    } else {
      setCurrent(Math.min(s.current, s.n - 1));
    }
  }, [setCurrent]);

  const layout = useCallback(() => {
    const s = st.current, pin = pinRef.current;
    if (!pin) return;
    s.pinned = window.innerWidth > 900 && window.innerHeight >= 560 && !reduceMotion;
    pin.classList.toggle("pinned", s.pinned);
    s.seg = window.innerHeight * 0.6;
    pin.style.height = s.pinned ? Math.max(0, s.n - 1) * s.seg + (window.innerHeight - 60) + "px" : "";
    update();
  }, [update]);

  const goStep = useCallback((i) => {
    const s = st.current;
    i = Math.max(0, Math.min(s.n - 1, i));
    if (s.pinned) {
      const pinTop = pinRef.current.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: pinTop - 60 + i * s.seg + (i === s.n - 1 ? 2 : 0), behavior: "smooth" });
    } else {
      setCurrent(i);
    }
  }, [setCurrent]);

  useEffect(() => {
    const onScroll = () => {
      const s = st.current;
      if (s.ticking) return;
      s.ticking = true;
      requestAnimationFrame(() => { s.ticking = false; update(); });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", layout);
    window.addEventListener("load", layout);
    layout();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", layout);
      window.removeEventListener("load", layout);
    };
  }, [layout, update]);

  useLayoutEffect(() => {
    if (!cardsRef.current) return;
    cardsRef.current.querySelectorAll(".rm-card").forEach((c, k) => {
      c.classList.toggle("is-active", k === cur);
      c.classList.toggle("is-prev", k < cur);
    });
  }, [cur, n, d]);

  const p = n > 1 ? cur / (n - 1) : 1;
  const sx = useRef(null);

  return (
    <section id="experience" className="roadmap-section">
      <div className="rm-pin" ref={pinRef}>
        <div className="rm-sticky">
          <div className="wrap rm-grid">
            <div className="rm-head">
              <h2>{d.ui.roadmapTitle}</h2>
              <p className="muted roadmap-intro">{d.ui.roadmapIntro}</p>
              <p className={"rm-hint" + (hintGone ? " gone" : "")}><span>{d.ui.scrollHint}</span> <b aria-hidden="true">↓</b></p>
              <ol className="rm-index" style={{ "--p": p }}>
                {items.map((s, i) => (
                  <li key={i}>
                    <button
                      type="button"
                      className={"rm-item" + (i === cur ? " active" : "") + (i < cur ? " done" : "")}
                      aria-current={i === cur ? "step" : undefined}
                      onClick={() => goStep(i)}
                    >
                      <span className="rm-y">{(s.period.match(/\d{4}/) || [""])[0]}</span>
                      <span className="rm-r">{s.title}</span>
                      {s.current && <span className="rm-now">{d.ui.now}</span>}
                    </button>
                  </li>
                ))}
              </ol>
            </div>
            <div
              className="rm-stage"
              tabIndex={0}
              aria-label="Roadmap"
              onKeyDown={(e) => {
                if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); goStep(st.current.current + 1); }
                if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); goStep(st.current.current - 1); }
              }}
              onTouchStart={(e) => { sx.current = e.touches[0].clientX; }}
              onTouchEnd={(e) => {
                if (sx.current === null) return;
                const dx = e.changedTouches[0].clientX - sx.current;
                sx.current = null;
                if (Math.abs(dx) > 45) goStep(st.current.current + (dx < 0 ? 1 : -1));
              }}
            >
              <div className="rm-cards" ref={cardsRef} aria-live="polite">
                {items.map((s, i) => (
                  <article key={i} className={"rm-card k-" + (s.kind || "work") + (s.current ? " current" : "")} aria-hidden={i !== cur}>
                    <span className="rm-bignum" aria-hidden="true">{pad2(i + 1)}</span>
                    <div className="rm-top"><Logo id={s.company} size="lg" /><span className="rm-when">{s.period}</span></div>
                    <h3>{s.title}</h3>
                    <p className="rm-org">{s.org}</p>
                    <p>{s.text}</p>
                    <SiteLinks keys={[s.company].concat(s.extra || [])} />
                    {s.open !== undefined && (
                      <a className="rm-more" href="#work" onClick={(e) => { e.preventDefault(); openWork(s.open); }}>
                        {d.ui.seeDetails + " ↓"}
                      </a>
                    )}
                  </article>
                ))}
              </div>
              <div className="rm-controls">
                <button type="button" className="rm-arrow" aria-label={d.ui.prev} disabled={cur <= 0} onClick={() => goStep(st.current.current - 1)}>←</button>
                <button type="button" className="rm-arrow" aria-label={d.ui.next} disabled={cur >= n - 1} onClick={() => goStep(st.current.current + 1)}>→</button>
                <span className="rm-count"><b>{pad2(cur + 1)}</b> / {pad2(n)}</span>
                <div className="rm-progress" aria-hidden="true"><i style={{ transform: "scaleX(" + p + ")" }} /></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
