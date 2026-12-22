import { Fragment, useRef, useState } from "react";
import { useC } from "../ctx.js";
import { pad2 } from "../lib.js";
import { TechIcon } from "./Bits.jsx";

export default function Skills() {
  const { d } = useC();
  const [i, setI] = useState(0);
  const btns = useRef([]);
  const groups = d.skills;
  const idx = Math.min(i, groups.length - 1);
  const g = groups[idx];

  const focusTab = (n) => { setI(n); btns.current[n] && btns.current[n].focus(); };

  return (
    <section id="skills-section" className="wrap block reveal">
      <h2>{d.ui.skillsTitle}</h2>
      <div className="sk">
        <div
          className="sk-tabs"
          role="tablist"
          onKeyDown={(e) => {
            if (e.key === "ArrowDown" || e.key === "ArrowRight") { e.preventDefault(); focusTab((idx + 1) % groups.length); }
            if (e.key === "ArrowUp" || e.key === "ArrowLeft") { e.preventDefault(); focusTab((idx - 1 + groups.length) % groups.length); }
          }}
        >
          {groups.map((x, k) => (
            <button
              key={k}
              ref={(el) => (btns.current[k] = el)}
              type="button"
              role="tab"
              className={"sk-tab" + (k === idx ? " active" : "")}
              aria-selected={k === idx}
              onClick={() => setI(k)}
              onMouseEnter={() => { if (window.matchMedia("(hover: hover)").matches) setI(k); }}
            >
              <span className="n">{pad2(k + 1)}</span>
              <span className="t">{x.group}</span>
              <span className="c">{x.items.split(/,\s*/).length}</span>
            </button>
          ))}
        </div>
        <div className="sk-panel" role="tabpanel">
          <Fragment key={idx}>
            <span className="sk-big" aria-hidden="true">{pad2(idx + 1)}</span>
            <h3>{g.group}</h3>
            <ul className="sk-chips">
              {g.items.split(/,\s*/).map((t, k) => (
                <li key={t} style={{ "--i": k }}>
                  <TechIcon name={t} />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </Fragment>
        </div>
      </div>
    </section>
  );
}
