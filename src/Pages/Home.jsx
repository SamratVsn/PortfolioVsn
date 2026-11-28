import { Link } from "react-router-dom";
import Header from "../Components/Header";
import SEO from "../Components/SEO";
import { SITE } from "../Components/seoHead";
import Footer from "../Components/Footer";
import Hero from "../Components/Hero";
import SectionHeading from "../Components/SectionHeading";
import TestimonialsSection from "../Components/TestimonialsSection";
import Reveal from "../Components/ui/Reveal";
import Section from "../Components/ui/Section";
import Container from "../Components/ui/Container";
import Button from "../Components/ui/Button";
import Eyebrow from "../Components/ui/Eyebrow";
import ResponsiveImage from "../Components/ui/ResponsiveImage";
import FeaturedProjects from "../Components/home/FeaturedProjects";
import SkillsSection from "../Components/home/SkillsSection";
import LearningSection from "../Components/home/LearningSection";
import CommunitySection from "../Components/home/CommunitySection";
import { image } from "../content/images";
import { ArrowUpRight, ArrowRight, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";

/* -- writing ---------------------------------------------------------------- */

const notePreviews = [
  {
    title: "Building your first Android App",
    date: "Sep 22, 2026",
    category: "Android",
    url: "https://blog.samratparajuli0.com.np/blog/building-your-first-android-app",
  },
  {
    title: "Time to Learn",
    date: "Jul 29, 2026",
    category: "Development",
    url: "https://blog.samratparajuli0.com.np/blog/time-to-learn",
  },
  {
    title: "How I Built a Productivity App from Scratch",
    date: "Jul 11, 2026",
    category: "Projects",
    url: "https://blog.samratparajuli0.com.np/blog/how-i-built-a-productivity-app-from-scratch",
  },
];

/* -- testimonials ----------------------------------------------------------- */

const testimonials = [
  {
    quote:
      "Samrat is a seeker. What I admire most is his curiosity and willingness to keep improving. He doesn't just code; he builds from what he learns.",
    name: "Himanshu Mishra",
    role: "Full Stack Developer",
    linkedinUrl: "https://www.linkedin.com/in/himanshu404mishra/",
  },
  {
    quote:
      "Samrat pairs strong technical foundations with a relentless drive to learn by building. He brings real care and practical problem-solving to every project he takes on.",
    name: "Sijan Pokharel",
    role: "Mobile Software Engineer",
    linkedinUrl: "https://www.linkedin.com/in/sijan-pokharel-80ab1a193/",
  },
  {
    quote:
      "Samrat is a passionate learner and someone who pushes himself a lot, and take on multiple challenges. His combination of tech, and spirituality will surely take him far in life. I would recommend any person/companies to give Samrat a try on project that you are thinking to build.",
    name: "Bibek Dhakal",
    role: "Product Manager / Mentor",
    linkedinUrl: "https://www.linkedin.com/in/bibekdhkl/",
  },
];

const facts = [
  { label: "Education", value: "Computer Engineering, NCE Nepal" },
  { label: "Focus", value: "Android · Kotlin · Jetpack Compose" },
  { label: "Approach", value: "Build, understand, share" },
];

function Home() {
  const profilePageSchema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${SITE.url}#webpage`,
    url: SITE.url,
    name: SITE.title,
    description: SITE.description,
    inLanguage: "en",
    isPartOf: { "@id": `${SITE.origin}/#website` },
    about: { "@id": `${SITE.origin}/#person` },
    mainEntity: { "@id": `${SITE.origin}/#person` },
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["#hero-heading", "#hero-intro"],
    },
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-canvas text-slate-300 selection:bg-accent/20 selection:text-paper">
      <SEO ogUrl={SITE.url} schema={[profilePageSchema]} />
      <Header />
      <main id="main-content">
        <Hero />

        {/* ═══ About ═══════════════════════════════════════════════════════ */}
        <Section
          id="about"
          divided
          spacing="loose"
          aria-labelledby="about-heading"
          className="scroll-mt-24"
        >
          <Container>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
              <Reveal className="min-w-0">
                <div className="relative overflow-hidden rounded-2xl border border-border bg-surface">
                  <ResponsiveImage
                    image={image("hero-image")}
                    alt="Portrait of Samrat Parajuli, Android developer and Computer Engineering student"
                    sizes="(min-width: 1024px) 32vw, 100vw"
                    className="aspect-[4/5] w-full object-cover object-top"
                    loading="lazy"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-surface to-transparent"
                  />
                </div>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-t border-border pt-3">
                  <span className="font-mono text-label tracking-[0.08em] text-slate-500">
                    Kathmandu, Nepal
                  </span>
                  <span className="font-mono text-label tracking-[0.08em] text-slate-500">
                    NCE · Computer Engineering
                  </span>
                </div>
              </Reveal>

              <Reveal delay={80} className="min-w-0">
                <Eyebrow className="mb-4">About</Eyebrow>
                <h2
                  id="about-heading"
                  className="max-w-xl text-balance font-display text-h2 font-semibold text-paper"
                >
                  A developer who builds, understands, and shares.
                </h2>

                <div className="mt-5 max-w-xl space-y-4 text-pretty text-body text-slate-400">
                  <p>
                    I&apos;m Samrat Parajuli, an Android developer and Computer
                    Engineering student at National College of Engineering in
                    Kathmandu. I started with C and the web, then found the part
                    I keep coming back to: building Android applications people
                    can open and use.
                  </p>
                  <p>
                    I work in Kotlin and Jetpack Compose, with a growing interest
                    in architecture and the decisions behind a screen — how state
                    moves, where data is cached, and why a system is shaped the
                    way it is. When I learn something worth keeping, I write it
                    down.
                  </p>
                </div>

                <dl className="mt-7 max-w-xl border-t border-border">
                  {facts.map((fact) => (
                    <div
                      key={fact.label}
                      className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-border py-3"
                    >
                      <dt className="font-mono text-label tracking-[0.08em] text-slate-500">
                        {fact.label}
                      </dt>
                      <dd className="text-small font-medium text-slate-300">
                        {fact.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <Link
                  to="/about"
                  className="mt-6 inline-flex min-h-11 items-center gap-1.5 rounded text-small font-medium text-slate-300 transition-colors hover:text-accent-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-soft"
                >
                  More about me
                  <ArrowUpRight size={13} aria-hidden="true" />
                </Link>
              </Reveal>
            </div>
          </Container>
        </Section>

        <FeaturedProjects />

        <SkillsSection />

        <LearningSection />

        <CommunitySection />

        <TestimonialsSection testimonials={testimonials} />

        {/* ═══ Writing ═════════════════════════════════════════════════════ */}
        <Section
          id="writing"
          divided
          spacing="loose"
          aria-labelledby="writing-heading"
          className="scroll-mt-24"
        >
          <Container>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
              <div>
                <Eyebrow className="mb-4">Writing</Eyebrow>
                <h2
                  id="writing-heading"
                  className="max-w-sm text-balance font-display text-h2 font-semibold text-paper"
                >
                  Notes from the learning journey.
                </h2>
                <p className="mt-4 max-w-sm text-pretty text-body text-slate-400">
                  I document what I learn, the problems I run into, and the
                  things I build along the way.
                </p>
                <Button
                  href={SITE.blog}
                  variant="secondary"
                  size="sm"
                  className="mt-6"
                >
                  Read the blog
                  <ArrowUpRight size={13} aria-hidden="true" />
                </Button>
              </div>

              <ul className="border-t border-border">
                {notePreviews.map((note) => (
                  <li key={note.url}>
                    <a
                      href={note.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group -mx-3 flex items-start gap-4 rounded-lg border-b border-border px-3 py-5 transition-colors hover:bg-surface/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-soft sm:gap-8"
                    >
                      <span className="w-16 shrink-0 pt-1 font-mono text-label tracking-[0.04em] text-slate-500 sm:w-20">
                        {note.date}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-display text-h4 font-medium leading-snug text-paper transition-colors group-hover:text-accent-text">
                          {note.title}
                        </span>
                        <span className="mt-1 block font-mono text-label tracking-[0.06em] text-slate-500">
                          {note.category}
                        </span>
                      </span>
                      <ArrowUpRight
                        size={15}
                        aria-hidden="true"
                        className="mt-1 shrink-0 text-slate-600 transition-colors group-hover:text-accent-text"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </Container>
        </Section>

        {/* ═══ Contact ═════════════════════════════════════════════════════ */}
        <Section
          id="contact"
          divided
          spacing="loose"
          aria-labelledby="contact-cta-heading"
          className="scroll-mt-24"
        >
          <Container>
            <div className="relative overflow-hidden rounded-2xl border border-border bg-surface px-6 py-12 sm:px-10 sm:py-14 lg:px-14">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(ellipse 60% 90% at 85% 0%, rgba(59,130,246,0.12) 0%, rgba(11,18,32,0) 70%)",
                }}
              />
              <div className="relative grid gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:items-end">
                <div>
                  <Eyebrow className="mb-4">Contact</Eyebrow>
                  <h2
                    id="contact-cta-heading"
                    className="max-w-lg text-balance font-display text-h2 font-semibold text-paper"
                  >
                    Let&apos;s build something worth using.
                  </h2>
                  <p className="mt-4 max-w-lg text-pretty text-body text-slate-400">
                    I&apos;m open to Android roles and collaborations. If you
                    have an idea, a question, or a project that needs an Android
                    developer, my inbox is open.
                  </p>
                  <a
                    href={`mailto:${SITE.email}`}
                    className="mt-6 inline-flex min-h-11 items-center gap-2 rounded font-mono text-small text-accent-text transition-colors hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-soft"
                  >
                    <Mail size={15} aria-hidden="true" />
                    {SITE.email}
                  </a>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-stretch">
                  <Button to="/contact" size="md">
                    Get in touch
                    <ArrowRight size={15} aria-hidden="true" />
                  </Button>
                  <Button
                    href="https://www.linkedin.com/in/samratvsn/"
                    variant="secondary"
                    size="md"
                  >
                    <FaLinkedin size={14} aria-hidden="true" />
                    LinkedIn
                  </Button>
                  <Button
                    href="https://github.com/SamratVsn"
                    variant="secondary"
                    size="md"
                  >
                    <FaGithub size={14} aria-hidden="true" />
                    GitHub
                  </Button>
                </div>
              </div>
            </div>
          </Container>
        </Section>
      </main>
      <Footer />
    </div>
  );
}

export default Home;
