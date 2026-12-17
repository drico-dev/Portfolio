import { ArrowRight } from "lucide-react";

const TONES = {
  // Noir en mode clair, blanc en mode sombre
  default: {
    pill: "bg-ink-950 text-white dark:bg-white dark:text-ink-950",
    fill: "before:bg-azure-600",
    hoverText: "group-hover:text-white",
  },
  // Sur fond bleu nuit ou dégradé
  light: {
    pill: "bg-white text-ink-950",
    fill: "before:bg-azure-600",
    hoverText: "group-hover:text-white",
  },
};

/**
 * Bouton « pilule + rond flèche » : un libellé dans une pilule, collé à un
 * rond qui porte la flèche. Au survol, un fond bleu monte dans la pilule et
 * la flèche pivote. Rendu en <a> si `href` est fourni, en <button> sinon.
 */
export default function PillButton({ href, children, tone = "default", icon: Icon = ArrowRight, rotateIcon = true, className = "", ...props }) {
  const Tag = href ? "a" : "button";
  const styles = TONES[tone] ?? TONES.default;
  const piece = `relative isolate overflow-hidden ${styles.pill}
    before:absolute before:inset-0 before:-z-10 before:rounded-[inherit] ${styles.fill}
    before:translate-y-[101%] before:transition-transform before:duration-500 before:ease-[cubic-bezier(0.16,1,0.3,1)]
    group-hover:before:translate-y-0 transition-colors duration-300 ${styles.hoverText}`;

  return (
    <Tag href={href} className={`group inline-flex items-center ${className}`} {...props}>
      <span className={`${piece} inline-flex h-12 items-center rounded-full px-6 text-sm font-medium`}>{children}</span>
      <span className={`${piece} -ml-1 inline-flex h-12 w-12 items-center justify-center rounded-full before:delay-75`}>
        <Icon size={18} className={`transition-transform duration-500 ease-signature ${rotateIcon ? "group-hover:-rotate-45" : "group-hover:scale-110"}`} />
      </span>
    </Tag>
  );
}
