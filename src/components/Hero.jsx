import { Fragment, useEffect, useState } from "react";
import { useC } from "../ctx.js";
import { asset, reduceMotion } from "../lib.js";
import Logo from "./Logo.jsx";

function Typed({ text }) {
  const [shown, setShown] = useState(reduceMotion ? text : "");
  const [done, setDone] = useState(false);
  useEffect(() => {
    if (reduceMotion) { setShown(text); return; }
    let i = 0, timer;
    setShown("");
    setDone(false);
    const step = () => {
      i++;
      setShown(text.slice(0, i));
      if (i < text.length) timer = setTimeout(step, 55 + Math.random() * 55);
      else timer = setTimeout(() => setDone(true), 2200);
    };
    timer = setTimeout(step, 500);
    return () => clearTimeout(timer);
  }, [text]);
  return (
    <p className={"eyebrow" + (reduceMotion ? "" : " typing") + (done ? " done" : "")} aria-label={text}>
      {shown}
    </p>
  );
}

export default function Hero() {
  const { C, d, lang } = useC();
  const [portraitOk, setPortraitOk] = useState(true);
  const words = d.hero.title.trim().split(/\s+/);
  return (
    <section id="top" className="hero wrap">
      <div className="hero-text">
        <Typed text={d.hero.eyebrow} />
        <h1 key={lang}>
          {words.map((w, i) => (
            <Fragment key={i}>
              <span className="w">
                <span className="wi" style={{ animationDelay: 0.12 + i * 0.07 + "s" }}>{w}</span>
              </span>
              {i < words.length - 1 ? " " : ""}
            </Fragment>
          ))}
        </h1>
        <p className="lead">{d.hero.bio}</p>
        <div className="actions">
          <a className="btn primary" href={"mailto:" + C.links.email}>{d.hero.cta}</a>
          <a className="btn" href="#work">{d.hero.cta2}</a>
        </div>
      </div>
      <div className="hero-visual">
        <figure className="portrait" aria-hidden="true">
          <span className="initials">NH</span>
          {portraitOk && <img src={asset("portrait.jpg")} alt="" width="360" height="450" onError={() => setPortraitOk(false)} />}
        </figure>
        <div id="hero-chips" key={lang}>
          {d.hero.chips.map((c, i) => (
            <div key={i} className={"chip chip-" + c.pos}>
              {c.icon === "dot" ? <i className="dot" aria-hidden="true" /> : c.icon === "pin" ? <span className="pin" aria-hidden="true">⌖</span> : <Logo id={c.icon} size="xs" />}
              <span>{c.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
