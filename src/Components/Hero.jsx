import { ArrowRight, ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import Button from "./ui/Button";
import Container from "./ui/Container";
import PortraitFrame from "./PortraitFrame";

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden pb-10 pt-10 sm:pb-14 sm:pt-14 lg:pb-16 lg:pt-20"
    >
      {/* One patterned surface on the site: a faint engineering grid behind
          the hero, fading out before the portrait's lower edge. */}
      <div
        aria-hidden="true"
        className="blueprint-grid pointer-events-none absolute inset-0 -z-10 opacity-50 [mask-image:linear-gradient(to_bottom,#000_0%,rgba(0,0,0,0.55)_55%,transparent_92%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_55%_50%_at_78%_28%,rgba(37,99,235,0.10),transparent_72%)]"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-px hairline-fade" />

      <Container className="relative grid grid-cols-1 items-center gap-14 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-14 xl:gap-20">
        {/* ── Introduction ─────────────────────────────────────────────── */}
        <div className="hero-enter min-w-0">
          <p className="font-mono text-label font-medium uppercase tracking-label text-steel">
            Software &amp; Android Engineer
          </p>
          <p className="mt-2 text-small text-slate-400">
            Computer Engineering Student · NCE, Lalitpur
          </p>

          <h1
            id="hero-heading"
            className="mt-4 max-w-[15ch] text-balance font-display text-display font-semibold text-paper"
          >
            Engineering resilient software, from Kotlin to the core.
          </h1>

          <p
            id="hero-intro"
            className="mt-5 max-w-measure-lead text-body-lg text-slate-400"
          >
            I build native Android and cross-platform apps with Kotlin, Jetpack
            Compose, and Flutter, and study Computer Engineering at NCE,
            Lalitpur. I write Kotlin Talks and build in public on LinkedIn,
            while reading spiritual books and a daily sitting practice keep the
            work grounded.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button to="/#projects" size="md">
              Featured builds
              <ArrowRight size={15} aria-hidden="true" />
            </Button>
            <Button to="/#creator" variant="secondary" size="md">
              Creator &amp; writing
            </Button>
            <a
              href="https://github.com/SamratVsn"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-control px-3 text-small font-medium text-slate-300 transition-colors hover:bg-surface hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-soft"
            >
              <FaGithub size={15} aria-hidden="true" />
              GitHub
              <ArrowUpRight size={12} aria-hidden="true" className="opacity-60" />
            </a>
          </div>
        </div>

        {/* ── Portrait ─────────────────────────────────────────────────── */}
        <div className="min-w-0">
          <PortraitFrame
            imageKey="cinematicphoto"
            alt="Portrait of Samrat Parajuli, software and Android engineer"
            sizes="(min-width: 1024px) 30rem, (min-width: 640px) 26rem, 84vw"
            loading="eager"
            fetchPriority="high"
            className="max-w-[19rem] sm:max-w-[24rem] lg:ml-auto lg:mr-0 lg:max-w-[27rem]"
          />
        </div>
      </Container>
    </section>
  );
}
