import { marqueeRows, skillCategories } from "../../data/portfolioData.js";
import StackedSection from "../layout/StackedSection.jsx";
import SectionHeading from "../ui/SectionHeading.jsx";
import SkillCard from "../ui/SkillCard.jsx";
import TechMarquee from "../ui/TechMarquee.jsx";

export default function Skills() {
  return (
    <StackedSection id="competences" tone="navy" className="pt-24 sm:pt-32 pb-32 sm:pb-44">
      <div className="flex flex-col gap-16">
        <div className="section-shell">
          <SectionHeading
            index={2}
            tone="inverse"
            eyebrow="Stack technique"
            title="Compétences & outils"
            description="Les technologies avec lesquelles je construis des produits fiables, du prototypage à la mise en production."
          />
        </div>

        {/* Bandeaux pleine largeur, en sens opposés */}
        <div className="flex flex-col border-y border-white/15 py-4 sm:py-6">
          {marqueeRows.map((row, index) => (
            <TechMarquee key={index} items={row} reverse={index % 2 === 1} outline={index % 2 === 1} />
          ))}
        </div>

        <div className="section-shell grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillCategories.map((category, index) => (
            <SkillCard key={category.id} {...category} index={index} tone="glass" />
          ))}
        </div>
      </div>
    </StackedSection>
  );
}
