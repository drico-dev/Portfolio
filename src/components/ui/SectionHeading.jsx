import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "../../lib/gsap.js";
import SplitWords from "./SplitWords.jsx";
import SectionLabel from "./SectionLabel.jsx";

const TONE_STYLES = {
  default: {
    title: "text-ink-950 dark:text-white",
    description: "text-ink-500 dark:text-ink-400",
  },
  // Sur fond bleu (section « brand »)
  inverse: {
    title: "text-white",
    description: "text-azure-100",
  },
};

/**
 * En-tête de section standard : étiquette numérotée (voir SectionLabel),
 * titre révélé mot par mot au scroll, et description optionnelle.
 * `index` sert à numéroter l'étiquette.
 */
export default function SectionHeading({ index, eyebrow, title, description, align = "left", tone = "default" }) {
  const ref = useRef(null);
  const styles = TONE_STYLES[tone] ?? TONE_STYLES.default;
  const alignment = align === "center" ? "items-center text-center mx-auto" : "items-start text-left";

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      const timeline = gsap.timeline({
        scrollTrigger: { trigger: ref.current, start: "top 85%", once: true },
      });

      timeline
        .from(".split-word", { yPercent: 115, rotate: 5, duration: 1.2, stagger: 0.05 }, 0.15)
        .from(".heading-description", { y: 20, autoAlpha: 0, duration: 1 }, 0.45);
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className={`flex flex-col gap-3 max-w-2xl ${alignment}`}>
      <SectionLabel index={index} label={eyebrow} tone={tone === "inverse" ? "inverse" : "default"} className="mb-2" />
      <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.1] ${styles.title}`}>
        <SplitWords text={title} />
      </h2>
      {description && (
        <p className={`heading-description text-base sm:text-lg leading-relaxed ${styles.description}`}>
          {description}
        </p>
      )}
    </div>
  );
}
