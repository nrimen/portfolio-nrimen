import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { useC } from "../ctx.js";
import { reduceMotion } from "../lib.js";

const BL_MS = 4000;

function Thumb({ src }) {
  const [ok, setOk] = useState(true);
  return (
    <div className="thumb">
      {src && ok && <img src={src} alt="" loading="lazy" referrerPolicy="no-referrer" draggable="false" onError={() => setOk(false)} />}
    </div>
  );
}

export default function Blog() {
  const { C, d } = useC();
  const items = useMemo(
    () => d.writing.items.slice().sort((a, b) => (b.ts || "").localeCompare(a.ts || "")),
    [d]
  );
  const n = items.length;
  const [i, setI] = useState(0);
  const [hover, setHover] = useState(false);
  const [tick, setTick] = useState(0);
  const trackRef = useRef(null);
  const sx = useRef(null);
  const cur = Math.min(i, Math.max(0, n - 1));

  const go = (k) => { if (n) setI(((k % n) + n) % n); };

  useEffect(() => {
    if (reduceMotion || hover || n < 2) return;
    const t = setTimeout(() => {
      if (document.hidden) setTick((x) => x + 1);
      else setI((x) => (x + 1) % n);
    }, BL_MS);
    return () => clearTimeout(t);
  }, [cur, hover, tick, n]);

  useEffect(() => {
    const onVis = () => { if (!document.hidden) setTick((x) => x + 1); };
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  useLayoutEffect(() => {
    if (!trackRef.current) return;
    const half = Math.floor(n / 2);
    Array.prototype.forEach.call(trackRef.current.children, (c, k) => {
      const o = ((k - cur + n + half) % n) - half;
      c.style.setProperty("--o", o);
      c.classList.toggle("is-active", o === 0);
      c.classList.toggle("far", Math.abs(o) > 1);
      c.tabIndex = o === 0 ? 0 : -1;
    });
  }, [cur, n, items]);

  return (
    <section id="writing" className="wrap block reveal">
      <h2>{d.ui.writingTitle}</h2>
      <p className="muted">{d.writing.intro}</p>
      <div
        className={"bl" + (hover ? " paused" : "")}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        onFocus={() => setHover(true)}
        onBlur={() => setHover(false)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") { e.preventDefault(); go(cur + 1); }
          if (e.key === "ArrowLeft") { e.preventDefault(); go(cur - 1); }
        }}
      >
        <div
          className="bl-stage"
          onTouchStart={(e) => { sx.current = e.touches[0].clientX; }}
          onTouchEnd={(e) => {
            if (sx.current === null) return;
            const dx = e.changedTouches[0].clientX - sx.current;
            sx.current = null;
            if (Math.abs(dx) > 45) go(cur + (dx < 0 ? 1 : -1));
          }}
        >
          <div className="bl-track" ref={trackRef}>
            {items.map((a, k) => (
              <a
                key={a.href}
                className="blog-card"
                href={a.href}
                target="_blank"
                rel="noopener noreferrer"
                draggable="false"
                onClick={(e) => { if (k !== cur) { e.preventDefault(); go(k); } }}
              >
                <Thumb src={a.img} />
                <div className="body">
                  <span className="d">{a.date || ""}</span>
                  <h3>{a.title}</h3>
                  <p>{a.description || ""}</p>
                  <span className="go">{d.ui.read + " ↗"}</span>
                </div>
              </a>
            ))}
          </div>
        </div>
        <div className="bl-controls">
          <button type="button" className="rm-arrow" aria-label={d.ui.prevItem} onClick={() => go(cur - 1)}>←</button>
          <button type="button" className="rm-arrow" aria-label={d.ui.nextItem} onClick={() => go(cur + 1)}>→</button>
          <div className="bl-dots">
            {items.map((a, k) => (
              <button key={a.href} type="button" className={"bl-dot" + (k === cur ? " active" : "")} aria-label={a.title} onClick={() => go(k)} />
            ))}
          </div>
          <div className="bl-timer" aria-hidden="true"><i key={cur + "-" + tick + "-" + hover} /></div>
          <a className="btn" href={C.links.medium} target="_blank" rel="noopener noreferrer">{d.ui.blogMore + " ↗"}</a>
        </div>
      </div>
    </section>
  );
}
