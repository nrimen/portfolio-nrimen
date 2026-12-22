import { useState } from "react";
import { useC } from "../ctx.js";
import { asset } from "../lib.js";

const EXT = ["svg", "png", "webp", "jpg"];

export default function Logo({ id, size }) {
  const { C } = useC();
  const L = C.logos && C.logos[id];
  const [i, setI] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [wide, setWide] = useState(false);
  if (!L) return null;
  return (
    <span className={"logo" + (size ? " " + size : "") + (loaded ? " has-img" : "") + (wide ? " wide" : "")} title={L.name}>
      <b aria-hidden="true">{L.mono}</b>
      {i < EXT.length && (
        <img
          key={i}
          alt={L.name}
          loading="lazy"
          src={asset("logos/" + id + "." + EXT[i])}
          onError={() => setI((x) => x + 1)}
          onLoad={(e) => {
            setLoaded(true);
            if (e.target.naturalWidth / e.target.naturalHeight > 1.6) setWide(true);
          }}
        />
      )}
    </span>
  );
}
