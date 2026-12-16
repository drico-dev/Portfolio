import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "../../lib/gsap.js";

const TONES = {
  base: "bg-white dark:bg-ink-950",
  muted: "bg-ink-50 dark:bg-ink-900",
  brand: "bg-azure-600 dark:bg-azure-700 text-white",
  navy: "bg-navy-900 dark:bg-navy-950 navy-glow text-white",
};

/**
 * Section « empilée » : elle remonte sur la précédente avec de grands coins
 * arrondis et une ombre portée vers le haut. Sur ordinateur, elle grandit
 * légèrement (94 % → 100 %) pendant qu'elle entre à l'écran, comme une carte
 * qu'on fait glisser par-dessus la pile.
 */
export default function StackedSection({ id, tone = "base", className = "", children }) {
  const ref = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (pointer: fine)", () => {
        gsap.fromTo(
          ref.current,
          { scale: 0.94 },
          {
            scale: 1,
            ease: "none",
            transformOrigin: "50% 0%",
            scrollTrigger: { trigger: ref.current, start: "top bottom", end: "top 30%", scrub: true },
          }
        );
      });
    },
    { scope: ref }
  );

  return (
    <section
      ref={ref}
      id={id}
      className={`relative -mt-8 md:-mt-12 rounded-t-[32px] md:rounded-t-[48px] [overflow-x:clip]
        shadow-[0_-24px_48px_-28px_rgb(5_7_13/0.18)] dark:shadow-[0_-24px_48px_-24px_rgb(0_0_0/0.6)]
        dark:border-t dark:border-white/8
        ${TONES[tone] ?? TONES.base} ${className}`}
    >
      {children}
    </section>
  );
}
