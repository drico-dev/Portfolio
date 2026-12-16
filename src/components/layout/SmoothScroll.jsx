import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger, prefersReducedMotion } from "../../lib/gsap.js";

/**
 * Défilement fluide (Lenis) synchronisé avec GSAP/ScrollTrigger.
 * - Les liens d'ancre (#section) sont pris en charge par Lenis (option `anchors`).
 * - Désactivé si l'utilisateur préfère réduire les animations : on garde alors
 *   le défilement natif du navigateur.
 */
export default function SmoothScroll() {
  useEffect(() => {
    if (prefersReducedMotion()) return undefined;

    const lenis = new Lenis({
      lerp: 0.09,
      autoRaf: false,
      anchors: { offset: -16 },
    });

    lenis.on("scroll", ScrollTrigger.update);

    // Lenis avance au rythme du ticker GSAP : une seule boucle d'animation pour tout le site.
    const tick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return null;
}
