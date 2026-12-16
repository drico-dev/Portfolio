import { footerLinks, personalInfo, socialLinks } from "../../data/portfolioData.js";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-navy-900 dark:bg-navy-950 text-white">
      <div className="section-shell border-t border-white/10 py-10 flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-2">
          <a href="#accueil" className="font-display font-semibold text-lg text-white">
            <span className="text-azure-300">{"<"}</span>
            {personalInfo.initials}
            <span className="text-azure-300">{" />"}</span>
          </a>
          <p className="text-sm text-azure-100/70 max-w-xs">{personalInfo.tagline}</p>
        </div>

        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {footerLinks.map((link) => (
            <li key={link.id}>
              <a
                href={link.href}
                className="text-sm text-azure-100/70 hover:text-white transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <ul className="flex items-center gap-3">
          {socialLinks.map(({ id, label, href, icon: Icon }) => (
            <li key={id}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-9 h-9 flex items-center justify-center rounded-full border border-white/15 text-azure-100/80 hover:text-white hover:bg-white/10 hover:border-white/30 transition-colors"
              >
                <Icon size={16} />
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="section-shell pb-8">
        <p className="text-xs font-mono text-azure-100/50">
          © {year} {personalInfo.name}. Tous droits réservés.
        </p>
      </div>
    </footer>
  );
}
