import { ArrowRight, ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { image } from "../content/images";
import ResponsiveImage from "./ui/ResponsiveImage";
import Button from "./ui/Button";
import Container from "./ui/Container";

const PORTRAIT = image("cinematicphoto");

/* ── Portrait ─────────────────────────────────────────────────────────────── */

function Portrait() {
  return (
    <figure className="hero-enter-visual relative mx-auto w-full max-w-[21rem] sm:max-w-[27rem] lg:mx-0 lg:ml-auto lg:max-w-[32rem]">
      {/* Atmospheric blue glow, kept well behind and around the photograph. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[8%] top-[12%] h-[76%] w-[104%] rounded-full bg-accent/[0.18] blur-[80px]"
      />

      <div
        className="relative overflow-hidden rounded-[1.75rem] sm:rounded-[2.25rem]"
        style={{
          maskImage:
            "linear-gradient(to bottom, transparent 0%, #000 9%, #000 80%, transparent 100%), linear-gradient(to right, transparent 0%, #000 7%, #000 93%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, #000 9%, #000 80%, transparent 100%), linear-gradient(to right, transparent 0%, #000 7%, #000 93%, transparent 100%)",
          maskComposite: "intersect",
        }}
      >
        <ResponsiveImage
          image={PORTRAIT}
          alt="Samrat Parajuli, Android developer and Computer Engineering student at NCE, Nepal"
          sizes="(min-width: 1024px) 32rem, (min-width: 640px) 27rem, 84vw"
          className="aspect-[4/5] w-full object-cover object-center"
          loading="eager"
          fetchPriority="high"
        />

        {/* Vignette that eases the photograph's own backdrop into the canvas. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(110%_80%_at_50%_38%,transparent_46%,rgba(7,11,20,0.7)_100%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[30%] bg-[linear-gradient(to_top,var(--p-bg)_0%,rgba(7,11,20,0.6)_30%,transparent_100%)]"
        />
      </div>
    </figure>
  );
}

/* ── Section ──────────────────────────────────────────────────────────────── */

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden pb-16 pt-12 sm:pb-20 sm:pt-16 lg:pb-24 lg:pt-20"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-px hairline-fade" />

      <Container className="relative grid grid-cols-1 items-center gap-14 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-14 xl:gap-20">
        {/* ── Introduction ─────────────────────────────────────────────── */}
        <div className="hero-enter min-w-0">
          <p className="text-small font-medium text-slate-400">
            Android Developer · Computer Engineering Student · NCE, Nepal
          </p>

          <h1
            id="hero-heading"
            className="mt-5 max-w-[15ch] text-balance font-display text-display font-semibold text-paper"
          >
            Building Android experiences, one idea at a time.
          </h1>

          <p
            id="hero-intro"
            className="mt-6 max-w-[52ch] text-body-lg text-slate-400"
          >
            I&apos;m Samrat, an Android developer and Computer Engineering
            student at NCE, Nepal. I build modern Android applications with
            Kotlin and Jetpack Compose, explore how software works under the
            hood, and share what I learn along the way.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
            <Button to="/projects" size="md">
              Explore my work
              <ArrowRight size={15} aria-hidden="true" />
            </Button>
            <Button to="/contact" variant="secondary" size="md">
              Get in touch
            </Button>
            <a
              href="https://github.com/SamratVsn"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded text-small font-medium text-slate-400 transition-colors hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-soft"
            >
              <FaGithub size={15} aria-hidden="true" />
              GitHub
              <ArrowUpRight size={12} aria-hidden="true" className="opacity-60" />
            </a>
          </div>
        </div>

        {/* ── Portrait ─────────────────────────────────────────────────── */}
        <div className="min-w-0">
          <Portrait />
        </div>
      </Container>
    </section>
  );
}
