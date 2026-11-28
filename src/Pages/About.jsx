import SEO from "../Components/SEO";
import PageLayout from "../Components/PageLayout";
import Container from "../Components/ui/Container";
import Section from "../Components/ui/Section";
import Button from "../Components/ui/Button";
import Eyebrow from "../Components/ui/Eyebrow";
import Reveal from "../Components/ui/Reveal";
import ResponsiveImage from "../Components/ui/ResponsiveImage";
import SkillGroups from "../Components/SkillGroups";
import { image } from "../content/images";
import {
  ArrowUpRight,
  BookOpen,
  Code2,
  Lightbulb,
  MapPin,
  PenLine,
  Users,
} from "lucide-react";
import { FaGithub } from "react-icons/fa6";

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
    period: "2026 – now",
    title: "Shipping complete applications",
    desc: "Released Avalokan v1.0.0 and Tasks v2.1.0. Now going deeper into dependency injection, testing, and the architecture behind larger applications.",
    active: true,
  },
];

const principles = [
  {
    title: "Build",
    desc: "Turn concepts into working software instead of stopping at tutorials.",
  },
  {
    title: "Break",
    desc: "Debug, inspect, question, and understand why something works.",
  },
  {
    title: "Share",
    desc: "Document the process and lessons for others and my future self.",
  },
];

const beyondItems = [
  {
    icon: MapPin,
    title: "Nepal",
    desc: "Proudly from Kathmandu. I care about projects in tourism, education, and the community back home.",
  },
  {
    icon: Users,
    title: "Technology events",
    desc: "I attend developer meetups, talks, and community events to learn from people around me.",
  },
  {
    icon: PenLine,
    title: "Writing",
    desc: "I write about what I learn — to think clearly, teach others, and document my own journey.",
  },
  {
    icon: BookOpen,
    title: "Sanskrit & spirituality",
    desc: "I study Sanskrit script and find balance in spirituality — roots that keep my thinking grounded.",
  },
];

const facts = [
  { label: "Location", value: "Kathmandu, Nepal", icon: MapPin },
  { label: "Focus", value: "Android development", icon: Code2 },
  { label: "Stack", value: "Kotlin, Compose, Room, Hilt", icon: Lightbulb },
  { label: "Approach", value: "Build, break, share", icon: BookOpen },
];

