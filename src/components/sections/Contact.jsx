import { motion } from "motion/react";
import { FileDown } from "lucide-react";
import { contactForm, contactMethods, personalInfo, whatsappLink } from "../../data/portfolioData.js";
import StackedSection from "../layout/StackedSection.jsx";
import SectionHeading from "../ui/SectionHeading.jsx";
import Button from "../ui/Button.jsx";
import PillButton from "../ui/PillButton.jsx";
import ContactForm from "../ui/ContactForm.jsx";
import { WhatsappIcon } from "../ui/BrandIcons.jsx";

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

        <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-6 items-start">
          {/* Formulaire → WhatsApp */}
          <ContactForm />

          <div className="flex flex-col gap-6">
            {/* Panneau CTA : contact direct sur WhatsApp */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="relative overflow-hidden rounded-3xl bg-linear-to-br from-azure-500 via-azure-600 to-azure-700 text-white p-8 flex flex-col gap-8"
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
                <span className="w-fit -rotate-[4deg] rounded-full bg-white px-4 py-1.5 text-sm font-medium text-ink-950 shadow-lg shadow-black/20">
                  Plus rapide ?
                </span>
                <h3 className="font-display text-2xl font-semibold">Écrivez-moi directement</h3>
                <p className="text-sm text-azure-100 leading-relaxed">
                  {personalInfo.availability}. Un message sur WhatsApp et on en parle.
                </p>
              </div>

              <div className="relative flex flex-wrap items-center gap-3">
                <PillButton
                  href={whatsappLink(contactForm.quickMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  tone="light"
                  icon={WhatsappIcon}
                  rotateIcon={false}
                >
                  Discuter sur WhatsApp
                </PillButton>
                <Button
                  href={personalInfo.cvFile}
                  download
                  variant="secondary"
                  icon={FileDown}
                  className="h-12 border-white/30 text-white hover:text-white hover:border-white"
                >
                  Mon CV
                </Button>
              </div>
            </motion.div>

            {/* Autres moyens de contact */}
            <ul className="glass rounded-3xl divide-y divide-white/10">
              {contactMethods.map(({ id, icon: Icon, label, value, href }) => {
                const content = (
                  <>
                    <span className="w-9 h-9 shrink-0 rounded-lg bg-azure-400/20 flex items-center justify-center text-azure-200">
                      <Icon size={18} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs font-mono text-azure-200/70">{label}</span>
                      <span className="block text-sm font-medium text-white wrap-break-word">{value}</span>
                    </span>
                  </>
                );
                const rowClasses = "flex items-center gap-4 px-5 py-4";

                return (
                  <li key={id}>
                    {href ? (
                      <a href={href} className={`${rowClasses} rounded-3xl hover:bg-white/5 transition-colors duration-200`}>
                        {content}
                      </a>
                    ) : (
                      <div className={rowClasses}>{content}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </StackedSection>
  );
}
