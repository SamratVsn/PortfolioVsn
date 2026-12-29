import { Link } from "react-router-dom";
import Header from "../Components/Header";
import SEO from "../Components/SEO";
import { SITE } from "../Components/seoHead";
import Footer from "../Components/Footer";
import Hero from "../Components/Hero";
import TestimonialsSection from "../Components/TestimonialsSection";
import PortraitFrame from "../Components/PortraitFrame";
import SectionIntro from "../Components/SectionIntro";
import Section from "../Components/ui/Section";
import Container from "../Components/ui/Container";
import Button from "../Components/ui/Button";
import FeaturedProjects from "../Components/home/FeaturedProjects";
import SkillsSection from "../Components/home/SkillsSection";
import StudentSection from "../Components/home/StudentSection";
import CreatorSection from "../Components/home/CreatorSection";
import EthosSection from "../Components/home/EthosSection";
import { FOUR_SIDES } from "../content/work";
import { SOCIAL, creativeWorkSchemas } from "../content/site";
import { ArrowUpRight, ArrowRight, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";

const linkedIn = SOCIAL.find((item) => item.label === "LinkedIn")?.href;
const gitHub = SOCIAL.find((item) => item.label === "GitHub")?.href;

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
      <SEO
        ogUrl={SITE.url}
        schema={[profilePageSchema, ...creativeWorkSchemas()]}
      />
      <Header />
      <main id="main-content">
        <Hero />

        {/* ═══ About — four sides ══════════════════════════════════════════ */}
        <Section
          id="about"
          divided
          spacing="loose"
          aria-labelledby="about-heading"
          className="scroll-mt-24"
        >
          <Container>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16">
              <div className="min-w-0">
                <PortraitFrame
                  imageKey="hero-image"
                  alt="Portrait of Samrat Parajuli, software and Android engineer and Computer Engineering student"
                  sizes="(min-width: 1024px) 30vw, (min-width: 640px) 60vw, 84vw"
                  loading="lazy"
                  className="max-w-[19rem] sm:max-w-[22rem] lg:mx-0"
                  caption={
                    <>
                      <span>Lalitpur, Nepal</span>
                      <span>NCE · IOE</span>
                    </>
                  }
                />
              </div>

              <div className="min-w-0">
                <SectionIntro
                  id="about-heading"
                  eyebrow="About"
                  title="Four sides of the same work."
                  description="I'm Samrat Parajuli — a software and Android engineer, a first-semester Computer Engineering student, a creator who shares the learning in public, and someone who keeps a quiet inner practice underneath it all."
                />

                <dl className="mt-8 grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
                  {FOUR_SIDES.map((side) => (
                    <div
                      key={side.id}
                      className="border-t border-border pt-4"
                    >
                      <dt>
                        <span className="block font-mono text-label font-medium uppercase tracking-[0.14em] text-steel">
                          {side.label}
                        </span>
                        <span className="mt-1.5 block font-display text-h4 font-semibold leading-snug text-paper">
                          {side.title}
                        </span>
                      </dt>
                      <dd className="mt-2 text-pretty text-small leading-relaxed text-slate-400">
                        {side.body}
                      </dd>
                    </div>
                  ))}
                </dl>

                <Link
                  to="/about"
                  className="mt-7 inline-flex min-h-11 items-center gap-1.5 rounded text-small font-medium text-slate-300 transition-colors hover:text-accent-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-soft"
                >
                  More about me
                  <ArrowUpRight size={13} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </Container>
        </Section>

        <FeaturedProjects />

        <SkillsSection />

        <StudentSection />

        <CreatorSection />

        <EthosSection />

        <TestimonialsSection testimonials={testimonials} />

        {/* ═══ Contact CTA ═════════════════════════════════════════════════ */}
        <Section
          id="contact"
          divided
          spacing="loose"
          aria-labelledby="contact-cta-heading"
          className="scroll-mt-24"
        >
          <Container>
            <div className="grid gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:items-end">
              <div>
                <p className="mb-3 font-mono text-label font-medium uppercase tracking-[0.16em] text-steel">
                  Contact
                </p>
                <h2
                  id="contact-cta-heading"
                  className="max-w-lg text-balance font-display text-h2 font-semibold text-paper"
                >
                  Let&apos;s build something resilient.
                </h2>
                <p className="mt-4 max-w-lg text-pretty text-body text-slate-400">
                  I&apos;m open to Android, Flutter, and Kotlin backend work,
                  collaborations, and conversations about software, study, or
                  practice. If you have an idea worth building, my inbox is
                  open.
                </p>
                <a
                  href={`mailto:${SITE.email}`}
                  className="mt-6 inline-flex min-h-11 items-center gap-2 rounded text-small font-medium text-accent-text transition-colors hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-soft"
                >
                  <Mail size={15} aria-hidden="true" />
                  {SITE.email}
                </a>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-start">
                <Button to="/contact" size="md">
                  Get in touch
                  <ArrowRight size={15} aria-hidden="true" />
                </Button>
                <Button href={linkedIn} variant="secondary" size="md">
                  <FaLinkedin size={14} aria-hidden="true" />
                  LinkedIn
                </Button>
                <Button href={gitHub} variant="secondary" size="md">
                  <FaGithub size={14} aria-hidden="true" />
                  GitHub
                </Button>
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
