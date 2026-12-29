import Section from "../ui/Section";
import Container from "../ui/Container";

const TOPICS = [
  {
    title: "Flutter & Dart",
    body: "Cross-platform mobile apps from one codebase — widgets, layout, state management, and Dart fundamentals.",
  },
  {
    title: "Spring Boot with Kotlin",
    body: "Kotlin backend services — REST APIs, persistence, and how the server side of an app fits together.",
  },
  {
    title: "Software engineering",
    body: "Design, testing, and the decisions that keep a system maintainable as it grows.",
  },
  {
    title: "Architecture beyond Android",
    body: "Carrying MVVM, clean layering, and offline-first data habits into new mobile stacks.",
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
            <h2
              id="exploring-heading"
              className="max-w-md text-balance font-display text-h2 font-semibold text-paper"
            >
              Learning beyond Android.
            </h2>
            <p className="mt-4 max-w-md text-pretty text-body text-slate-400">
              Android is where I build today, but I want to be useful across the
              whole app — the client on any device and the service behind it.
              Right now I&apos;m learning Flutter (Dart) for cross-platform
              mobile development and Spring Boot (Kotlin) for backend services.
            </p>
            <p className="mt-6 max-w-sm border-l-2 border-border-strong pl-4 text-small leading-relaxed text-slate-500">
              These are areas I&apos;m learning now, not claimed expertise.
            </p>
          </div>

          <ul className="grid grid-cols-1 gap-x-8 sm:grid-cols-2">
            {TOPICS.map((topic) => (
              <li key={topic.title} className="border-t border-border py-5">
                <h3 className="font-display text-h4 font-semibold text-paper">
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
