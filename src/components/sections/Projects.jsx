import { useMemo, useRef, useState } from "react";
import { projectCategories, projects } from "../../data/portfolioData.js";
import { gsap, useGSAP, prefersReducedMotion } from "../../lib/gsap.js";
import StackedSection from "../layout/StackedSection.jsx";
import SectionHeading from "../ui/SectionHeading.jsx";
import ProjectCard from "../ui/ProjectCard.jsx";

// Décalage vertical entre deux cartes empilées (ordinateur), en px.
const STACK_OFFSET = 28;

// Les filtres n'affichent que les catégories qui ont au moins un projet.
const usedCategories = projectCategories.filter(
  (category) => category === "Tous" || projects.some((project) => project.category === category)
);

export default function Projects() {
  const ref = useRef(null);
  const [activeCategory, setActiveCategory] = useState("Tous");

  const filteredProjects = useMemo(() => {
    if (activeCategory === "Tous") return projects;
    return projects.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      const items = gsap.utils.toArray(".project-item");

      // Entrée : chaque carte monte avec une légère rotation.
      items.forEach((item, index) => {
        gsap.from(item.querySelector(".project-reveal"), {
          y: 120,
          rotate: index % 2 ? 2.5 : -2.5,
          autoAlpha: 0,
          duration: 1.3,
          scrollTrigger: { trigger: item, start: "top 92%", once: true },
        });
      });

      // Ordinateur : les cartes restent collées en haut et s'empilent ; celle
      // du dessous recule (rétrécit et s'assombrit) quand la suivante arrive.
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        items.forEach((item, index) => {
          const next = items[index + 1];
          if (!next) return;
          // L'assombrissement passe par l'opacité d'un voile (géré par la carte
          // graphique) plutôt que par `filter`, qui repeint toute la carte.
          gsap
            .timeline({
              scrollTrigger: {
                trigger: next,
                start: "top bottom",
                end: `top ${96 + (index + 1) * STACK_OFFSET}px`,
                scrub: true,
              },
            })
            .fromTo(item.querySelector(".project-card"), { scale: 1 }, { scale: 0.92, ease: "none", transformOrigin: "50% 0%" }, 0)
            .fromTo(item.querySelector(".project-dim"), { opacity: 0 }, { opacity: 0.12, ease: "none" }, 0);
        });
      });
    },
    { scope: ref, dependencies: [filteredProjects], revertOnUpdate: true }
  );

  return (
    <StackedSection id="projets" tone="muted" className="pt-24 sm:pt-32 pb-32 sm:pb-44">
      <div ref={ref} className="section-shell flex flex-col gap-14">
        <div className="flex flex-col items-center gap-8">
          <SectionHeading
            index={4}
            align="center"
            eyebrow="Réalisations"
            title="Des projets livrés, pensés pour durer"
            description="Une sélection de projets récents, du site vitrine à l'outil métier."
          />

          {usedCategories.length > 2 && (
            <div className="flex flex-wrap justify-center gap-2">
              {usedCategories.map((category) => {
                const isActive = category === activeCategory;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors duration-200 ${
                      isActive
                        ? "bg-ink-950 border-ink-950 text-white dark:bg-white dark:border-white dark:text-ink-950"
                        : "border-ink-200 dark:border-ink-700 text-ink-500 dark:text-ink-400 hover:border-azure-500 hover:text-azure-600 dark:hover:text-azure-400"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <ul className="flex flex-col gap-8 lg:gap-16">
          {filteredProjects.map((project, index) => (
            <li
              key={project.id}
              className="project-item lg:sticky"
              style={{ top: `${96 + index * STACK_OFFSET}px` }}
            >
              <div className="project-reveal">
                <ProjectCard project={project} index={index} />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </StackedSection>
  );
}
