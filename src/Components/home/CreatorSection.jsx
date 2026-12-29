import { ArrowUpRight } from "lucide-react";
import Section from "../ui/Section";
import Container from "../ui/Container";
import SectionIntro from "../SectionIntro";
import { CREATOR } from "../../content/work";

export default function CreatorSection() {
  return (
    <Section
      id="creator"
      divided
      spacing="loose"
      aria-labelledby="creator-heading"
      className="scroll-mt-24"
    >
      <Container>
        <SectionIntro
          id="creator-heading"
          eyebrow="Creator"
          title="Kotlin Talks, build-in-public notes, and essays."
          description="Short explanations for people learning Android, honest notes from the build, and longer writing when an idea needs room."
        />

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-3 lg:gap-0">
          {CREATOR.channels.map((channel, index) => (
            <article
              key={channel.id}
              className={`min-w-0 border-t border-border pt-6 ${
                index === 0
                  ? "lg:pr-8 xl:pr-10"
                  : "lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0 xl:pl-10"
              }`}
            >
              <div className="flex items-baseline justify-between gap-4">
                <span className="font-mono text-label font-medium uppercase tracking-label text-steel">
                  0{index + 1}
                </span>
                <span className="text-right text-small text-slate-500">
                  {channel.format}
                </span>
              </div>

              <h3 className="mt-4 font-display text-h3 font-semibold text-paper">
                {channel.name}
              </h3>

              {channel.feature && (
                <p className="mt-3">
                  <span className="inline-flex items-center rounded-control border border-accent-border bg-accent-muted px-2 py-0.5 text-label font-medium text-accent-text">
                    {channel.feature}
                  </span>
                </p>
              )}

              <p className="mt-3 max-w-md text-pretty text-body text-slate-400">
                {channel.body}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-1">
                {channel.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-1 rounded-control text-small font-medium text-slate-300 transition-colors hover:text-accent-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-soft"
                  >
                    {link.label}
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}
