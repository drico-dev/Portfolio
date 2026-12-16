import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "../../lib/gsap.js";

const BASE_SPEED = 55; // px par seconde
const MAX_BOOST = 800;
const MAX_SKEW = 4; // degrés

/**
 * Bandeau défilant infini de technologies.
 * - Défile en continu, accélère et s'incline selon la vitesse du scroll,
 *   et change de sens quand on remonte la page.
 * - Ralentit jusqu'à l'arrêt au survol.
 * - `reverse` inverse le sens, `outline` affiche le texte en contour.
 */
export default function TechMarquee({ items, reverse = false, outline = false, label = "Technologies" }) {
  const ref = useRef(null);
  const trackRef = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      const root = ref.current;
      const track = trackRef.current;
      const setX = gsap.quickSetter(track, "x", "px");
      const setSkew = gsap.quickSetter(track, "skewX", "deg");
      const state = { x: 0, dir: 1, boost: 0, skew: 0, speedFactor: 1, hover: false };
      const baseDir = reverse ? -1 : 1;

      // La piste contient 2 copies identiques : on boucle sur la largeur d'une copie.
      let loopWidth = track.scrollWidth / 2;
      const measure = () => {
        loopWidth = track.scrollWidth / 2;
      };
      window.addEventListener("resize", measure);
      document.fonts?.ready.then(measure); // la largeur change une fois les polices chargées

      const trigger = ScrollTrigger.create({
        trigger: root,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          const velocity = self.getVelocity();
          if (velocity === 0) return;
          state.dir = velocity < 0 ? -1 : 1;
          const speed = Math.abs(velocity);
          state.boost = gsap.utils.clamp(0, MAX_BOOST, speed * 0.4);
          state.skew = gsap.utils.clamp(-MAX_SKEW, MAX_SKEW, (state.dir * baseDir * speed) / 300);
        },
      });

      const onEnter = () => (state.hover = true);
      const onLeave = () => (state.hover = false);
      root.addEventListener("pointerenter", onEnter);
      root.addEventListener("pointerleave", onLeave);

      const tick = (_time, deltaTime) => {
        if (!trigger.isActive) return;
        const dt = Math.min(deltaTime, 64) / 1000;

        state.speedFactor += ((state.hover ? 0 : 1) - state.speedFactor) * 0.08;
        state.x -= (BASE_SPEED + state.boost) * state.dir * baseDir * state.speedFactor * dt;
        state.x = gsap.utils.wrap(-loopWidth, 0, state.x);

        state.boost *= 0.92;
        state.skew *= 0.9;

        setX(state.x);
        setSkew(state.skew);
      };
      gsap.ticker.add(tick);

      // Petite entrée : les mots montent quand le bandeau arrive à l'écran.
      gsap.from(".marquee-item", {
        yPercent: 100,
        autoAlpha: 0,
        duration: 1.1,
        stagger: 0.03,
        scrollTrigger: { trigger: root, start: "top 90%", once: true },
      });

      return () => {
        gsap.ticker.remove(tick);
        window.removeEventListener("resize", measure);
        root.removeEventListener("pointerenter", onEnter);
        root.removeEventListener("pointerleave", onLeave);
      };
    },
    { scope: ref, dependencies: [items, reverse] }
  );

  const textStyle = outline
    ? "text-transparent [-webkit-text-stroke:1.5px_rgb(255_255_255/0.7)]"
    : "text-white";

  const renderCopy = (copyIndex) => (
    <ul
      key={copyIndex}
      aria-hidden={copyIndex > 0 ? "true" : undefined}
      className="flex shrink-0 items-center"
    >
      {items.map((item) => (
        <li key={item} className="marquee-item flex items-center">
          <span className={`font-display text-4xl sm:text-6xl font-semibold tracking-tight whitespace-nowrap ${textStyle}`}>
            {item}
          </span>
          <span aria-hidden="true" className="mx-6 sm:mx-10 text-2xl sm:text-3xl text-azure-200/70">
            ✦
          </span>
        </li>
      ))}
    </ul>
  );

  return (
    <div
      ref={ref}
      role="marquee"
      aria-label={label}
      className="relative overflow-hidden py-3 sm:py-4 mask-[linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]"
    >
      <div ref={trackRef} className="flex w-max will-change-transform">
        {renderCopy(0)}
        {renderCopy(1)}
      </div>
    </div>
  );
}
