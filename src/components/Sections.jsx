import { useEffect, useRef, useState } from "react";
import { useC } from "../ctx.js";
import { pad2, reduceMotion } from "../lib.js";
import Logo from "./Logo.jsx";
import { Tags, SiteLinks, contactItems } from "./Bits.jsx";

const stag = (i) => ({ "--i": i });

function StatValue({ text, phase }) {
  const [shown, setShown] = useState(text);
  useEffect(() => {
    if (phase !== "counting") { setShown(text); return; }
    const m = text.match(/^(\d+)(.*)$/);
    if (!m) { setShown(text); return; }
    const end = parseInt(m[1], 10), tail = m[2];
    let t0 = null, raf;
    setShown("0" + tail);
    const step = (t) => {
      if (t0 === null) t0 = t;
      const k = Math.min(1, (t - t0) / 1100);
      setShown(Math.round(end * (1 - Math.pow(1 - k, 3))) + tail);
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [text, phase]);
  return <dt>{shown}</dt>;
}

export function Stats() {
  const { d, lang } = useC();
  const ref = useRef(null);
  const [phase, setPhase] = useState("idle");
  useEffect(() => {
    if (reduceMotion || !("IntersectionObserver" in window)) return;
    let timer;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          setPhase("counting");
          timer = setTimeout(() => setPhase("done"), 1300);
          io.disconnect();
        }
      });
    }, { threshold: 0.4 });
    io.observe(ref.current);
    return () => { io.disconnect(); clearTimeout(timer); };
  }, []);
  return (
    <section id="numbers" className="wrap block reveal">
      <h2>{d.ui.numbersTitle}</h2>
      <dl ref={ref} key={lang} className="stag stats">
        {d.stats.map((s, i) => (
          <div className="stat" key={i} style={stag(i)}>
            <StatValue text={s.value} phase={phase} />
            <dd>{s.label}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/* ---------- selected work ---------- */
export function Work() {
  const { d, lang } = useC();
  return (
    <section id="work" className="wrap block reveal">
      <h2>{d.ui.workTitle}</h2>
      <div key={lang} className="stag work-list">
        {d.work.map((w, i) => (
          <details className="work" id={"work-" + w.id} key={w.id} style={stag(i)}>
            <summary>
              <span className="num">{pad2(i + 1)}</span>
              <div>
                <div className="w-head">
                  <h3>{w.title}</h3>
                  {w.status === "ongoing" && (
                    <span className="pill live"><i aria-hidden="true" /><span>{d.ui.ongoing}</span></span>
                  )}
                </div>
                <p className="sum">{w.summary}</p>
                <p className="meta"><Logo id={w.company} size="sm" /><span>{w.role + " · " + w.period}</span></p>
              </div>
              <span className="more">{d.ui.learnMore}</span>
            </summary>
            <div className="detail">
              <div className="ca">
                <div><h4>{d.ui.challenge}</h4><p>{w.challenge}</p></div>
                <div><h4>{d.ui.approach}</h4><p>{w.approach}</p></div>
              </div>
              {w.now && (
                <p className="w-now">
                  <span className="pill live"><i aria-hidden="true" /><span>{d.ui.rightNow}</span></span>
                  <span>{w.now}</span>
                </p>
              )}
              <Tags items={w.stack} />
              <SiteLinks keys={[w.company].concat(w.extra || [])} />
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}

export function Principles() {
  const { d, lang } = useC();
  return (
    <section id="principles" className="wrap block reveal">
      <h2>{d.ui.principlesTitle}</h2>
      <ol key={lang} className="stag principles">
        {d.principles.map((p, i) => (
          <li className="pr-li" key={i} style={stag(i)}>
            <span className="pr-n" aria-hidden="true">{pad2(i + 1)}</span>
            <h3>{p.title}</h3>
            <p>{p.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function OpenSource() {
  const { C, d, lang } = useC();
  const s = d.agentSkills;
  return (
    <section id="opensource" className="wrap block reveal">
      <h2>{d.ui.skillsRepoTitle}</h2>
      <div key={lang} className="stag agent-skills">
        <div className="as-head" style={stag(0)}>
          <h3>{s.title}</h3>
          <p>{s.text}</p>
          <div className="as-links">
            <a className="btn" href={C.links.skillsRepo} target="_blank" rel="noopener noreferrer">{d.ui.viewRepo + " ↗"}</a>
            <a className="btn" href={C.links.skillsDirectory} target="_blank" rel="noopener noreferrer">SkillsDirectory ↗</a>
            <a className="btn" href={C.links.skillsMp} target="_blank" rel="noopener noreferrer">SkillsMP ↗</a>
          </div>
        </div>
        <ul className="as-list" style={stag(1)}>
          {s.items.map((it) => {
            const audit = /audit|review/.test(it.name);
            return (
              <li key={it.name} className={audit ? "audit" : "build"}>
                <div className="as-top"><code>{it.name}</code><em className="as-kind">{audit ? d.ui.kindAudit : d.ui.kindBuild}</em></div>
                <span>{it.text}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export function Community() {
  const { d, lang } = useC();
  const c = d.community;
  return (
    <section id="community" className="wrap block reveal">
      <h2>{d.ui.communityTitle}</h2>
      <p className="muted">{c.intro}</p>
      <div key={lang} className="stag community">
        {c.items.map((it, i) => (
          <article className="cm-card" key={i} style={stag(i)}>
            <div className="cm-top">
              <Logo id={it.company} size="lg" />
              <div>
                <span className="rm-when">{it.period}</span>
                <h3>{it.role}</h3>
                <p className="rm-org">{it.org}</p>
              </div>
            </div>
            <p className="cm-sum">{it.summary}</p>
            <div className="ca">
              <div><h4>{d.ui.challenge}</h4><p>{it.challenge}</p></div>
              <div><h4>{d.ui.approach}</h4><p>{it.approach}</p></div>
            </div>
            <Tags items={it.tags} />
          </article>
        ))}
        <figure className="cm-poster tilt" style={stag(c.items.length)}>
          <img src={c.poster.src} alt={c.poster.alt} loading="lazy" />
        </figure>
      </div>
    </section>
  );
}

export function Testimonials() {
  const { C, d, lang } = useC();
  const formRef = useRef(null);
  const [status, setStatus] = useState({ text: "", cls: "" });
  const [sending, setSending] = useState(false);
  const items = d.testimonials || [];

  function onSubmit(e) {
    e.preventDefault();
    const f = formRef.current;
    const data = { name: f.name.value.trim(), role: f.role.value.trim(), message: f.message.value.trim() };
    setStatus({ text: "", cls: "" });
    if (!data.name || !data.role || !data.message) { f.reportValidity && f.reportValidity(); return; }
    const ep = C.links.formEndpoint;
    if (!ep) {
      const body = data.message + "\n\n" + data.name + "\n" + data.role;
      window.location.href = "mailto:" + C.links.email + "?subject=" + encodeURIComponent("Testimonial: " + data.name) + "&body=" + encodeURIComponent(body);
      return;
    }
    setSending(true);
    setStatus({ text: d.ui.fSending, cls: "" });
    fetch(ep, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(data) })
      .then((r) => { if (!r.ok) throw new Error(r.status); setStatus({ text: d.ui.fThanks, cls: "ok" }); f.reset(); })
      .catch(() => setStatus({ text: d.ui.fErr, cls: "err" }))
      .then(() => setSending(false));
  }

  return (
    <section id="testimonials" className="wrap block reveal">
      <h2>{d.ui.testiTitle}</h2>
      <p className="muted">{d.ui.testiIntro}</p>
      <div className="testi">
        <div className="testi-list" key={lang}>
          {items.length ? (
            items.map((t, i) => (
              <figure className="testi-card" key={i}>
                <span className="q" aria-hidden="true">{"\u201C"}</span>
                <blockquote>{t.text}</blockquote>
                <figcaption><b>{t.name}</b><span>{t.role}</span></figcaption>
              </figure>
            ))
          ) : (
            <div className="testi-empty">
              <span className="q" aria-hidden="true">{"\u201C"}</span>
              <p>{d.ui.testiEmpty}</p>
            </div>
          )}
        </div>
        <form ref={formRef} className="testi-form" noValidate onSubmit={onSubmit}>
          <h3>{d.ui.testiFormTitle}</h3>
          <label><span>{d.ui.fName}</span><input name="name" required maxLength={80} autoComplete="name" /></label>
          <label><span>{d.ui.fRole}</span><input name="role" required maxLength={120} /></label>
          <label><span>{d.ui.fMsg}</span><textarea name="message" required rows={5} maxLength={900} /></label>
          <button type="submit" className="btn primary" disabled={sending}>{d.ui.fSend}</button>
          <p className="muted tf-note">{d.ui.fNote}</p>
          <p className={"tf-status " + status.cls} role="status" aria-live="polite">{status.text}</p>
        </form>
      </div>
    </section>
  );
}

export function Faq() {
  const { d, lang } = useC();
  const cols = [[], []];
  d.faq.forEach((f, i) => cols[i % 2].push([f, i]));
  return (
    <section id="faq" className="wrap block reveal">
      <h2>{d.ui.faqTitle}</h2>
      <div className="faq" key={lang}>
        {cols.map((col, c) => (
          <div className="faq-col" key={c}>
            {col.map(([f, i]) => (
              <details className="faq-item" key={i} style={{ "--o": i }}>
                <summary>
                  <span className="fq-n">{pad2(i + 1)}</span>
                  <span className="fq-q">{f.q}</span>
                  <i className="fq-i" aria-hidden="true" />
                </summary>
                <div className="faq-a"><p>{f.a}</p></div>
              </details>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

export function Contact() {
  const { C, d, lang } = useC();
  const items = contactItems(C.links);
  return (
    <section id="contact" className="wrap block close reveal">
      <p className="tagline">{d.closing.tagline}</p>
      <h2>{d.ui.contactTitle}</h2>
      <p className="muted">{d.closing.text}</p>
      <div key={lang} className="stag contact-links">
        {items.map(([label, href], i) => (
          <a key={label} className={"btn" + (i === 0 ? " primary" : "")} href={href} style={stag(i)}
            {...(href.indexOf("mailto:") !== 0 ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
            {label}
          </a>
        ))}
      </div>
    </section>
  );
}

export function Footer() {
  const { C, d } = useC();
  const items = contactItems(C.links);
  return (
    <footer className="site-footer">
      <div className="wrap foot">
        <div>
          <strong>Nour El Imen Hassine</strong>
          <p className="muted">{d.hero.eyebrow.split("·")[0].trim()}</p>
        </div>
        <div>
          <h4>{d.ui.footerLinks}</h4>
          <ul>
            {[["work", "#work"], ["experience", "#experience"], ["writing", "#writing"], ["contact", "#contact"]].map(([k, h]) => (
              <li key={k}><a href={h}>{d.ui.nav[k]}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <h4>{d.ui.footerConnect}</h4>
          <ul>
            {items.map(([label, href]) => (
              <li key={label}>
                <a href={href} {...(href.indexOf("mailto:") !== 0 ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{label}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="wrap copy">
        <span>© {new Date().getFullYear()} Nour El Imen Hassine. {d.ui.rights}</span>
      </div>
    </footer>
  );
}

export function CvFab() {
  const { d, lang } = useC();
  return (
    <a className="cv-fab" href={"/assets/cv/Nour_El_Imen_Hassine_CV_" + (lang === "fr" ? "FR" : "EN") + ".pdf"} download aria-label={d.ui.cv}>
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 3v12m0 0 4.5-4.5M12 15l-4.5-4.5M5 19h14" />
      </svg>
      <span>{d.ui.cv}</span>
    </a>
  );
}
