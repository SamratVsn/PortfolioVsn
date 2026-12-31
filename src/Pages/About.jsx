import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import SEO from "../Components/SEO";
import PageLayout from "../Components/PageLayout";
import Container from "../Components/ui/Container";
import Section from "../Components/ui/Section";
import Button from "../Components/ui/Button";
import PortraitFrame from "../Components/PortraitFrame";
import SectionIntro from "../Components/SectionIntro";
import SkillGroups from "../Components/SkillGroups";
import {
  CREATOR,
  ETHOS,
  FOUR_SIDES,
  STUDENT,
} from "../content/work";
import { SITE, SOCIAL } from "../content/site";

const socialHref = (label) =>
  SOCIAL.find((entry) => entry.label === label)?.href || "#";

const timeline = [
  {
    period: "2024",
    title: "Foundations in C",
    desc: "Started with C: memory, pointers, structs, and binary file I/O. Built a Student Management System that stores records without a database.",
  },
  {
    period: "2025",
    title: "The web, then Kotlin",
    desc: "Learned HTML, CSS, and JavaScript, then moved to Kotlin to prepare for Android. Explored null safety, coroutines, and extension functions through small projects.",
  },
  {
    period: "Late 2025 – early 2026",
    title: "Android with Compose",
    desc: "Completed Android Basics with Compose, then built Kathmandu, Juice Tracker, Tasks, and The Movie App while learning Room, DataStore, Retrofit, and state management.",
  },
  {
    period: "2026",
    title: "Shipping, studying, and expanding the stack",
    desc: "Released Avalokan v1.0.0 and Tasks through v2.1.0, then rebuilt Avalokan around a Nepal-only MapLibre map, Nearby Heritage, and device-local Add Places for 2.0; started Kotlin Talks, began a Bachelor of Computer Engineering at National College of Engineering (IOE, Lalitpur), and now works with Flutter and Kotlin Spring Boot while preparing for open source through GSoC 2027.",
    active: true,
  },
];

