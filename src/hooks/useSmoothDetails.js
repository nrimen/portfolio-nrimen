import { useEffect } from "react";
import { reduceMotion } from "../lib.js";

// Smooth open / close for the project details and FAQ answers.
export default function useSmoothDetails() {
  useEffect(() => {
    function onClick(e) {
      const sum = e.target.closest && e.target.closest(".work summary, .faq-item summary");
      if (!sum || reduceMotion || !sum.parentNode.animate) return;
      e.preventDefault();
      const det = sum.parentNode, body = det.querySelector(".detail, .faq-a");
      if (det._anim) det._anim.cancel();
      if (!det.open) {
        det.open = true;
        const h = body.offsetHeight;
        det._anim = body.animate([{ height: "0px", opacity: 0 }, { height: h + "px", opacity: 1 }], { duration: 320, easing: "cubic-bezier(.2,.7,.2,1)" });
        det._anim.onfinish = () => { det._anim = null; };
      } else {
        const h2 = body.offsetHeight;
        det._anim = body.animate([{ height: h2 + "px", opacity: 1 }, { height: "0px", opacity: 0 }], { duration: 240, easing: "ease-in" });
        det._anim.onfinish = () => { det.open = false; det._anim = null; };
      }
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
}
