import { useRef } from "react";
import { personalInfo, skillCategories, stats } from "../../data/portfolioData.js";
import { gsap, useGSAP, prefersReducedMotion } from "../../lib/gsap.js";
import StackedSection from "../layout/StackedSection.jsx";
import CodeWindow from "../ui/CodeWindow.jsx";
import CountUp from "../ui/CountUp.jsx";
import PillButton from "../ui/PillButton.jsx";
import SplitWords from "../ui/SplitWords.jsx";

// Les 2 premières compétences des catégories "clés" pour le bloc de code.
const codeStack = skillCategories
  .filter((category) => ["frontend", "backend"].includes(category.id))
  .flatMap((category) => category.skills.slice(0, 2));

const codeFields = [
  { key: "nom", value: personalInfo.name },
  { key: "role", value: personalInfo.role },
  { key: "stack", value: codeStack },
  { key: "localisation", value: personalInfo.location },
];

const [firstStat, secondStat, thirdStat, fourthStat] = stats;

const card = "rounded-3xl bg-white dark:bg-ink-800/60 border border-white dark:border-white/6 shadow-[0_10px_30px_-18px_rgb(5_7_13/0.25)]";

export default function About() {
  const ref = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      gsap
        .timeline({ scrollTrigger: { trigger: ".about-intro", start: "top 80%", once: true } })
        .from(".about-eyebrow", { y: 16, autoAlpha: 0, duration: 0.9 })
        .from(".about-statement .split-word", { yPercent: 115, rotate: 4, duration: 1.2, stagger: 0.03 }, 0.05)
        .from(".about-bio, .about-cta", { y: 24, autoAlpha: 0, duration: 1, stagger: 0.1 }, 0.5);

      gsap.from(".bento-tile", {
        y: 48,
        autoAlpha: 0,
        duration: 1.1,
        stagger: 0.08,
        scrollTrigger: { trigger: ".about-bento", start: "top 85%", once: true },
      });

      gsap.from(".approach-tag", {
        y: 30,
        rotate: (index) => (index % 2 ? 10 : -10),
        autoAlpha: 0,
        duration: 1,
        ease: "back.out(1.8)",
        stagger: 0.08,
        scrollTrigger: { trigger: ".approach-tags", start: "top 90%", once: true },
      });
    },
    { scope: ref }
  );

  return (
    <StackedSection id="a-propos" tone="muted" className="pt-24 sm:pt-32 pb-32 sm:pb-44">
      <div ref={ref} className="section-shell flex flex-col gap-16 sm:gap-20">
        {/* Accroche */}
        <div className="about-intro grid gap-6 lg:grid-cols-12">
          <span className="about-eyebrow eyebrow lg:col-span-4 lg:pt-3">{"// 01 — À propos"}</span>

          <div className="lg:col-span-8 flex flex-col gap-7">
            <h2 className="about-statement text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.08] tracking-tight text-ink-950 dark:text-white">
              <SplitWords text={personalInfo.statement} />
            </h2>
            <p className="about-bio max-w-2xl text-base sm:text-lg leading-relaxed text-ink-500 dark:text-ink-400">
              {personalInfo.bio}
            </p>
            <div className="about-cta">
              <PillButton href="#contact">Discutons de votre projet</PillButton>
            </div>
          </div>
        </div>

        {/* Mosaïque */}
        <div className="about-bento grid gap-4 lg:grid-cols-12">
          <div className={`bento-tile ${card} lg:col-span-5 lg:row-span-2 relative overflow-hidden p-6 sm:p-8 flex items-center justify-center min-h-80`}>
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-60 dark:opacity-30 mask-[radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
              style={{
                backgroundImage: "radial-gradient(var(--color-ink-200) 1px, transparent 1px)",
                backgroundSize: "18px 18px",
              }}
            />
            <div className="relative w-full flex justify-center">
              <CodeWindow fields={codeFields} />
            </div>
          </div>

          {/* Les deux premiers chiffres côte à côte */}
          <div className="lg:col-span-7 grid gap-4 sm:grid-cols-2">
            {[firstStat, secondStat].map((stat) => (
              <div key={stat.id} className={`bento-tile ${card} px-6 py-6 flex items-center justify-between gap-4`}>
                <span className="text-sm leading-snug text-ink-500 dark:text-ink-400 max-w-[9rem]">{stat.label}</span>
                <CountUp value={stat.value} className="font-display text-4xl font-semibold tracking-tight text-ink-950 dark:text-white" />
              </div>
            ))}
          </div>

          <div className="lg:col-span-7 grid gap-4 sm:grid-cols-2">
            {/* Réactivité */}
            <div className={`bento-tile ${card} relative overflow-hidden p-6 flex flex-col justify-between gap-10 min-h-56`}>
              <div className="flex flex-col gap-1">
                <CountUp value={fourthStat.value} className="font-display text-5xl font-semibold tracking-tight text-ink-950 dark:text-white" />
                <span className="text-sm text-ink-500 dark:text-ink-400">{fourthStat.label}</span>
              </div>
              <span className="inline-flex w-fit items-center gap-2 rounded-full bg-azure-500/10 px-3.5 py-1.5 text-sm font-medium text-azure-700 dark:text-azure-300">
                <span className="h-1.5 w-1.5 rounded-full bg-azure-500" />
                {thirdStat.value} {thirdStat.label.toLowerCase()}
              </span>
              <div aria-hidden="true" className="absolute -right-16 -bottom-16 h-48 w-48 rounded-full bg-azure-400/25 blur-3xl" />
            </div>

            {/* Méthode */}
            <div className={`bento-tile ${card} relative overflow-hidden p-6 flex flex-col justify-between gap-8 min-h-56`}>
              <h3 className="font-display text-2xl font-semibold leading-tight tracking-tight text-ink-950 dark:text-white">
                Pensé avec soin,
                <br />
                livré proprement
              </h3>
              <ul className="approach-tags relative flex flex-col items-start gap-2">
                {personalInfo.approachTags.map((tag, index) => (
                  <li
                    key={tag}
                    className={`approach-tag rounded-full border border-ink-100 dark:border-white/10 bg-mist-50 dark:bg-ink-900 px-3.5 py-1.5 text-sm text-ink-700 dark:text-ink-200
                      ${index === personalInfo.approachTags.length - 1 ? "absolute right-0 bottom-14 -rotate-[55deg]" : ""}`}
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </StackedSection>
  );
}