export default function About() {
  const title =
    "About Samrat Parajuli | Software & Android Engineer & Computer Engineering Student";
  const description =
    "Samrat Parajuli (SamratVsn) is a software and Android engineer and first-semester Computer Engineering student at National College of Engineering (IOE, Lalitpur). Builds native Android apps with Kotlin and Jetpack Compose, Flutter clients, and Kotlin Spring Boot services; creator of Kotlin Talks.";

  return (
    <PageLayout>
      <SEO
        title={title}
        description={description}
        ogUrl={`${SITE.origin}/about`}
        schema={[
          {
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": `${SITE.origin}/about#webpage`,
            url: `${SITE.origin}/about`,
            name: title,
            description,
            isPartOf: { "@id": `${SITE.origin}/#website` },
            about: { "@id": `${SITE.origin}/#person` },
            speakable: {
              "@type": "SpeakableSpecification",
              cssSelector: ["main h1", "main > section:first-of-type p"],
            },
          },
        ]}
      />

      {/* 1. Introduction */}
      <Container className="pt-10 sm:pt-14">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-16">
          <div className="min-w-0">
            <p className="font-mono text-label font-medium uppercase tracking-label text-slate-400">
              Software &amp; Android Engineer · Computer Engineering Student
            </p>
            <h1 className="mt-4 max-w-2xl text-balance font-display text-h1 font-semibold text-paper">
              Engineering resilient software, from Kotlin to the core.
            </h1>

            <div className="mt-6 max-w-measure space-y-4 text-pretty text-body-lg text-slate-400">
              <p>
                I&apos;m Samrat Parajuli, a software and Android engineer and a
                first-semester Computer Engineering student at National College
                of Engineering (IOE, Lalitpur), after NEB Grade 12. I build
                native Android apps with Kotlin and Jetpack Compose,
                cross-platform Flutter clients, and Kotlin Spring Boot services
                — and I care about the architecture underneath.
              </p>
              <p>
                My work sits between four sides: building software, studying
                the fundamentals, sharing what I learn through Kotlin Talks and
                writing, and a quiet inner practice that keeps the rest steady.
                I started with C and the web, then found the part I keep coming
                back to: making systems that stay reliable when the network
                drops, the data grows, or the requirements change.
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Button to="/projects" size="md">
                See my work
                <ArrowUpRight size={14} aria-hidden="true" />
              </Button>
              <Button to="/contact" variant="secondary" size="md">
                Get in touch
              </Button>
            </div>

            <dl className="mt-9 grid grid-cols-1 gap-x-8 gap-y-5 border-t border-border pt-6 sm:grid-cols-2">
              <div>
                <dt className="text-small text-slate-500">Based in</dt>
                <dd className="mt-1 text-small font-medium text-slate-300">
                  Lalitpur, Nepal
                </dd>
              </div>
              <div>
                <dt className="text-small text-slate-500">Studying</dt>
                <dd className="mt-1 text-small font-medium text-slate-300">
                  Computer Engineering, NCE (IOE, Lalitpur)
                </dd>
              </div>
              <div>
                <dt className="text-small text-slate-500">Builds with</dt>
                <dd className="mt-1 text-small font-medium text-slate-300">
                  Kotlin, Jetpack Compose, Flutter, Spring Boot, React
                </dd>
              </div>
              <div>
                <dt className="text-small text-slate-500">Creating</dt>
                <dd className="mt-1 text-small font-medium text-slate-300">
                  Kotlin Talks, build-in-public notes, essays
                </dd>
              </div>
            </dl>
          </div>

          <div className="min-w-0">
            <PortraitFrame
              imageKey="hero-image"
              alt="Portrait of Samrat Parajuli, software and Android engineer and Computer Engineering student"
              sizes="(min-width: 1024px) 30rem, 84vw"
              loading="eager"
              fetchPriority="high"
              className="max-w-[21rem] sm:max-w-[25rem] lg:ml-auto lg:mr-0"
              caption={
                <>
                  <span>Lalitpur, Nepal</span>
                  <span>NCE · Computer Engineering</span>
                </>
              }
            />
          </div>
        </div>
      </Container>

      {/* 2. Four sides */}
      <Section divided spacing="loose" aria-labelledby="sides-heading">
        <Container>
          <SectionIntro
            id="sides-heading"
            eyebrow="The four sides"
            title="One person, four throughlines."
            description="Each side feeds the others: the code makes the writing concrete, the study sharpens the code, and the practice keeps the pace honest."
          />

          <dl className="mt-10 grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2">
            {FOUR_SIDES.map((side) => (
              <div key={side.id} className="border-t border-border pt-5">
                <dt>
                  <span className="block font-mono text-label font-medium uppercase tracking-label text-steel">
                    {side.label}
                  </span>
                  <span className="mt-2 block font-display text-h3 font-semibold leading-snug text-paper">
                    {side.title}
                  </span>
                </dt>
                <dd className="mt-2 max-w-lg text-pretty text-body text-slate-400">
                  {side.body}
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </Section>

      {/* 3. Student & journey */}
      <Section divided spacing="loose" aria-labelledby="journey-heading">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <div className="min-w-0">
              <SectionIntro
                id="journey-heading"
                eyebrow="Student"
                title="How I got here."
                description={STUDENT.note}
              />

              <dl className="mt-8 border-t border-border">
                {STUDENT.facts.map((fact) => (
                  <div
                    key={fact.label}
                    className="grid grid-cols-[6.5rem_minmax(0,1fr)] items-baseline gap-4 border-b border-border py-3.5 sm:grid-cols-[8.5rem_minmax(0,1fr)]"
                  >
                    <dt className="font-mono text-label font-medium uppercase tracking-label text-slate-500">
                      {fact.label}
                    </dt>
                    <dd className="text-pretty text-small leading-relaxed text-slate-300">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <ol className="min-w-0 border-t border-border">
              {timeline.map((step) => (
                <li
                  key={step.period}
                  className="grid gap-2 border-b border-border py-5 sm:grid-cols-[8.5rem_1fr] sm:gap-6"
                >
                  <div className="pt-0.5">
                    <span
                      className={`text-small font-medium ${
                        step.active ? "text-accent-text" : "text-slate-500"
                      }`}
                    >
                      {step.period}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-display text-h4 font-semibold text-paper">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 max-w-measure text-small leading-relaxed text-slate-400">
                      {step.desc}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </Section>

      {/* 4. Toolkit */}
      <Section divided spacing="loose" aria-labelledby="toolkit-heading">
        <Container>
          <SectionIntro
            id="toolkit-heading"
            eyebrow="Skills"
            title="Grouped by how I use it."
            description="Native Android first, then the cross-platform clients, services, and web builds around it."
            className="mb-10 sm:mb-12"
          />
          <SkillGroups />
        </Container>
      </Section>

      {/* 5. Creator */}
      <Section divided spacing="loose" aria-labelledby="about-creator-heading">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionIntro
              id="about-creator-heading"
              eyebrow="Content Creator"
              title="Learning in public, on purpose."
              description="Kotlin Talks turns small Kotlin ideas into short videos. LinkedIn carries the build-in-public notes and student reflections. Longer essays take their time."
            />
            <Link
              to="/#creator"
              className="mb-1 inline-flex min-h-11 items-center gap-1.5 rounded-control text-small font-medium text-slate-300 transition-colors hover:text-accent-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-soft"
            >
              Explore the creator work
              <ArrowUpRight size={13} aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-6">
            {CREATOR.channels.map((channel) => (
              <div
                key={channel.id}
                className="border-t border-border pt-5"
              >
                <h3 className="font-display text-h4 font-semibold text-paper">
                  {channel.name}
                </h3>
                <p className="mt-1 text-small text-slate-500">
                  {channel.format}
                </p>
                <p className="mt-2.5 text-pretty text-small leading-relaxed text-slate-400">
                  {channel.body}
                </p>
                <div className="mt-4 flex flex-wrap gap-x-4">
                  {channel.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-1 rounded-control text-small font-medium text-slate-300 transition-colors hover:text-accent-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-soft"
                    >
                      {link.label}
                      <ArrowUpRight size={12} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* 6. Ethos */}
      <Section divided spacing="loose" aria-labelledby="about-ethos-heading">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <SectionIntro
              id="about-ethos-heading"
              eyebrow="Inner Compass"
              title={ETHOS.statement}
              description={ETHOS.intro}
            />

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

              <div className="mt-9 border-t border-border pt-5">
                <p className="font-mono text-label font-medium uppercase tracking-label text-steel">
                  Paired with the work
                </p>
                <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2">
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

      {/* 7. CTA */}
      <Section divided spacing="loose" aria-labelledby="about-cta-heading">
        <Container variant="narrow" className="text-center">
          <h2
            id="about-cta-heading"
            className="mx-auto max-w-xl text-balance font-display text-h2 font-semibold text-paper"
          >
            Let&apos;s build something worth keeping.
          </h2>
          <p className="mx-auto mt-4 max-w-measure text-pretty text-body text-slate-400">
            I&apos;m open to Android, Flutter, and Kotlin backend work,
            collaborations, and conversations about software, study, or
            practice. If the app is the product, I would like to hear about it.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Button to="/contact" size="md">
              Get in touch <ArrowUpRight size={14} aria-hidden="true" />
            </Button>
            <Button href={socialHref("GitHub")} variant="secondary" size="md">
              <FaGithub size={15} aria-hidden="true" /> GitHub
            </Button>
            <Button href={socialHref("LinkedIn")} variant="secondary" size="md">
              <FaLinkedin size={15} aria-hidden="true" /> LinkedIn
            </Button>
          </div>
        </Container>
      </Section>
    </PageLayout>
  );
}
