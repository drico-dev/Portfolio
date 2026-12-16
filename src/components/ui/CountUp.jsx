import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "../../lib/gsap.js";

/**
 * Affiche une valeur comme « 4+ », « 100% » ou « < 24h » en faisant défiler
 * la partie numérique de 0 jusqu'à la valeur. Sans nombre, le texte est
 * affiché tel quel.
 * - `onScroll` : démarre quand l'élément arrive à l'écran (sinon après `delay`).
 */
export default function CountUp({ value, delay = 0, onScroll = true, className = "" }) {
  const ref = useRef(null);
  const match = String(value).match(/^(\D*)(\d+)(.*)$/);

  useGSAP(
    () => {
      if (!match || prefersReducedMotion()) return;
      const [, prefix, digits, suffix] = match;
      const target = Number(digits);
      const counter = { v: 0 };
      const element = ref.current;

      element.textContent = `${prefix}0${suffix}`;
      gsap.to(counter, {
        v: target,
        duration: 1.8,
        delay,
        ease: "power3.out",
        scrollTrigger: onScroll ? { trigger: element, start: "top 90%", once: true } : undefined,
        onUpdate: () => {
          element.textContent = `${prefix}${Math.round(counter.v)}${suffix}`;
        },
        onComplete: () => {
          element.textContent = value;
        },
      });
    },
    { dependencies: [value] }
  );

  return (
    <span ref={ref} aria-label={value} className={`tabular-nums ${className}`}>
      {value}
    </span>
  );
}
