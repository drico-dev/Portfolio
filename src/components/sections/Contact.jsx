import { motion } from "motion/react";
import { FileDown, Send } from "lucide-react";
import { contactMethods, personalInfo, socialLinks } from "../../data/portfolioData.js";
import StackedSection from "../layout/StackedSection.jsx";
import SectionHeading from "../ui/SectionHeading.jsx";
import Button from "../ui/Button.jsx";
import PillButton from "../ui/PillButton.jsx";

export default function Contact() {
  return (
    <StackedSection id="contact" tone="navy" className="pt-24 sm:pt-32 pb-20 sm:pb-28">
      <div className="section-shell flex flex-col gap-16">
        <SectionHeading
          index={5}
          tone="inverse"
          eyebrow="Contact"
          title="Discutons de votre projet"
          description="Une idée de site, une application à concevoir, ou juste une question sur une stack technique — je réponds sous 24h."
        />

        <div className="grid lg:grid-cols-[1fr_1fr] gap-6">
          {/* Moyens de contact */}
          <div className="grid sm:grid-cols-2 gap-4">
            {contactMethods.map(({ id, icon: Icon, label, value, href }, index) => {
              const content = (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.45, delay: index * 0.07, ease: [0.16, 1, 0.3, 1] }}
                  className="glass rounded-2xl p-5 flex flex-col gap-3 h-full hover:bg-white/12 hover:border-white/25 transition-colors duration-200"
                >
                  <div className="w-9 h-9 rounded-lg bg-azure-400/20 flex items-center justify-center text-azure-200">
                    <Icon size={18} />
                  </div>
                  <div>
                    <p className="text-xs font-mono text-azure-200/70 mb-1">{label}</p>
                    <p className="text-sm font-medium text-white wrap-break-word">{value}</p>
                  </div>
                </motion.div>
              );

              return (
                <div key={id}>
                  {href ? (
                    <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="block h-full">
                      {content}
                    </a>
                  ) : (
                    content
                  )}
                </div>
              );
            })}
          </div>

          {/* Panneau CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="relative overflow-hidden rounded-3xl bg-linear-to-br from-azure-500 via-azure-600 to-azure-700 text-white p-8 flex flex-col justify-between gap-8"
          >
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-[0.08]"
              style={{
                backgroundImage:
                  "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
                backgroundSize: "32px 32px",
              }}
            />

            <div className="relative flex flex-col gap-3">
              <span className="eyebrow text-azure-100! dark:text-azure-100!">// Prêt à collaborer ?</span>
              <h3 className="font-display text-2xl font-semibold">{personalInfo.name}</h3>
              <p className="text-sm text-azure-100 leading-relaxed">{personalInfo.availability}.</p>
            </div>

            <div className="relative flex flex-wrap items-center gap-3">
              <PillButton href={socialLinks.find((s) => s.id === "email")?.href} tone="light" icon={Send}>
                M'envoyer un message
              </PillButton>
              <Button
                href={personalInfo.cvFile}
                download
                variant="secondary"
                icon={FileDown}
                className="h-12 border-white/30 text-white hover:text-white hover:border-white"
              >
                Télécharger mon CV
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </StackedSection>
  );
}
