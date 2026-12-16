import { motion } from "motion/react";

/**
 * Carte d'une catégorie de compétences.
 * Reçoit un objet { title, icon, skills[] } — voir portfolioData.js -> skillCategories
 */
const TONES = {
  default: {
    card: "surface hover:border-azure-500/50",
    icon: "bg-azure-500/10 text-azure-600 dark:text-azure-400",
    title: "text-ink-950 dark:text-white",
    chip: "text-ink-500 dark:text-ink-400 bg-ink-50 dark:bg-ink-800 border-ink-100 dark:border-ink-700",
  },
  // Verre dépoli, pour les sections bleu nuit
  glass: {
    card: "glass hover:bg-white/12 hover:border-white/25",
    icon: "bg-azure-400/20 text-azure-200",
    title: "text-white",
    chip: "text-azure-100 bg-white/6 border-white/12",
  },
};

export default function SkillCard({ title, icon: Icon, skills, index = 0, tone = "default" }) {
  const styles = TONES[tone] ?? TONES.default;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -4 }}
      className={`${styles.card} rounded-2xl p-6 flex flex-col gap-4 transition-colors duration-200`}
    >
      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${styles.icon}`}>
        <Icon size={20} strokeWidth={1.75} />
      </div>

      <h3 className={`font-display text-lg font-semibold ${styles.title}`}>{title}</h3>

      <ul className="flex flex-wrap gap-2">
        {skills.map((skill) => (
          <li
            key={skill}
            className={`text-xs font-mono border rounded-md px-2 py-1 ${styles.chip}`}
          >
            {skill}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}
