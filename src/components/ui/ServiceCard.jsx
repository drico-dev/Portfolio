import { motion } from "motion/react";

const TONES = {
  gradient: {
    card: "bg-linear-to-b from-azure-600 via-azure-500 to-azure-300 dark:to-azure-700 text-white border-transparent",
    title: "text-white",
    text: "text-azure-50/90",
    icon: "bg-white text-azure-600",
    number: "text-white/15",
  },
  light: {
    card: "bg-mist-50 dark:bg-ink-900 border-ink-100 dark:border-white/8",
    title: "text-ink-950 dark:text-white",
    text: "text-ink-500 dark:text-ink-400",
    icon: "bg-azure-600 text-white",
    number: "text-ink-950/5 dark:text-white/5",
  },
};

/**
 * Carte de présentation d'un service, en dégradé bleu ou en fond clair.
 * Reçoit un objet { title, icon, description } — voir portfolioData.js -> services
 */
export default function ServiceCard({ title, icon: Icon, description, index = 0, tone = "light" }) {
  const styles = TONES[tone] ?? TONES.light;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.9, delay: (index % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -6 }}
      className={`group relative overflow-hidden rounded-3xl border p-7 flex flex-col justify-between gap-12 min-h-72 ${styles.card}`}
    >
      {/* Halo clair en bas des cartes en dégradé */}
      {tone === "gradient" && (
        <div aria-hidden="true" className="absolute -bottom-24 left-1/2 h-48 w-[120%] -translate-x-1/2 rounded-full bg-white/25 blur-3xl" />
      )}

      <span aria-hidden="true" className={`absolute right-6 bottom-3 font-display text-7xl font-semibold leading-none select-none ${styles.number}`}>
        {String(index + 1).padStart(2, "0")}
      </span>

      <div className="relative flex flex-col gap-3">
        <h3 className={`font-display text-2xl font-semibold leading-tight tracking-tight max-w-[14rem] ${styles.title}`}>{title}</h3>
        <p className={`text-sm leading-relaxed ${styles.text}`}>{description}</p>
      </div>

      <div
        className={`relative w-12 h-12 rounded-full flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-[-12deg] group-hover:scale-110 ${styles.icon}`}
      >
        <Icon size={20} strokeWidth={1.75} />
      </div>
    </motion.div>
  );
}
