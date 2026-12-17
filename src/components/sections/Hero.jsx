import { useRef, useState } from "react";
import { FileDown, UserRound } from "lucide-react";
import { personalInfo, stats } from "../../data/portfolioData.js";
import { gsap, useGSAP, prefersReducedMotion } from "../../lib/gsap.js";
import Button from "../ui/Button.jsx";
import PillButton from "../ui/PillButton.jsx";
import SplitWords from "../ui/SplitWords.jsx";
import CountUp from "../ui/CountUp.jsx";
import LocalClock from "../ui/LocalClock.jsx";

// Position et inclinaison de chaque étiquette flottante autour de la photo.
const TAG_POSITIONS = [
  "top-[22%] -left-6 sm:-left-14 -rotate-[16deg]",
  "top-[6%] -right-4 sm:-right-12 rotate-[12deg]",
  "bottom-[26%] -right-6 sm:-right-16 -rotate-[6deg]",
];

const heroStats = stats.slice(0, 2);

export default function Hero() {
  const ref = useRef(null);
  const [imageFailed, setImageFailed] = useState(false);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      // Intro au chargement
      gsap
        .timeline({ delay: 0.1 })
        .from(".wm-char", { yPercent: 110, duration: 1.3, stagger: 0.035 })
        .from(".hero-arch", { yPercent: 18, autoAlpha: 0, duration: 1.4 }, 0.15)
        .from(".hero-photo", { scale: 1.25, duration: 1.8 }, 0.15)
        .from(".hero-tag", { scale: 0, autoAlpha: 0, duration: 1, ease: "back.out(2)", stagger: 0.12 }, 0.7)
        .from(".hero-badge, .hero-greeting", { y: 16, autoAlpha: 0, duration: 0.9, stagger: 0.08 }, 0.35)
        .from(".hero-title .split-word", { yPercent: 115, rotate: 5, duration: 1.4, stagger: 0.06 }, 0.45)
        .from(".hero-text, .hero-cta", { y: 24, autoAlpha: 0, duration: 1.1, stagger: 0.08 }, 0.8)
        .from(".hero-stat", { y: 32, autoAlpha: 0, duration: 1.1, stagger: 0.1 }, 0.9);

      // Les étiquettes flottent doucement, chacune à son rythme
      gsap.utils.toArray(".hero-tag-float").forEach((tag, index) => {
        gsap.to(tag, {
          y: index % 2 ? 10 : -10,
          duration: 2.4 + index * 0.5,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
        });
      });

      // Parallaxe au défilement (ordinateur) : chaque plan à sa vitesse
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        const scrub = { trigger: ref.current, start: "top top", end: "bottom top", scrub: true };
        gsap.to(".hero-watermark", { yPercent: 45, ease: "none", scrollTrigger: scrub });
        gsap.to(".hero-arch-wrap", { yPercent: -8, ease: "none", scrollTrigger: scrub });
        gsap.to(".hero-tags", { yPercent: -30, ease: "none", scrollTrigger: scrub });
        gsap.to(".hero-copy", { yPercent: -18, ease: "none", scrollTrigger: scrub });
        gsap.to(".hero-stats", { yPercent: -30, ease: "none", scrollTrigger: scrub });
      });
    },
    { scope: ref }
  );

  return (
    <section
      ref={ref}
      id="accueil"
      className="relative isolate overflow-hidden bg-linear-to-b from-mist-200 via-mist-100 to-mist-50 dark:from-ink-950 dark:via-ink-950 dark:to-ink-950 pt-24 pb-36 sm:pt-28 sm:pb-44"
    >
      <div aria-hidden="true" className="absolute inset-0 -z-10 hidden dark:block navy-glow opacity-50" />

      {/* Grand mot en filigrane */}
      <p
        aria-hidden="true"
        className="hero-watermark pointer-events-none select-none absolute left-1/2 top-24 sm:top-28 -z-10 -translate-x-1/2 whitespace-nowrap
          font-display font-bold leading-none tracking-tighter text-[min(11.5vw,10.5rem)]
          text-white/90 dark:text-white/6 mask-[linear-gradient(to_bottom,black_35%,transparent_95%)]"
      >
        {personalInfo.heroWatermark.split("").map((char, index) => (
          <span key={index} className="inline-block overflow-hidden align-bottom">
            <span className="wm-char inline-block">{char}</span>
          </span>
        ))}
      </p>

      <div className="section-shell">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end pt-10 sm:pt-16">
          {/* Texte */}
          <div className="hero-copy order-2 lg:order-1 lg:col-span-5 relative z-20 flex flex-col gap-5 lg:-mr-24 lg:pb-4">
            <div className="hero-badge inline-flex w-fit items-center gap-3 rounded-full bg-white/60 dark:bg-white/5 border border-white/80 dark:border-white/10 backdrop-blur px-3.5 py-1.5 text-xs font-mono text-ink-600 dark:text-ink-300">
              <LocalClock timeZone={personalInfo.timeZone} city={personalInfo.city} />
              <span aria-hidden="true" className="h-3.5 w-px bg-ink-300 dark:bg-white/20" />
              <span>
                <span className="sm:hidden">{personalInfo.availabilityShort}</span>
                <span className="hidden sm:inline">{personalInfo.availability}</span>
              </span>
            </div>

            <p className="hero-greeting text-lg text-ink-600 dark:text-ink-300">
              Salut, je suis <span className="font-semibold text-ink-950 dark:text-white">{personalInfo.name}</span>,{" "}
              {personalInfo.companyRole} de{" "}
              <span className="font-semibold text-azure-600 dark:text-azure-400">{personalInfo.company}</span>.
            </p>

            <h1 className="hero-title font-display text-5xl sm:text-6xl lg:text-7xl font-semibold leading-[0.98] tracking-tighter text-ink-950 dark:text-white">
              <SplitWords
                segments={[
                  { text: "Développeur" },
                  { text: "Web & Mobile", className: "text-azure-600 dark:text-azure-400" },
                ]}
              />
            </h1>

            <p className="hero-text text-base sm:text-lg text-ink-600 dark:text-ink-400 max-w-md leading-relaxed">
              {personalInfo.tagline}
            </p>

            <div className="hero-cta flex flex-wrap items-center gap-3 pt-1">
              <PillButton href="#projets">Voir mes réalisations</PillButton>
              <Button href={personalInfo.cvFile} download variant="secondary" icon={FileDown} className="h-12">
                Mon CV
              </Button>
            </div>
          </div>

          {/* Photo dans l'arche + étiquettes flottantes */}
          <div className="hero-arch-wrap order-1 lg:order-2 lg:col-span-4 relative z-10 mx-auto w-[min(72vw,21rem)] lg:w-full">
            {/*
              L'arche est découpée par clip-path (demi-cercle en haut : rayon = moitié de la largeur,
              soit 50 % de la largeur et 37,5 % de la hauteur pour un format 3/4). Un simple
              border-radius + overflow-hidden ne suffit pas : sur mobile (Safari notamment), la photo
              animée en zoom passe sur un calque GPU qui ignore l'arrondi et s'affiche carrée.
            */}
            <div className="hero-arch relative aspect-3/4 rounded-t-full overflow-hidden isolate [clip-path:inset(0_round_50%_50%_0_0/37.5%_37.5%_0_0)] bg-linear-to-b from-azure-500 via-azure-400 to-transparent">
              {!imageFailed ? (
                <img
                  src={personalInfo.avatar}
                  alt={personalInfo.name}
                  onError={() => setImageFailed(true)}
                  className="hero-photo absolute inset-0 h-full w-full object-cover object-top mask-[linear-gradient(to_bottom,black_72%,transparent)]"
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center text-white/70">
                  <UserRound size={96} strokeWidth={1} />
                </div>
              )}
              {/* Voile bleu en haut pour fondre la photo dans l'arche */}
              <div aria-hidden="true" className="absolute inset-0 bg-linear-to-b from-azure-500/35 via-transparent to-transparent mix-blend-soft-light" />
            </div>

            <div className="hero-tags pointer-events-none absolute inset-0">
              {personalInfo.heroTags.map((tag, index) => (
                <span key={tag} className={`hero-tag absolute ${TAG_POSITIONS[index % TAG_POSITIONS.length]}`}>
                  <span
                    className="hero-tag-float inline-block whitespace-nowrap rounded-full bg-white dark:bg-ink-800
                      px-4 py-2 text-sm font-medium text-ink-800 dark:text-ink-100 shadow-lg shadow-ink-950/10 dark:shadow-black/30
                      border border-white dark:border-white/10"
                  >
                    {tag}
                  </span>
                </span>
              ))}
            </div>
          </div>

          {/* Chiffres clés */}
          <div className="hero-stats order-3 lg:col-span-3 relative z-20 grid grid-cols-2 lg:grid-cols-1 gap-3 lg:pb-4">
            {heroStats.map((stat) => (
              <div
                key={stat.id}
                className="hero-stat flex items-center justify-between gap-4 rounded-2xl px-5 py-4
                  bg-white/65 dark:bg-white/5 border border-white/80 dark:border-white/10 backdrop-blur-md
                  shadow-[0_10px_30px_-12px_rgb(5_7_13/0.15)]"
              >
                <span className="text-sm leading-snug text-ink-600 dark:text-ink-300 max-w-[9rem]">{stat.label}</span>
                <CountUp
                  value={stat.value}
                  onScroll={false}
                  delay={1}
                  className="font-display text-3xl font-semibold tracking-tight text-ink-950 dark:text-white"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
