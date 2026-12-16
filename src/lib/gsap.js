import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

// Enregistrement unique des plugins, importé partout via ce module.
gsap.registerPlugin(ScrollTrigger, useGSAP);

gsap.defaults({ ease: "expo.out" });

/** true si l'utilisateur a demandé à limiter les animations. */
export function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export { gsap, ScrollTrigger, useGSAP };
