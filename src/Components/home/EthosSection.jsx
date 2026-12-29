import Section from "../ui/Section";
import Container from "../ui/Container";
import SectionIntro from "../SectionIntro";
import { ETHOS } from "../../content/work";

export default function EthosSection() {
  return (
    <Section
      id="ethos"
      divided
      spacing="loose"
      aria-labelledby="ethos-heading"
      className="scroll-mt-24"
    >
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div className="min-w-0">
            <SectionIntro
              id="ethos-heading"
              eyebrow="Inner Compass"
              title={ETHOS.statement}
              description={ETHOS.intro}
            />
          </div>

          <div className="min-w-0">
            <dl className="grid grid-cols-1 gap-x-8 gap-y-7 sm:grid-cols-2">
              {ETHOS.principles.map((principle) => (
                <div
                  key={principle.title}
                  className="border-t border-border pt-4"
                >
                  <dt className="font-display text-h4 font-semibold text-paper">
                    {principle.title}
                  </dt>
                  <dd className="mt-2 text-pretty text-small leading-relaxed text-slate-400">
                    {principle.body}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-10 border-t border-border pt-6">
              <p className="font-mono text-label font-medium uppercase tracking-[0.14em] text-steel">
                Paired with the work
              </p>
              <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2">
                {ETHOS.pairings.map((pair) => (
                  <div key={pair.name}>
                    <h3 className="font-display text-h4 font-semibold text-paper">
                      {pair.name}
                      <span className="ml-2 font-sans text-small font-normal text-slate-500">
                        {pair.meaning}
                      </span>
                    </h3>
                    <p className="mt-1.5 text-pretty text-small leading-relaxed text-slate-400">
                      {pair.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
