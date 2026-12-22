import { useEffect } from "react";
import { reduceMotion } from "../lib.js";

// Pointer effects for desktop with a mouse: card spotlight, tilt, global aura + ring,
// magnetic buttons and the hero glow / portrait tilt.
export default function useInteractions() {
  useEffect(() => {
    const fine = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!fine || reduceMotion) return;

    const cleanups = [];
    const on = (target, type, fn, opts) => {
      target.addEventListener(type, fn, opts);
      cleanups.push(() => target.removeEventListener(type, fn, opts));
    };

    const SPOT = ".work summary, .testi-card, .blog-card, .pr-li, .stat, .rm-card, .p-card, .btn, .tags li, .foot a, .lang button, .icon-btn, .status, .cm-card";
    on(document, "pointermove", (e) => {
      let t = e.target.closest && e.target.closest(SPOT);
      while (t) {
        const r = t.getBoundingClientRect();
        t.style.setProperty("--mx", e.clientX - r.left + "px");
        t.style.setProperty("--my", e.clientY - r.top + "px");
        if (!t.classList.contains("spot")) t.classList.add("spot");
        t = t.parentElement && t.parentElement.closest(SPOT);
      }
    }, { passive: true });

    // generic tilt
    on(document, "pointermove", (e) => {
      const t = e.target.closest && e.target.closest(".tilt");
      if (!t) return;
      const r = t.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
      t.classList.add("tilting");
      t.style.setProperty("--ry", (px * 8).toFixed(2) + "deg");
      t.style.setProperty("--rx", (-py * 8).toFixed(2) + "deg");
    }, { passive: true });
    on(document, "pointerout", (e) => {
      const t = e.target.closest && e.target.closest(".tilt");
      if (t && !t.contains(e.relatedTarget)) {
        t.classList.remove("tilting");
        t.style.setProperty("--ry", "0deg");
        t.style.setProperty("--rx", "0deg");
      }
    });

    // global cursor aura + trailing ring
    const aura = document.createElement("div");
    aura.className = "aura";
    aura.setAttribute("aria-hidden", "true");
    const ring = document.createElement("div");
    ring.className = "cursor-ring";
    ring.setAttribute("aria-hidden", "true");
    document.body.appendChild(aura);
    document.body.appendChild(ring);
    cleanups.push(() => { aura.remove(); ring.remove(); });

    let mx = 0, my = 0, ax = 0, ay = 0, qx = 0, qy = 0, raf = 0;
    cleanups.push(() => cancelAnimationFrame(raf));
    function loop() {
      ax += (mx - ax) * 0.1; ay += (my - ay) * 0.1;
      qx += (mx - qx) * 0.3; qy += (my - qy) * 0.3;
      aura.style.transform = "translate3d(" + ax.toFixed(1) + "px," + ay.toFixed(1) + "px,0)";
      ring.style.transform = "translate3d(" + qx.toFixed(1) + "px," + qy.toFixed(1) + "px,0)";
      const moving = Math.abs(mx - ax) > 0.4 || Math.abs(my - ay) > 0.4 || Math.abs(mx - qx) > 0.4 || Math.abs(my - qy) > 0.4;
      raf = moving ? requestAnimationFrame(loop) : 0;
    }
    on(document, "pointermove", (e) => {
      if (!aura.classList.contains("on")) {
        ax = qx = mx = e.clientX; ay = qy = my = e.clientY;
        aura.classList.add("on"); ring.classList.add("on");
      }
      mx = e.clientX; my = e.clientY;
      ring.classList.toggle("big", !!(e.target.closest && e.target.closest("a, button, summary, .spot, input")));
      if (!raf) raf = requestAnimationFrame(loop);
    }, { passive: true });
    on(document.documentElement, "mouseleave", () => { aura.classList.remove("on"); ring.classList.remove("on"); });

    // magnetic buttons
    on(document, "pointermove", (e) => {
      const b = e.target.closest && e.target.closest(".btn");
      if (!b) return;
      const r = b.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) * 0.18;
      const dy = (e.clientY - (r.top + r.height / 2)) * 0.28;
      b.style.transform = "translate(" + dx.toFixed(1) + "px," + dy.toFixed(1) + "px)";
    }, { passive: true });
    on(document, "pointerout", (e) => {
      const b = e.target.closest && e.target.closest(".btn");
      if (b && !b.contains(e.relatedTarget)) b.style.transform = "";
    });

    // hero: glow follows the cursor, portrait tilts
    const hero = document.getElementById("top");
    const portrait = hero && hero.querySelector(".portrait");
    if (hero && portrait) {
      on(hero, "pointermove", (e) => {
        const r = hero.getBoundingClientRect();
        hero.style.setProperty("--hx", e.clientX - r.left + "px");
        hero.style.setProperty("--hy", e.clientY - r.top + "px");
        const pr = portrait.getBoundingClientRect();
        const px = (e.clientX - pr.left) / pr.width - 0.5;
        const py = (e.clientY - pr.top) / pr.height - 0.5;
        const near = Math.abs(px) < 1.1 && Math.abs(py) < 1.1;
        portrait.classList.toggle("tilting", near);
        portrait.style.setProperty("--ry", (near ? px * 9 : 0).toFixed(2) + "deg");
        portrait.style.setProperty("--rx", (near ? -py * 9 : 0).toFixed(2) + "deg");
        portrait.style.setProperty("--gx", (px + 0.5) * 100 + "%");
        portrait.style.setProperty("--gy", (py + 0.5) * 100 + "%");
      }, { passive: true });
      on(hero, "pointerleave", () => {
        portrait.classList.remove("tilting");
        portrait.style.setProperty("--ry", "0deg");
        portrait.style.setProperty("--rx", "0deg");
      });
    }

    return () => cleanups.forEach((fn) => fn());
  }, []);
}
