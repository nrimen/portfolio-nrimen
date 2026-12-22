export const pad2 = (n) => (n < 10 ? "0" : "") + n;

export function store(key, value) {
  try {
    if (value === undefined) return localStorage.getItem(key);
    localStorage.setItem(key, value);
  } catch (e) {
    return null;
  }
}

export const reduceMotion =
  typeof window !== "undefined" && !!window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const asset = (p) => "/assets/" + p;

export function openWork(id) {
  const det = id ? document.getElementById("work-" + id) : null;
  const target = det || document.getElementById("work");
  target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  if (det && !det.open) setTimeout(() => det.querySelector("summary").click(), reduceMotion ? 0 : 650);
}
