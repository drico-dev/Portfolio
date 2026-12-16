import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "../../lib/gsap.js";

/**
 * Tracés de la signature manuscrite, extraits de la signature originale et
 * rangés dans l'ordre où la plume les dessine : le « S » et sa queue, la
 * petite boucle, puis le « M », la grande boucle et le long trait final.
 */
const VIEWBOX = "0 0 490 137";
const STROKES = [
  "M198 14C198.2 13.5 199.3 12.2 199 11C198.7 9.8 197.3 7.8 196 7C194.7 6.2 194.2 6.3 191 6C187.8 5.7 181.5 4.7 177 5C172.5 5.3 169.2 6.7 164 8C158.8 9.3 151.8 11 146 13C140.2 15 133.7 17.7 129 20C124.3 22.3 121.8 24.2 118 27C114.2 29.8 108 34.2 106 37C104 39.8 104.3 41.7 106 44C107.7 46.3 112.5 49.3 116 51C119.5 52.7 122.8 52.7 127 54C131.2 55.3 136.5 58 141 59C145.5 60 149.7 59.2 154 60C158.3 60.8 162.5 62.7 167 64C171.5 65.3 176.2 66.7 181 68C185.8 69.3 191.7 70.8 196 72C200.3 73.2 203.2 73.8 207 75C210.8 76.2 214.7 77.3 219 79C223.3 80.7 229.7 83.2 233 85C236.3 86.8 236.3 89.2 239 90C241.7 90.8 245.3 90.5 249 90C252.7 89.5 256.3 87.8 261 87C265.7 86.2 271.5 85.7 277 85C282.5 84.3 288.2 83.7 294 83C299.8 82.3 306.5 81.7 312 81C317.5 80.3 322 79.7 327 79C332 78.3 336.3 77.5 342 77C347.7 76.5 353.7 76.5 361 76C368.3 75.5 377.2 74.3 386 74C394.8 73.7 404.5 74 414 74C423.5 74 438.2 74 443 74",
  "M239 90C240.7 90.3 245.8 90.7 249 92C252.2 93.3 255.5 95.5 258 98C260.5 100.5 264 104.2 264 107C264 109.8 260.8 113 258 115C255.2 117 251 118 247 119C243 120 238.5 121.5 234 121C229.5 120.5 223.5 117.5 220 116C216.5 114.5 214.7 114 213 112C211.3 110 209.5 106.3 210 104C210.5 101.7 213.3 99.7 216 98C218.7 96.3 222.2 95.3 226 94C229.8 92.7 236.8 90.7 239 90",
  "M282 62.7C282.7 61.6 284.7 58 286 56C287.3 54.1 288.5 53.2 290 51C291.5 48.8 293.7 45.8 295 43C296.3 40.2 297 36.5 298 34C299 31.5 300.2 30.4 301 28C301.8 25.6 302.7 19.7 303 19.5C303.3 19.3 302.5 24.1 303 27C303.5 29.9 305.2 33.8 306 37C306.8 40.2 307.2 43.3 308 46C308.8 48.7 310 51.5 311 53C312 54.5 313.2 55.3 314 55C314.8 54.7 315.2 53.3 316 51C316.8 48.7 318 44.3 319 41C320 37.7 321.5 34.6 322 31C322.5 27.4 322 19.5 322 19.5C322 19.5 321.5 28.4 322 31C322.5 33.6 324 32.8 325 35C326 37.2 327.3 41.2 328 44C328.7 46.8 328.3 49 329 52C329.7 55 330.5 57.8 332 62C333.5 66.2 336 72.3 338 77C340 81.7 342.3 85.8 344 90C345.7 94.2 347.7 98 348 102C348.3 106 347.7 110.7 346 114C344.3 117.3 341.7 120 338 122C334.3 124 328.8 125.2 324 126C319.2 126.8 314 126.8 309 127C304 127.2 298.8 127.2 294 127C289.2 126.8 284.5 126.2 280 126C275.5 125.8 272.2 126.5 267 126C261.8 125.5 254.5 123.8 249 123C243.5 122.2 239.3 120.7 234 121C228.7 121.3 222.3 124.2 217 125C211.7 125.8 207.8 125.5 202 126C196.2 126.5 188.7 127.5 182 128C175.3 128.5 169.5 128.7 162 129C154.5 129.3 147 129.7 137 130C127 130.3 113.8 130.8 102 131C90.2 131.2 75.7 131.5 66 131C56.3 130.5 50.2 129.2 44 128C37.8 126.8 33.3 125.3 29 124C24.7 122.7 21.7 122 18 120C14.3 118 8.8 114.5 7 112C5.2 109.5 6.2 107 7 105C7.8 103 9.2 101.8 12 100C14.8 98.2 20.3 95.7 24 94C27.7 92.3 30.8 91.3 34 90C37.2 88.7 40 87.2 43 86C46 84.8 47.2 84.5 52 83C56.8 81.5 65 79 72 77C79 75 86.5 72.8 94 71C101.5 69.2 109.8 67.5 117 66C124.2 64.5 130.3 63.3 137 62C143.7 60.7 150.3 59.2 157 58C163.7 56.8 170.8 55.8 177 55C183.2 54.2 187 53.8 194 53C201 52.2 210.7 51 219 50C227.3 49 236 47.7 244 47C252 46.3 259.2 46.5 267 46C274.8 45.5 284 44.5 291 44C298 43.5 303 43.2 309 43C315 42.8 318.3 43.3 327 43C335.7 42.7 351.3 41.5 361 41C370.7 40.5 376.7 40.3 385 40C393.3 39.7 400.5 39.3 411 39C421.5 38.7 435.7 38.3 448 38C460.3 37.7 478.8 37.2 485 37",
];

// Vitesse de la plume, en unités du viewBox par seconde
const PEN_SPEED = 900;

/**
 * Signature manuscrite en SVG. Elle se trace au chargement (`drawOnMount`)
 * et se retrace au survol du lien parent (`redrawOnHover`).
 * La couleur suit `currentColor` : réglez-la avec une classe text-*.
 */
export default function Signature({ className = "", strokeWidth = 6.5, drawOnMount = true, redrawOnHover = true, delay = 0.2 }) {
  const ref = useRef(null);
  const timelineRef = useRef(null);

  const { contextSafe } = useGSAP(
    () => {
      if (!drawOnMount || prefersReducedMotion()) return;
      draw(delay);
    },
    { scope: ref }
  );

  // Trace les traits l'un après l'autre, à vitesse de plume constante.
  const draw = contextSafe((startDelay = 0) => {
    const paths = gsap.utils.toArray("path", ref.current);
    const timeline = gsap.timeline({ delay: startDelay });
    timelineRef.current = timeline;
    paths.forEach((path) => {
      const length = path.getTotalLength();
      gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
      timeline.to(path, { strokeDashoffset: 0, duration: length / PEN_SPEED, ease: "power1.inOut" }, ">-0.05");
    });
  });

  // Pas de nouveau tracé tant que le précédent n'est pas fini.
  const handleEnter = () => {
    if (!redrawOnHover || prefersReducedMotion() || timelineRef.current?.isActive()) return;
    draw();
  };

  return (
    <svg
      ref={ref}
      viewBox={VIEWBOX}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      onPointerEnter={handleEnter}
      className={`overflow-visible ${className}`}
    >
      {STROKES.map((d, index) => (
        <path key={index} d={d} />
      ))}
    </svg>
  );
}
