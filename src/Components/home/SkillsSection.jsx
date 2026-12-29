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
          title="The stack behind the software."
          subtitle="Native Android first, then the cross-platform clients, services, and web builds around it. Grouped by how I use each tool, not collected as a badge wall."
        />
        <SkillGroups />
      </Container>
    </Section>
  );
}
