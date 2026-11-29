import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Download, Play } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { image } from "../content/images";
import ResponsiveImage from "./ui/ResponsiveImage";
import Button from "./ui/Button";
import Container from "./ui/Container";

const APK_URL =
  "https://github.com/SamratVsn/Avalokan/releases/download/v1.0.0/avalokan1.0.0.apk";

const LAUNCH_POSTER = image("avalokan-launch-poster");

/* ── The shipped app, shown as it runs ────────────────────────────────────── */

function DeviceFrame() {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="device-bezel relative rounded-[1.9rem] p-[5px] shadow-[0_26px_60px_-26px_rgba(0,0,0,0.95)] ring-1 ring-white/[0.08] sm:rounded-[2.1rem] sm:p-[6px]">
      <div
        className="relative overflow-hidden rounded-[1.55rem] bg-black sm:rounded-[1.7rem]"
        style={{ aspectRatio: "9 / 19.2" }}
      >
        {playing ? (
          <video
            src="/media/avalokan-launch.mp4"
            poster={LAUNCH_POSTER.src}
            className="h-full w-full object-cover"
            controls
            autoPlay
            playsInline
            preload="metadata"
            aria-label="Avalokan 22-second launch film captured from a real Android emulator"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="group relative block h-full w-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-accent-soft"
            aria-label="Launch film · 22s"
          >
            <ResponsiveImage
              image={LAUNCH_POSTER}
              alt="Avalokan home screen: Boudhanath Stupa story of the day, historical gems, and local events"
              sizes="(min-width: 1024px) 15rem, (min-width: 640px) 14rem, 13rem"
              className="h-full w-full object-cover object-top"
              loading="eager"
              fetchPriority="high"
            />
            <span
              aria-hidden="true"
              className="absolute inset-x-2.5 bottom-2.5 flex items-center justify-center gap-1.5 rounded-full bg-black/65 px-3 py-2 text-label font-medium text-paper backdrop-blur-sm transition-colors group-hover:bg-black/80"
            >
              <Play size={11} fill="currentColor" aria-hidden="true" />
              Launch film · 22s
            </span>
          </button>
        )}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[2.2%] h-1 w-1 -translate-x-1/2 rounded-full bg-black/80 ring-1 ring-white/15"
        />
      </div>
    </div>
  );
}

function ReleasePlate() {
  return (
    <div className="flex min-w-0 flex-col gap-6 sm:flex-row sm:items-end sm:justify-between sm:gap-8">
      <div className="order-2 max-w-[24ch] pb-1 sm:order-1">
        <h2 className="font-display text-h3 font-semibold text-paper">Avalokan</h2>
        <p className="mt-1.5 text-small leading-relaxed text-slate-400">
          A heritage explorer for Nepal that keeps working when the signal does
          not.
        </p>
        <p className="mt-3 text-small text-slate-500">v1.0.0 · released</p>
        <div className="mt-3 flex flex-col gap-1.5">
          <Link
            to="/projects/avalokan"
            className="inline-flex w-fit items-center gap-1 rounded text-small font-medium text-paper transition-colors hover:text-accent-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-soft"
          >
            Read the case study
            <ArrowUpRight size={12} aria-hidden="true" />
          </Link>
          <a
            href={APK_URL}
            className="inline-flex w-fit items-center gap-1.5 rounded text-small text-slate-400 transition-colors hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-soft"
          >
            <Download size={12} aria-hidden="true" />
            Download APK · 20 MB
          </a>
        </div>
      </div>

      <div className="order-1 mx-auto w-[13rem] shrink-0 sm:order-2 sm:mx-0 sm:w-[14rem] lg:w-[15.5rem]">
        <DeviceFrame />
      </div>
    </div>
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

        {/* ── The app itself ───────────────────────────────────────────── */}
        <div className="hero-enter-visual min-w-0">
          <ReleasePlate />
        </div>
      </Container>
    </section>
  );
}
