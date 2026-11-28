import { useState } from "react";
import { Link } from "react-router-dom";
import {
  SiKotlin,
  SiJetpackcompose,
  SiFirebase,
  SiMaterialdesign,
} from "react-icons/si";
import { ArrowRight, ArrowUpRight, Database, Download, Play, Syringe } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { image } from "../content/images";
import ResponsiveImage from "./ui/ResponsiveImage";
import Button from "./ui/Button";
import Container from "./ui/Container";

const APK_URL =
  "https://github.com/SamratVsn/Avalokan/releases/download/v1.0.0/avalokan1.0.0.apk";

const LAUNCH_POSTER = image("avalokan-launch-poster");

// The stack strip stays factual: every mark here appears in a shipped or
// published project on this site.
const stack = [
  { name: "Kotlin", Icon: SiKotlin },
  { name: "Jetpack Compose", Icon: SiJetpackcompose },
  { name: "Material 3", Icon: SiMaterialdesign },
  { name: "Firebase", Icon: SiFirebase },
  { name: "Room", Icon: Database },
  { name: "Hilt", Icon: Syringe },
];

/* ── Workbench: the code and the app, side by side ────────────────────────── */

function CodePanel() {
  return (
    <div
      aria-hidden="true"
      className="relative z-0 overflow-hidden rounded-xl border border-border bg-surface/95 shadow-[0_30px_70px_-40px_rgba(2,6,18,0.95)]"
    >
      <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-accent" />
          <span className="font-mono text-[0.6875rem] text-slate-300">PlaceCard.kt</span>
        </div>
        <span className="font-mono text-[0.625rem] uppercase tracking-[0.14em] text-slate-500">
          Kotlin
        </span>
      </div>

      <pre className="overflow-hidden px-4 py-4 font-mono text-[0.6875rem] leading-[1.85] text-slate-300 sm:text-[0.75rem]">
        <code>
          <span className="block">
            <span className="text-slate-600">01</span>{"  "}
            <span className="text-accent-text">@Composable</span>
          </span>
          <span className="block">
            <span className="text-slate-600">02</span>{"  "}
            <span className="text-[#c4b5fd]">fun</span>{" "}
            <span className="text-paper">PlaceCard</span>
            <span className="text-slate-500">(</span>
          </span>
          <span className="block">
            <span className="text-slate-600">03</span>{"      "}
            place<span className="text-slate-500">:</span>{" "}
            <span className="text-[#7dd3fc]">Place</span>
            <span className="text-slate-500">,</span>
          </span>
          <span className="block">
            <span className="text-slate-600">04</span>{"      "}
            onClick<span className="text-slate-500">:</span>{" "}
            <span className="text-slate-500">() -&gt;</span>{" "}
            <span className="text-[#7dd3fc]">Unit</span>
          </span>
          <span className="block">
            <span className="text-slate-600">05</span>{"  "}
            <span className="text-slate-500">) {"{"}</span>
          </span>
          <span className="block">
            <span className="text-slate-600">06</span>{"      "}
            <span className="text-paper">Card</span>
            <span className="text-slate-500">(</span>
            onClick <span className="text-slate-500">=</span> onClick
            <span className="text-slate-500">)</span>{" {"}
          </span>
          <span className="block">
            <span className="text-slate-600">07</span>{"          "}
            <span className="text-paper">Text</span>
            <span className="text-slate-500">(</span>
            place.name
            <span className="text-slate-500">)</span>
          </span>
          <span className="block">
            <span className="text-slate-600">08</span>{"          "}
            <span className="text-paper">Text</span>
            <span className="text-slate-500">(</span>
            place.locality
            <span className="text-slate-500">,</span>
          </span>
          <span className="block">
            <span className="text-slate-600">09</span>{"              "}
            style <span className="text-slate-500">=</span>{" "}
            <span className="text-[#7dd3fc]">MaterialTheme</span>
            <span className="text-slate-500">.</span>
            typography.bodySmall
            <span className="text-slate-500">)</span>
          </span>
          <span className="block">
            <span className="text-slate-600">10</span>{"      "}
            <span className="text-slate-500">{"}"}</span>
          </span>
          <span className="block">
            <span className="text-slate-600">11</span>{"  "}
            <span className="text-slate-500">{"}"}</span>
          </span>
          <span className="block">
            <span className="text-slate-600">12</span>{"  "}
            <span className="text-slate-600">// one stream, cached locally</span>
          </span>
        </code>
      </pre>
    </div>
  );
}

// The shipped app, inside a restrained Pixel-class body. The launch film is
// never fetched until the visitor asks for it; until then the device shows the
// still poster, so the homepage stays light on first load.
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
            aria-label="Play the 22-second Avalokan launch film"
          >
            <ResponsiveImage
              image={LAUNCH_POSTER}
              alt="Avalokan home screen: Boudhanath Stupa story of the day, historical gems, and local events"
              sizes="(min-width: 1024px) 12rem, (min-width: 640px) 10rem, 8.5rem"
              className="h-full w-full object-cover object-top"
              loading="lazy"
            />
            <span
              aria-hidden="true"
              className="absolute inset-0 grid place-items-center bg-black/35 transition-colors group-hover:bg-black/25"
            >
              <span className="grid h-11 w-11 place-items-center rounded-full bg-paper/90 text-ink shadow-lg transition-transform duration-300 group-hover:scale-105">
                <Play size={16} fill="currentColor" className="ml-0.5" />
              </span>
            </span>
          </button>
        )}
        {/* Punch-hole camera */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[2.2%] h-1 w-1 -translate-x-1/2 rounded-full bg-black/80 ring-1 ring-white/15"
        />
      </div>

      {/* Side keys */}
      <span
        aria-hidden="true"
        className="absolute -right-[2px] top-[20%] h-9 w-[2px] rounded-r-full bg-white/20"
      />
      <span
        aria-hidden="true"
        className="absolute -right-[2px] top-[34%] h-5 w-[2px] rounded-r-full bg-white/15"
      />
    </div>
  );
}

