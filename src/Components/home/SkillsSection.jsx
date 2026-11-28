import Section from "../ui/Section";
import Container from "../ui/Container";
import SectionHeading from "../SectionHeading";
import SkillGroups from "../SkillGroups";

export default function SkillsSection() {
  return (
    <Section
      id="skills"
      divided
      spacing="loose"
      aria-labelledby="skills-heading"
      className="scroll-mt-24"
    >
      <Container>
        <SectionHeading
          id="skills-heading"
          eyebrow="Technical skills"
          title="The stack behind the apps."
          subtitle="Grouped by how I use it, not collected as a badge wall. Everything listed here appears in a project on this site."
        />
        <SkillGroups />
      </Container>
    </Section>
  );
}
