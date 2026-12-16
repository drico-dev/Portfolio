import { useId } from "react";
import {
  LOGO_VIEWBOX,
  LOGO_MARK,
  LOGO_DRIC,
  LOGO_X,
  LOGO_STUDIO,
  LOGO_DIVIDER,
  LOGO_MARK_BOX,
  LOGO_X_BOX,
} from "./logoPaths.js";

// Dégradés d'origine du symbole « D » et du « x » (version claire / version éclaircie pour fond sombre)
const TEXTURES = {
  light: { mark: "/assets/brand/logo-mark-fill.webp", x: "/assets/brand/logo-x-fill.webp" },
  dark: { mark: "/assets/brand/logo-mark-fill-dark.webp", x: "/assets/brand/logo-x-fill-dark.webp" },
};

const TONES = {
  // Suit le thème du site : version claire, puis version sombre avec .dark
  auto: {
    text: "fill-[#0B2D56] dark:fill-white",
    studio: "fill-[#1D6FD6] dark:fill-[#00B4FF]",
    divider: "stroke-[#99C4EE] dark:stroke-white/25",
    textures: [
      { set: TEXTURES.light, className: "dark:hidden" },
      { set: TEXTURES.dark, className: "hidden dark:inline" },
    ],
  },
  // Toujours sur fond sombre (pied de page bleu nuit)
  inverse: {
    text: "fill-white",
    studio: "fill-[#00B4FF]",
    divider: "stroke-white/25",
    textures: [{ set: TEXTURES.dark, className: "" }],
  },
};

/**
 * Logo Dricx Studio en SVG : contours vectoriels (nets à toutes les tailles)
 * remplis avec les dégradés du logo officiel pour le « D » et le « x ».
 * `tone` = "auto" (suit le thème) | "inverse" (fond sombre)
 */
export default function Logo({ tone = "auto", className = "", title = "Dricx Studio" }) {
  const uid = useId().replace(/:/g, "");
  const styles = TONES[tone] ?? TONES.auto;
  const [divX, divY1, divY2] = LOGO_DIVIDER;

  return (
    <svg viewBox={LOGO_VIEWBOX} role="img" aria-label={title} className={className}>
      <defs>
        <clipPath id={`${uid}-mark`}>
          <path d={LOGO_MARK} clipRule="evenodd" />
        </clipPath>
        <clipPath id={`${uid}-x`}>
          <path d={LOGO_X} clipRule="evenodd" />
        </clipPath>
      </defs>

      {styles.textures.map(({ set, className: visibility }) => (
        <g key={set.mark} className={visibility}>
          <image href={set.mark} x={LOGO_MARK_BOX[0]} y={LOGO_MARK_BOX[1]} width={LOGO_MARK_BOX[2]} height={LOGO_MARK_BOX[3]} clipPath={`url(#${uid}-mark)`} />
          <image href={set.x} x={LOGO_X_BOX[0]} y={LOGO_X_BOX[1]} width={LOGO_X_BOX[2]} height={LOGO_X_BOX[3]} clipPath={`url(#${uid}-x)`} />
        </g>
      ))}

      <line x1={divX} y1={divY1} x2={divX} y2={divY2} strokeWidth="3" className={styles.divider} />
      <path d={LOGO_DRIC} fillRule="evenodd" className={styles.text} />
      <path d={LOGO_STUDIO} fillRule="evenodd" className={styles.studio} />
    </svg>
  );
}