function Workbench() {
  return (
    <div className="hero-enter-visual relative min-w-0">
      <div className="relative mx-auto w-full max-w-[27rem] sm:max-w-[32rem] lg:max-w-[34rem]">
        <div
          aria-hidden="true"
          className="blueprint-grid absolute -inset-x-6 -top-10 bottom-8"
        />

        <div className="relative">
          <CodePanel />

          <div className="relative z-10 -mt-14 flex items-end justify-end gap-4 sm:-mt-16">
            <Link
              to="/projects/avalokan"
              className="group mb-2 hidden max-w-[10rem] rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-soft sm:block"
            >
              <span className="block font-mono text-[0.6875rem] leading-relaxed text-slate-500">
                A real screen, from the app in the store listing.
              </span>
              <span className="mt-2 inline-flex items-center gap-1 text-small font-medium text-slate-300 transition-colors group-hover:text-accent-text">
                Avalokan
                <ArrowUpRight size={12} aria-hidden="true" />
              </span>
            </Link>

            <div className="w-[8.5rem] sm:w-[10rem] lg:w-[11.5rem]">
              <DeviceFrame />
            </div>
          </div>
        </div>

        {/* Caption + APK, set like a plate caption rather than a card */}
        <div className="mt-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-3 border-t border-border pt-4">
          <Link
            to="/projects/avalokan"
            className="group min-w-0 rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-soft"
          >
            <span className="flex items-center gap-2 font-mono text-label font-medium tracking-[0.06em] text-accent-text">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
              />
              Avalokan · v1.0.0 released
            </span>
            <span className="mt-1.5 flex items-center gap-1 text-small text-slate-400 transition-colors group-hover:text-paper">
              Offline-first Nepal heritage explorer
              <ArrowUpRight
                size={12}
                aria-hidden="true"
                className="shrink-0 opacity-60 transition-opacity group-hover:opacity-100"
              />
            </span>
          </Link>
          <a
            href={APK_URL}
            aria-label="Download Avalokan v1.0.0 APK · 20 MB"
            className="inline-flex min-h-11 items-center gap-1.5 rounded text-small font-medium text-slate-400 transition-colors hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-soft"
          >
            <Download size={12} aria-hidden="true" />
            APK · 20 MB
          </a>
        </div>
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
      {/* Atmosphere: one cool wash from the upper right, a faint engineering
          grid behind the workbench, and a hairline closing the section. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 55% 48% at 82% 8%, rgba(59,130,246,0.10) 0%, rgba(7,11,20,0) 68%)",
          }}
        />
        <div className="absolute inset-x-0 bottom-0 h-px hairline-fade" />
      </div>

      <Container className="relative grid grid-cols-1 items-center gap-16 lg:grid-cols-[minmax(0,1.04fr)_minmax(0,0.96fr)] lg:gap-12 xl:gap-16">
        {/* ── Introduction ─────────────────────────────────────────────── */}
        <div className="hero-enter min-w-0">
          <p className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-label font-medium tracking-[0.06em] text-slate-400">
            <span className="inline-flex items-center gap-2 text-accent-text">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
              Android Developer
            </span>
            <span aria-hidden="true" className="h-3 w-px bg-border-strong" />
            <span>Computer Engineering Student · NCE, Nepal</span>
          </p>

          <h1
            id="hero-heading"
            className="mt-7 text-display font-semibold text-paper"
          >
            <span className="block text-balance">Building Android</span>
            <span className="block text-accent">experiences,</span>
            <span className="block text-balance">one idea at a time.</span>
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

          <div className="mt-8 flex flex-wrap items-center gap-3">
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
              className="inline-flex min-h-11 items-center gap-2 rounded px-2 text-small font-medium text-slate-400 transition-colors hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-soft"
            >
              <FaGithub size={15} aria-hidden="true" />
              GitHub
              <ArrowUpRight size={12} aria-hidden="true" className="opacity-60" />
            </a>
          </div>

          <p className="mt-5 inline-flex items-center gap-2 text-small text-slate-400">
            <span aria-hidden="true" className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-accent/40" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            Open to Android roles and collaborations
          </p>

          {/* Technical signature */}
          <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-border pt-5">
            <span className="font-mono text-label font-medium tracking-[0.08em] text-slate-500">
              Building with
            </span>
            {stack.map(({ name, Icon }) => (
              <span
                key={name}
                className="inline-flex items-center gap-1.5 text-small font-medium text-slate-300"
              >
                <Icon
                  size={12}
                  aria-hidden="true"
                  className="shrink-0 text-accent-text/85"
                />
                {name}
              </span>
            ))}
          </div>
        </div>

        <Workbench />
      </Container>
    </section>
  );
}
