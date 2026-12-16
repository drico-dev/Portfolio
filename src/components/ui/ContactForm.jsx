import { useId, useState } from "react";
import { motion } from "motion/react";
import { buildContactMessage, contactForm, whatsappLink } from "../../data/portfolioData.js";
import { WhatsappIcon } from "./BrandIcons.jsx";
import PillButton from "./PillButton.jsx";

const fieldClasses = `w-full rounded-xl bg-white/6 border border-white/15 px-4 py-3 text-sm text-white
  placeholder:text-azure-100/40 transition-colors duration-200
  hover:border-white/25 focus:border-azure-300 focus:bg-white/10 focus:outline-none
  aria-invalid:border-red-300/70`;

/**
 * Formulaire de contact sans serveur : à l'envoi, il compose un message à
 * partir des champs et ouvre WhatsApp avec ce message déjà rédigé.
 */
export default function ContactForm() {
  const uid = useId();
  const [values, setValues] = useState({ name: "", projectType: "", message: "" });
  const [errors, setErrors] = useState({});

  const update = (field) => (event) => {
    setValues((current) => ({ ...current, [field]: event.target.value }));
    if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const name = values.name.trim();
    const message = values.message.trim();

    const nextErrors = {};
    if (!name) nextErrors.name = "Indiquez votre nom.";
    if (!message) nextErrors.message = "Décrivez votre projet en quelques mots.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const text = buildContactMessage({ name, projectType: values.projectType, message });
    window.open(whatsappLink(text), "_blank", "noopener,noreferrer");
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      noValidate
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="glass rounded-3xl p-6 sm:p-8 flex flex-col gap-6"
    >
      {/* Nom */}
      <div className="flex flex-col gap-2">
        <label htmlFor={`${uid}-name`} className="text-xs font-mono text-azure-200/80">
          Nom
        </label>
        <input
          id={`${uid}-name`}
          type="text"
          autoComplete="name"
          value={values.name}
          onChange={update("name")}
          placeholder={contactForm.placeholders.name}
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={errors.name ? `${uid}-name-error` : undefined}
          className={fieldClasses}
        />
        {errors.name && (
          <p id={`${uid}-name-error`} className="text-xs text-red-200">
            {errors.name}
          </p>
        )}
      </div>

      {/* Type de projet */}
      <fieldset className="flex flex-col gap-2">
        <legend className="text-xs font-mono text-azure-200/80 mb-2">
          Type de projet <span className="text-azure-200/50">(facultatif)</span>
        </legend>
        <div className="flex flex-wrap gap-2">
          {contactForm.projectTypes.map((type) => (
            <label
              key={type}
              className="cursor-pointer rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-azure-100
                transition-colors duration-200 hover:border-white/30 hover:text-white
                has-checked:border-white has-checked:bg-white has-checked:text-ink-950
                has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-azure-300"
            >
              <input
                type="radio"
                name={`${uid}-project-type`}
                value={type}
                checked={values.projectType === type}
                onChange={update("projectType")}
                className="sr-only"
              />
              {type}
            </label>
          ))}
        </div>
      </fieldset>

      {/* Message */}
      <div className="flex flex-col gap-2">
        <label htmlFor={`${uid}-message`} className="text-xs font-mono text-azure-200/80">
          Message
        </label>
        <textarea
          id={`${uid}-message`}
          rows={5}
          value={values.message}
          onChange={update("message")}
          placeholder={contactForm.placeholders.message}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? `${uid}-message-error` : undefined}
          className={`${fieldClasses} resize-y min-h-32`}
        />
        {errors.message && (
          <p id={`${uid}-message-error`} className="text-xs text-red-200">
            {errors.message}
          </p>
        )}
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
        <PillButton type="submit" tone="light" icon={WhatsappIcon} rotateIcon={false} className="self-start shrink-0">
          {contactForm.submitLabel}
        </PillButton>
        <p className="text-xs text-azure-100/60 leading-relaxed">{contactForm.note}</p>
      </div>
    </motion.form>
  );
}
