import Section from "../ui/Section";
import Container from "../ui/Container";

const ROWS = [
  {
    label: "Now",
    title: "Learning Flutter and Spring Boot",
    body: "Expanding past Android: Flutter (Dart) for cross-platform mobile apps and Spring Boot (Kotlin) for the backend behind them.",
  },
  {
    label: "Community",
    title: "Meetups and developer talks",
    body: "I join developer meetups and community events in Kathmandu to learn from the people building software around me.",
  },
  {
    label: "2026",
    title: "Two apps released",
    body: "Avalokan v1.0.0 and Tasks v2.1.0 were published as versioned GitHub releases, each with an installable APK.",
  },
  {
    label: "2025",
    title: "Android, in public",
    body: "Worked through Android Basics with Compose, then started writing about the process so the lessons stay useful to someone else.",
  },
  {
    label: "Roots",
    title: "Sanskrit and spirituality",
    body: "I study Sanskrit script and find balance in spirituality — roots that keep my thinking grounded.",
  },
];

export default function CommunitySection() {
  return (
    <Section
      id="community"
      divided
      spacing="loose"
      aria-labelledby="community-heading"
      className="scroll-mt-24"
    >
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <h2
              id="community-heading"
              className="max-w-sm text-balance font-display text-h2 font-semibold text-paper"
            >
              Learning with other developers.
            </h2>
            <p className="mt-4 max-w-sm text-pretty text-body text-slate-400">
              The community is part of how I learn. These are the milestones and
              habits around the code, kept honest and specific.
            </p>
          </div>

          <dl className="border-t border-border">
            {ROWS.map((row) => (
              <div
                key={row.title}
                className="grid gap-2 border-b border-border py-5 sm:grid-cols-[7rem_1fr] sm:gap-6"
              >
                <dt className="text-small font-medium text-slate-500 sm:pt-0.5">
                  {row.label}
                </dt>
                <dd>
                  <p className="font-display text-h4 font-semibold text-paper">
                    {row.title}
                  </p>
                  <p className="mt-1.5 max-w-xl text-small leading-relaxed text-slate-400">
                    {row.body}
                  </p>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </Section>
  );
}
