import Section from "../ui/Section";
import Container from "../ui/Container";
import Eyebrow from "../ui/Eyebrow";

const TOPICS = [
  {
    title: "Python fundamentals",
    body: "Syntax, data structures, and small scripts that make an idea testable.",
  },
  {
    title: "NumPy and pandas",
    body: "Arrays, dataframes, and the habits of working with a real dataset.",
  },
  {
    title: "AI and machine learning",
    body: "Core concepts and how a model is trained, evaluated, and used.",
  },
  {
    title: "Software engineering",
    body: "Design, testing, and the decisions that keep a system maintainable.",
  },
];

export default function LearningSection() {
  return (
    <Section
      id="exploring"
      divided
      spacing="loose"
      aria-labelledby="exploring-heading"
      className="scroll-mt-24"
    >
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start lg:gap-16">
          <div>
            <Eyebrow className="mb-4">Currently exploring</Eyebrow>
            <h2
              id="exploring-heading"
              className="max-w-md text-balance font-display text-h2 font-semibold text-paper"
            >
              Learning what sits underneath.
            </h2>
            <p className="mt-4 max-w-md text-pretty text-body text-slate-400">
              Android is where I build, but I want to understand the layers
              below the screen: how data is shaped, how models learn, and how a
              codebase stays readable as it grows.
            </p>
            <p className="mt-6 max-w-sm border-l-2 border-accent-border pl-4 text-small leading-relaxed text-slate-500">
              These are areas I&apos;m exploring, not claimed expertise.
            </p>
          </div>

          <ul className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2">
            {TOPICS.map((topic) => (
              <li key={topic.title} className="bg-canvas p-5 sm:p-6">
                <span aria-hidden="true" className="block h-1.5 w-1.5 rounded-full bg-accent" />
                <h3 className="mt-4 font-display text-h4 font-semibold text-paper">
                  {topic.title}
                </h3>
                <p className="mt-1.5 text-small leading-relaxed text-slate-400">
                  {topic.body}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </Section>
  );
}
