import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import Section from "../ui/Section";
import Container from "../ui/Container";
import SectionIntro from "../SectionIntro";
import { STUDENT } from "../../content/work";

export default function StudentSection() {
  return (
    <Section
      id="student"
      divided
      spacing="loose"
      aria-labelledby="student-heading"
      className="scroll-mt-24"
    >
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <div className="min-w-0">
            <SectionIntro
              id="student-heading"
              eyebrow="Student"
              title="Fundamentals first, building alongside them."
              description="First-semester Bachelor of Computer Engineering at National College of Engineering (IOE, Lalitpur), after NEB Grade 12. Coursework in C, mathematics, and digital logic runs beside Kotlin data structures and open-source preparation."
            />

            <p className="mt-6 max-w-lg text-pretty text-small leading-relaxed text-slate-500">
              {STUDENT.note}
            </p>

            <Link
              to="/about"
              className="mt-6 inline-flex min-h-11 items-center gap-1.5 rounded text-small font-medium text-slate-300 transition-colors hover:text-accent-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-soft"
            >
              More about me
              <ArrowUpRight size={13} aria-hidden="true" />
            </Link>
          </div>

          <div className="min-w-0">
            <dl className="border-t border-border">
              {STUDENT.facts.map((fact) => (
                <div
                  key={fact.label}
                  className="grid grid-cols-[6.5rem_minmax(0,1fr)] items-baseline gap-4 border-b border-border py-4 sm:grid-cols-[8.5rem_minmax(0,1fr)]"
                >
                  <dt className="font-mono text-label font-medium uppercase tracking-[0.14em] text-slate-500">
                    {fact.label}
                  </dt>
                  <dd className="text-pretty text-body leading-snug text-slate-300">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Container>
    </Section>
  );
}
