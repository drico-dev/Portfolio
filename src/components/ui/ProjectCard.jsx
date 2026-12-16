import { useState } from "react";
import { LayoutTemplate } from "lucide-react";
import PillButton from "./PillButton.jsx";
import { GithubIcon } from "./BrandIcons.jsx";

/**
 * Grande carte projet de la section Réalisations : texte d'un côté, aperçu
 * dans une fenêtre de navigateur posée sur un fond dégradé de l'autre.
 * Le côté de l'image alterne d'une carte à l'autre (`index`).
 *
 * Si `image` ne charge pas (capture pas encore ajoutée dans /public/assets/projects),
 * une vignette de repli est affichée, pour ne jamais casser la mise en page.
 */
export default function ProjectCard({ project, index = 0 }) {
  const { title, description, image, stack = [], links = {}, icon: Icon, category, type, role, year } = project;

  // Fiche technique façon cartel de musée : les lignes sans valeur ne s'affichent pas.
  const facts = [
    { label: "Type", value: type || category },
    { label: "Stack", value: stack.join(", ") },
    { label: "Mon rôle", value: role },
    { label: "Année", value: year },
  ].filter((fact) => fact.value);
  const [imageFailed, setImageFailed] = useState(false);
  const imageFirst = index % 2 === 1;

  return (
    <article
      className="project-card group relative grid gap-8 overflow-hidden rounded-[2rem] border border-white dark:border-white/8
        bg-white dark:bg-ink-900 p-5 sm:p-8 lg:grid-cols-12 lg:gap-10 lg:p-10
        shadow-[0_30px_60px_-30px_rgb(5_7_13/0.25)] dark:shadow-[0_30px_60px_-30px_rgb(0_0_0/0.7)]"
    >
      {/* Voile qui assombrit la carte quand la suivante s'empile dessus (animé dans Projects) */}
      <div aria-hidden="true" className="project-dim pointer-events-none absolute inset-0 z-10 bg-ink-950 opacity-0" />
      {/* Texte */}
      <div className={`relative flex flex-col justify-between gap-8 lg:col-span-5 ${imageFirst ? "lg:order-2" : ""}`}>
        <div className="flex flex-col gap-5">
          <div className="flex justify-end">
            <span aria-hidden="true" className="font-display text-6xl sm:text-7xl font-semibold leading-none tracking-tighter text-ink-950/6 dark:text-white/6">
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>
          <h3 className="font-display text-2xl sm:text-3xl font-semibold leading-tight tracking-tight text-ink-950 dark:text-white">
            {title}
          </h3>
          <p className="text-sm sm:text-base leading-relaxed text-ink-500 dark:text-ink-400">{description}</p>
          <dl className="border-b border-ink-100 dark:border-white/10 text-sm">
            {facts.map(({ label, value }) => (
              <div key={label} className="grid grid-cols-[6.5rem_1fr] gap-4 border-t border-ink-100 dark:border-white/10 py-2.5">
                <dt className="text-ink-400 dark:text-ink-500">{label}</dt>
                <dd className="font-medium text-ink-800 dark:text-ink-200">{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {(links.demo || links.code) && (
          <div className="flex flex-wrap items-center gap-5">
            {links.demo && (
              <PillButton href={links.demo} target="_blank" rel="noopener noreferrer">
                Voir le site
              </PillButton>
            )}
            {links.code && (
              <a
                href={links.code}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-ink-600 dark:text-ink-300 hover:text-azure-600 dark:hover:text-azure-400 transition-colors"
              >
                <GithubIcon size={16} /> Code source
              </a>
            )}
          </div>
        )}
      </div>

      {/* Aperçu */}
      <div
        className={`relative overflow-hidden rounded-3xl bg-linear-to-br from-azure-600 via-azure-500 to-azure-200 dark:to-azure-800
          p-4 sm:p-8 lg:p-10 lg:col-span-7 ${imageFirst ? "lg:order-1" : ""}`}
      >
        {/* Décor : anneaux et halo */}
        <div aria-hidden="true" className="absolute -right-24 -top-24 h-72 w-72 rounded-full border border-white/25" />
        <div aria-hidden="true" className="absolute -right-40 -top-40 h-[28rem] w-[28rem] rounded-full border border-white/15" />
        <div aria-hidden="true" className="absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-white/30 blur-3xl" />

        <div
          className="project-frame relative overflow-hidden rounded-xl bg-white dark:bg-ink-800 shadow-2xl shadow-navy-950/30
            transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-2 group-hover:-rotate-1"
        >
          <div className="flex h-7 items-center gap-1.5 bg-ink-100 dark:bg-ink-900 px-3">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          </div>
          <div className="aspect-[16/9] overflow-hidden">
            {!imageFailed ? (
              <img
                src={image}
                alt={`Aperçu du projet ${title}`}
                loading="lazy"
                decoding="async"
                onError={() => setImageFailed(true)}
                className="h-full w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-ink-300 dark:text-ink-600">
                {Icon ? <Icon size={48} strokeWidth={1.25} /> : <LayoutTemplate size={48} strokeWidth={1.25} />}
              </div>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
