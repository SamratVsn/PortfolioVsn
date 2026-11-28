import Reveal from "./ui/Reveal";
import { FaLinkedin } from "react-icons/fa6";
import SectionHeading from "./SectionHeading";
import Section from "./ui/Section";
import Container from "./ui/Container";

function getInitials(name = "") {
  return name
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

function Testimonial({ testimonial, index }) {
  const { quote, name, role, linkedinUrl, avatar } = testimonial;

  return (
    <Reveal
      as="figure"
      delay={index * 60}
      className="flex min-w-0 flex-col border-t border-border pt-6"
    >
      <blockquote className="flex-1">
        <p className="text-pretty text-body leading-relaxed text-slate-300">
          &ldquo;{quote}&rdquo;
        </p>
      </blockquote>

      <figcaption className="mt-6 flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full border border-border-strong bg-elevated font-mono text-label font-medium text-accent-text">
            {avatar ? (
              <img
                src={avatar}
                alt=""
                loading="lazy"
                className="h-full w-full object-cover"
              />
            ) : (
              getInitials(name)
            )}
          </div>

          <div className="min-w-0">
            <p className="truncate text-small font-semibold tracking-tight text-paper">
              {name}
            </p>
            <p className="truncate text-label tracking-normal text-slate-500">{role}</p>
          </div>
        </div>

        {linkedinUrl && (
          <a
            href={linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${name}'s LinkedIn profile (opens in a new tab)`}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border text-slate-400 transition-colors hover:border-accent-border hover:text-accent-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-soft"
          >
            <FaLinkedin size={14} aria-hidden="true" />
          </a>
        )}
      </figcaption>
    </Reveal>
  );
}

export default function TestimonialsSection({ testimonials }) {
  return (
    <Section
      id="testimonials"
      divided
      spacing="loose"
      aria-labelledby="perspectives-heading"
      className="scroll-mt-24"
    >
      <Container>
        <SectionHeading
          id="perspectives-heading"
          eyebrow="Perspectives"
          title="What others say."
          subtitle="From people I've worked or learned alongside."
        />

        <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
          {testimonials.map((testimonial, index) => (
            <Testimonial
              key={testimonial.name}
              testimonial={testimonial}
              index={index}
            />
          ))}
        </div>
      </Container>
    </Section>
  );
}
