import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "../../lib/gsap.js";

const TONE_STYLES = {
  // Fonds clairs (blanc / gris bleuté) et mode sombre
  default: {
    number: "text-azure-600 dark:text-azure-400",
    sticker:
      "bg-white dark:bg-ink-800 text-ink-800 dark:text-ink-100 border-white dark:border-white/10 shadow-ink-950/10 dark:shadow-black/30",
  },
  // Fonds bleu nuit
  inverse: {
    number: "text-azure-300",
    sticker: "bg-white text-ink-950 border-white shadow-black/25",
  },
};

/**
 * Étiquette de section : un numéro en gros chiffres et une étiquette
 * inclinée posée dessus, dans le même style que les étiquettes flottantes
 * du Hero. L'inclinaison alterne d'une section à l'autre.
 */
export default function SectionLabel({ index, label, tone = "default", className = "" }) {
  const ref = useRef(null);
  const styles = TONE_STYLES[tone] ?? TONE_STYLES.default;
  const hasNumber = typeof index === "number";
  const tilt = hasNumber && index % 2 === 0 ? "rotate-[4deg]" : "-rotate-[5deg]";

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      gsap
        .timeline({ scrollTrigger: { trigger: ref.current, start: "top 88%", once: true } })
        .from(".label-number", { yPercent: 110, duration: 1.1 })
        .from(".label-sticker", { scale: 0, autoAlpha: 0, duration: 1, ease: "back.out(2.2)" }, 0.2);
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className={`inline-flex items-end ${className}`}>
      {hasNumber && (
        <span className="overflow-hidden" aria-hidden="true">
          <span
            className={`label-number block font-display text-5xl sm:text-6xl font-semibold leading-[0.85] tracking-tighter ${styles.number}`}
          >
            {String(index).padStart(2, "0")}
          </span>
        </span>
      )}
      <span
        className={`label-sticker inline-block whitespace-nowrap rounded-full border px-4 py-1.5 text-sm font-medium shadow-lg
          ${hasNumber ? "-ml-3 mb-5 sm:mb-6" : ""} ${tilt} ${styles.sticker}`}
      >
        {label}
      </span>
    </div>
  );
}