export default function About() {
  const title = "About Samrat Parajuli | Android Developer & Computer Engineering Student";
  const description =
    "Samrat Parajuli is an Android developer and Computer Engineering student at National College of Engineering, Nepal. Builds with Kotlin and Jetpack Compose and writes about the learning journey.";

  return (
    <PageLayout>
      <SEO
        title={title}
        description={description}
        ogUrl="https://www.samratparajuli0.com.np/about"
        schema={[
          {
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": "https://www.samratparajuli0.com.np/about#webpage",
            url: "https://www.samratparajuli0.com.np/about",
            name: title,
            description,
            isPartOf: { "@id": "https://www.samratparajuli0.com.np/#website" },
            about: { "@id": "https://www.samratparajuli0.com.np/#person" },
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
            <Eyebrow>About</Eyebrow>
            <h1 className="mt-4 max-w-2xl text-balance font-display text-h1 font-semibold text-paper">
              I build Android apps, then study what makes them work.
            </h1>
            <p className="mt-4 font-mono text-small tracking-[0.04em] text-accent-text">
              Android Developer · Computer Engineering Student, NCE Nepal
            </p>

            <div className="mt-6 max-w-2xl space-y-4 text-pretty text-body-lg text-slate-400">
              <p>
                I&apos;m Samrat Parajuli, an Android developer and Computer
                Engineering student at National College of Engineering in
                Kathmandu. My work sits between two habits: building an app until
                it ships, and taking it apart until I understand why it works.
              </p>
              <p>
                I work in Kotlin and Jetpack Compose, with an interest in
                architecture and the decisions behind a screen — how state moves,
                where data is cached, and how a codebase stays readable as it
                grows. I write about what I learn so the process is useful to
                someone else.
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
              {facts.map(({ label, value, icon: Icon }) => (
                <div key={label}>
                  <dt className="flex items-center gap-1.5 font-mono text-label tracking-[0.08em] text-slate-500">
                    <Icon size={11} className="text-accent" aria-hidden="true" />
                    {label}
                  </dt>
                  <dd className="mt-1 text-small font-medium text-slate-300">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <Reveal className="min-w-0">
            <div className="relative mx-auto w-full max-w-sm">
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-2xl border border-border"
              />
              <ResponsiveImage
                image={image("hero-image")}
                alt="Portrait of Samrat Parajuli, Android developer and Computer Engineering student"
                sizes="(min-width: 1024px) 384px, 100vw"
                className="relative aspect-[4/5] w-full rounded-xl border border-border bg-surface object-cover object-top"
                loading="eager"
              />
            </div>
            <p className="mt-5 text-center font-mono text-label tracking-[0.08em] text-slate-500">
              Kathmandu, Nepal · building with Kotlin & Compose
            </p>
          </Reveal>
        </div>
      </Container>

      {/* 2. Journey */}
      <Section divided spacing="loose" aria-labelledby="journey-heading">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
            <div>
              <Eyebrow className="mb-4">Journey</Eyebrow>
              <h2
                id="journey-heading"
                className="max-w-xs text-balance font-display text-h2 font-semibold text-paper"
              >
                How I got here.
              </h2>
              <p className="mt-4 max-w-xs text-pretty text-body text-slate-400">
                Four stages, in the order they happened.
              </p>
            </div>

            <ol className="border-t border-border">
              {timeline.map((step) => (
                <li
                  key={step.period}
                  className="grid gap-2 border-b border-border py-5 sm:grid-cols-[8.5rem_1fr] sm:gap-6"
                >
                  <div className="flex items-start gap-2 pt-0.5">
                    <span
                      aria-hidden="true"
                      className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${
                        step.active ? "bg-accent" : "bg-slate-600"
                      }`}
                    />
                    <span
                      className={`font-mono text-label tracking-[0.04em] ${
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
                    <p className="mt-1.5 max-w-xl text-small leading-relaxed text-slate-400">
                      {step.desc}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </Section>

      {/* 3. Working principles */}
      <Section divided spacing="loose" aria-labelledby="principles-heading">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Eyebrow className="mb-4">Principles</Eyebrow>
              <h2
                id="principles-heading"
                className="max-w-lg text-balance font-display text-h2 font-semibold text-paper"
              >
                Build, break, share — then build again.
              </h2>
            </div>
            <p className="mb-1 max-w-sm text-small leading-relaxed text-slate-500">
              The loop I keep coming back to, whether I&apos;m shipping a screen
              or reading someone else&apos;s architecture.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-6">
            {principles.map((step, index) => (
              <div
                key={step.title}
                className="border-t border-border pt-5"
              >
                <span className="font-mono text-label tracking-[0.08em] text-accent-text">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 font-display text-h4 font-semibold text-paper">
                  {step.title}
                </h3>
                <p className="mt-2 max-w-xs text-small leading-relaxed text-slate-400">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* 4. Toolkit */}
      <Section divided spacing="loose" aria-labelledby="toolkit-heading">
        <Container>
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6 sm:mb-12">
            <div>
              <Eyebrow className="mb-4">Toolkit</Eyebrow>
              <h2
                id="toolkit-heading"
                className="max-w-lg text-balance font-display text-h2 font-semibold text-paper"
              >
                Grouped by capability.
              </h2>
            </div>
            <p className="mb-1 max-w-sm text-small leading-relaxed text-slate-500">
              Limited to the tools used in the projects on this site.
            </p>
          </div>
          <SkillGroups />
        </Container>
      </Section>

      {/* 5. Beyond code */}
      <Section divided spacing="loose" aria-labelledby="beyond-heading">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
            <div>
              <Eyebrow className="mb-4">Outside</Eyebrow>
              <h2
                id="beyond-heading"
                className="max-w-xs text-balance font-display text-h2 font-semibold text-paper"
              >
                Beyond code.
              </h2>
              <p className="mt-4 max-w-xs text-pretty text-body text-slate-400">
                The person behind the portfolio — what keeps me grounded and
                curious.
              </p>
            </div>

            <ul className="grid grid-cols-1 gap-x-8 sm:grid-cols-2">
              {beyondItems.map((item) => {
                const Icon = item.icon;
                return (
                  <li
                    key={item.title}
                    className="border-t border-border py-5"
                  >
                    <div className="flex items-center gap-2">
                      <Icon size={14} className="text-accent" aria-hidden="true" />
                      <h3 className="font-display text-h4 font-semibold text-paper">
                        {item.title}
                      </h3>
                    </div>
                    <p className="mt-2 text-small leading-relaxed text-slate-400">
                      {item.desc}
                    </p>
                  </li>
                );
              })}
            </ul>
          </div>
        </Container>
      </Section>

      {/* 6. CTA */}
      <Section divided spacing="loose" aria-labelledby="about-cta-heading">
        <Container variant="narrow" className="text-center">
          <h2
            id="about-cta-heading"
            className="mx-auto max-w-xl text-balance font-display text-h2 font-semibold text-paper"
          >
            I&apos;m looking for teams where the app is the product.
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-pretty text-body text-slate-400">
            If the Android app carries the product — not a companion to it — I
            would like to talk about how I can help build it.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Button to="/contact" size="md">
              Get in touch <ArrowUpRight size={14} aria-hidden="true" />
            </Button>
            <Button
              href="https://github.com/SamratVsn"
              variant="secondary"
              size="md"
            >
              <FaGithub size={15} aria-hidden="true" /> GitHub
            </Button>
          </div>
        </Container>
      </Section>
    </PageLayout>
  );
}
