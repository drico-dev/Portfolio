import { motion } from "motion/react";
import { Sparkles } from "lucide-react";
import { personalInfo, services } from "../../data/portfolioData.js";
import StackedSection from "../layout/StackedSection.jsx";
import SectionHeading from "../ui/SectionHeading.jsx";
import ServiceCard from "../ui/ServiceCard.jsx";
import PillButton from "../ui/PillButton.jsx";

export default function Services() {
  return (
    <StackedSection id="services" tone="base" className="pt-24 sm:pt-32 pb-32 sm:pb-44">
      <div className="section-shell flex flex-col gap-16">
        <SectionHeading
          index={3}
          eyebrow="Ce que je propose"
          title="Services"
          description="Du site vitrine à l'application métier sur mesure, un accompagnement complet sur la partie technique."
        />

        {/* Mosaïque : 6 services sur 3 colonnes + une carte d'appel à l'action sur toute la hauteur */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <ServiceCard key={service.id} {...service} index={index} tone={index % 2 === 0 ? "gradient" : "light"} />
          ))}

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative overflow-hidden rounded-3xl border border-ink-100 dark:border-white/8 bg-mist-50 dark:bg-ink-900 p-7
              flex flex-col justify-end gap-6 min-h-96 sm:col-span-2 lg:col-span-1 lg:col-start-4 lg:row-start-1 lg:row-span-2"
          >
            {/* Visuel dégradé en haut de la carte */}
            <div aria-hidden="true" className="absolute inset-x-4 top-4 h-[45%] rounded-2xl bg-linear-to-b from-azure-500 to-azure-200/0 overflow-hidden">
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-40 w-40 rounded-full border border-white/40" />
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-64 w-64 rounded-full border border-white/20" />
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-azure-600 shadow-xl">
                <Sparkles size={28} strokeWidth={1.5} />
              </div>
            </div>

            <span className="relative w-fit rounded-full bg-white dark:bg-ink-800 border border-ink-100 dark:border-white/10 px-3.5 py-1.5 text-xs font-medium text-ink-600 dark:text-ink-300">
              {personalInfo.availability}
            </span>
            <div className="relative flex flex-col gap-2">
              <h3 className="font-display text-3xl font-semibold leading-tight tracking-tight text-ink-950 dark:text-white">
                Un projet en tête ?
              </h3>
              <p className="text-sm leading-relaxed text-ink-500 dark:text-ink-400">
                Parlons-en : je vous réponds sous 24h avec une première estimation.
              </p>
            </div>
            <PillButton href="#contact" className="relative">
              Démarrer un projet
            </PillButton>
          </motion.div>
        </div>
      </div>
    </StackedSection>
  );
}
