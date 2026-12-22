import { useC } from "../ctx.js";

export function Tags({ items }) {
  return (
    <ul className="tags">
      {items.map((s) => (
        <li key={s}>{s}</li>
      ))}
    </ul>
  );
}

export function SiteLinks({ keys }) {
  const { C, d } = useC();
  const rows = (keys || []).filter((k) => C.sites && C.sites[k]);
  if (!rows.length) return null;
  return (
    <div className="site-links">
      {rows.map((k) => (
        <a key={k} className="site-link" href={C.sites[k]} target="_blank" rel="noopener noreferrer">
          {d.ui.visit + " " + C.names[k] + " ↗"}
        </a>
      ))}
    </div>
  );
}

export function TechIcon({ name }) {
  const { C } = useC();
  const key = C.iconMap[name.toLowerCase()];
  const ic = key && C.icons[key];
  const vb = (ic && ic.v) || 24;
  if (!ic) {
    return (
      <svg className="ti" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" fill="currentColor" opacity=".15" />
      </svg>
    );
  }
  return (
    <svg className="ti" viewBox={"0 0 " + vb + " " + vb} aria-hidden="true">
      {ic.s ? (
        <path d={ic.p} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      ) : (
        <path d={ic.p} fill={ic.c ? "#" + ic.c : "currentColor"} />
      )}
    </svg>
  );
}

export function contactItems(L) {
  const items = [
    ["Email", "mailto:" + L.email],
    ["LinkedIn", L.linkedin],
    ["Medium", L.medium],
  ];
  if (L.devto && L.devto.indexOf("your-handle") === -1) items.push(["dev.to", L.devto]);
  if (L.github) items.push(["GitHub", L.github]);
  return items;
}
