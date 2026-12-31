import { Link } from "react-router-dom";
import { ArrowUpRight, Download } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import Section from "../ui/Section";
import Container from "../ui/Container";
import SectionHeading from "../SectionHeading";
import StatusPill from "../ui/StatusPill";
import Tag from "../ui/Tag";
import ResponsiveImage from "../ui/ResponsiveImage";
import { image } from "../../content/images";
import { PROJECTS } from "../../data/projects";
import { BUILD_NOTES, CURRENT_BUILDS } from "../../content/work";

const byId = (id) => PROJECTS.find((project) => project.id === id);
const avalokan = byId("avalokan");
const tasks = byId("todo");
const movie = byId("themovie");

const AVALOKAN_RELEASES =
  "https://github.com/SamratVsn/Avalokan/releases";
const TASKS_RELEASE =
  "https://github.com/SamratVsn/Tasks/releases/latest/download/Tasks.apk";

// Short, factual summaries drawn from each project's documented decisions.
const SECONDARY = [
  {
    project: tasks,
    kicker: "Tasks",
    built: [
      "Compose screens for tasks, categories, and a live focus timer.",
      "Room-backed state exposed as Flow and collected in ViewModels.",
      "Local-only persistence with manual dependency injection, shipped from v1.1.0 to v2.1.0.",
    ],
    links: [
      { label: "Case study", to: tasks.path },
      { label: "Code", href: tasks.github, icon: FaGithub },
      { label: "Latest APK", href: TASKS_RELEASE, icon: Download },
    ],
  },
  {
    project: movie,
    kicker: "The Movie App",
    built: [
      "Retrofit client over a movie API, with two cache layers.",
      "Watchlist stored in DataStore as a JSON list.",
      "Firebase Auth for identity; profile fields stay device-local.",
    ],
    links: [
      { label: "Case study", to: movie.path },
      { label: "Code", href: movie.github, icon: FaGithub },
    ],
  },
];

/* ── Phone mockups ────────────────────────────────────────────────────────── */

function PhoneShot({ image: img, alt, sizes, className = "" }) {
  return (
    <div
      className={`relative rounded-panel border border-border-strong bg-canvas p-1.5 shadow-[0_24px_50px_-24px_rgba(0,0,0,0.9)] ${className}`}
    >
      <div className="relative overflow-hidden rounded-card bg-black">
        <ResponsiveImage
          image={img}
          alt={alt}
          sizes={sizes}
          className="h-full w-full object-cover object-top"
          loading="lazy"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[1.6%] h-1 w-1 -translate-x-1/2 rounded-full bg-black/80 ring-1 ring-white/15"
        />
      </div>
    </div>
  );
}

function BuiltList({ items }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item) => (
        <li key={item} className="flex gap-2.5 text-small leading-relaxed text-slate-400">
          <span aria-hidden="true" className="mt-[0.55rem] h-px w-3 shrink-0 bg-accent" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function ArchitectureTradeoff({ note, compact = false }) {
  if (!note) return null;

  return (
    <dl
      className={`border-t border-border ${
        compact
          ? "mt-4 grid gap-3 pt-4"
          : "mt-5 grid gap-4 pt-4 sm:grid-cols-2"
      }`}
    >
      <div>
        <dt className="font-mono text-label font-medium uppercase tracking-label text-steel">
          Architecture
        </dt>
        <dd className="mt-1.5 text-small leading-relaxed text-slate-400">
          {note.architecture}
        </dd>
      </div>
      <div>
        <dt className="font-mono text-label font-medium uppercase tracking-label text-steel">
          Trade-off
        </dt>
        <dd className="mt-1.5 text-small leading-relaxed text-slate-400">
          {note.tradeoff}
        </dd>
      </div>
    </dl>
  );
}

function ProjectLink({ link }) {
  const Icon = link.icon;
  const className =
    "inline-flex min-h-11 items-center gap-1.5 rounded-control px-2 -mx-2 text-small font-medium text-slate-300 transition-colors hover:bg-elevated hover:text-accent-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-soft";

  if (link.to) {
    return (
      <Link to={link.to} className={className}>
        {link.label}
        <ArrowUpRight size={13} aria-hidden="true" />
      </Link>
    );
  }

  return (
    <a
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {Icon && <Icon size={13} aria-hidden="true" />}
      {link.label}
      {!Icon && <ArrowUpRight size={13} aria-hidden="true" />}
    </a>
  );
}

/* ── Flagship ─────────────────────────────────────────────────────────────── */

function AvalokanFeature() {
  return (
    <article className="overflow-hidden rounded-panel border border-border bg-surface">
      <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
        <div className="min-w-0 p-6 sm:p-8 lg:p-10">
          <div className="flex flex-wrap items-center gap-3">
            <StatusPill tone="accent">
              {avalokan.status.replace(" - ", " · ")}
            </StatusPill>
            <span className="font-mono text-label uppercase tracking-label text-slate-500">
              Flagship build
            </span>
          </div>

          <h3 className="mt-5 font-display text-h2 font-semibold text-paper">
            <Link
              to={avalokan.path}
              className="rounded-control transition-colors hover:text-accent-text focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-soft"
            >
              Avalokan
            </Link>
          </h3>
          <p className="mt-1 text-small font-medium text-accent-text">
            Nepal’s places, stories, and map
          </p>
          <p className="mt-4 max-w-measure text-pretty text-body text-slate-400">
            {avalokan.thesis}
          </p>

          <h4 className="mt-7 font-mono text-label font-medium uppercase tracking-label text-slate-500">
            What I built
          </h4>
          <div className="mt-3">
            <BuiltList
              items={[
                "Firestore snapshot listeners feed a Room cache, so places and stories open offline.",
                "MapLibre + OpenFreeMap draw a Nepal-only vector map; tapping a pin opens its info card.",
                "A dedicated DataStore keeps places added by the user across cache clears.",
              ]}
            />
          </div>

          <ArchitectureTradeoff note={BUILD_NOTES.avalokan} />

          <div className="mt-6 flex flex-wrap gap-1.5">
            {avalokan.tags.map((tag) => (
              <Tag key={tag}>{tag}</Tag>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-x-4 border-t border-border pt-2">
            <ProjectLink link={{ label: "Case study", to: avalokan.path }} />
            <ProjectLink link={{ label: "Code", href: avalokan.github, icon: FaGithub }} />
            <ProjectLink link={{ label: "Releases", href: AVALOKAN_RELEASES, icon: Download }} />
          </div>
        </div>

        <div className="relative flex min-h-[21rem] items-end justify-center gap-4 overflow-hidden border-t border-border bg-[radial-gradient(ellipse_70%_60%_at_60%_20%,rgba(37,99,235,0.14),transparent_70%)] px-6 pt-10 lg:min-h-0 lg:border-l lg:border-t-0">
          <div
            aria-hidden="true"
            className="blueprint-grid absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_70%_70%_at_50%_40%,#000_10%,transparent_75%)]"
          />
          <PhoneShot
            image={image("avalokan-place-detail")}
            alt="Avalokan 2.0 place detail screen showing a heritage site"
            sizes="(min-width: 1024px) 11rem, 8rem"
            className="relative z-0 hidden w-[8rem] translate-y-6 opacity-80 sm:block lg:w-[9.5rem]"
          />
          <PhoneShot
            image={image("avalokan-home")}
            alt="Avalokan 2.0 home screen with Story of the Day and Explore by category"
            sizes="(min-width: 1024px) 13rem, 9.5rem"
            className="relative z-10 w-[9.5rem] translate-y-6 lg:w-[12rem]"
          />
        </div>
      </div>
    </article>
  );
}

/* ── Secondary work ───────────────────────────────────────────────────────── */

function SecondaryProject({ entry }) {
  const { project } = entry;

  return (
    <article className="group min-w-0 rounded-card border border-border bg-surface p-4 transition-colors duration-200 hover:border-border-strong focus-within:border-accent-soft focus-within:ring-1 focus-within:ring-accent-soft/50 sm:p-5">
      <Link
        to={project.path}
        className="block overflow-hidden rounded-control border border-border bg-elevated focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-soft"
        aria-label={`View project: ${project.title}`}
      >
        <div className="relative flex h-64 items-end justify-center overflow-hidden bg-[radial-gradient(ellipse_70%_70%_at_50%_0%,rgba(37,99,235,0.14),transparent_65%)] pt-9 sm:h-72">
          <div
            aria-hidden="true"
            className="blueprint-grid absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_70%_70%_at_50%_30%,#000_10%,transparent_75%)]"
          />
          <div className="relative w-[10rem] translate-y-5 transition-transform duration-500 ease-out motion-safe:group-hover:translate-y-3 sm:w-[11rem]">
            <PhoneShot
              image={image(project.id === "todo" ? "todo-home" : "themovie-movieposter")}
              alt={`${project.title} app home screen`}
              sizes="(min-width: 768px) 11rem, 10rem"
            />
          </div>
        </div>
      </Link>

      <div className="mt-5">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-small text-slate-500">{entry.kicker}</span>
          <StatusPill tone="neutral">{project.status.replace(" - ", " · ")}</StatusPill>
        </div>

        <h3 className="mt-3 font-display text-h3 font-semibold text-paper">
          <Link
            to={project.path}
            className="rounded-control transition-colors hover:text-accent-text focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-soft"
          >
            {project.title}
          </Link>
        </h3>
        <p className="mt-2 max-w-measure text-pretty text-body text-slate-400">
          {project.thesis}
        </p>

        <div className="mt-4">
          <BuiltList items={entry.built} />
        </div>

        <ArchitectureTradeoff note={BUILD_NOTES[project.id]} compact />

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </div>

        <div className="mt-2 flex flex-wrap items-center gap-x-4 border-t border-border pt-1">
          {entry.links.map((link) => (
            <ProjectLink key={link.label} link={link} />
          ))}
        </div>
      </div>
    </article>
  );
}

/* ── Current builds ───────────────────────────────────────────────────────── */

function CurrentBuildCard({ build }) {
  return (
    <article className="flex min-w-0 flex-col rounded-card border border-border bg-canvas p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-small text-slate-500">{build.kind}</span>
        <StatusPill tone="neutral">{build.status}</StatusPill>
      </div>
      <h3 className="mt-3 font-display text-h3 font-semibold text-paper">
        {build.name}
      </h3>
      <p className="mt-2 text-pretty text-small leading-relaxed text-slate-400">
        {build.summary}
      </p>
      {build.stack.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-1.5">
          {build.stack.map((item) => (
            <Tag key={item}>{item}</Tag>
          ))}
        </div>
      )}
      <ArchitectureTradeoff note={BUILD_NOTES[build.id]} compact />
    </article>
  );
}

/* ── Section ──────────────────────────────────────────────────────────────── */

export default function FeaturedProjects() {
  return (
    <Section
      id="projects"
      spacing="loose"
      aria-labelledby="work-heading"
      className="scroll-mt-24"
    >
      <Container>
        <SectionHeading
          id="work-heading"
          title="Featured builds, from app to architecture."
          subtitle="Avalokan, Tasks, and The Movie go deepest, with the code or a release to match. Sankalpa, GSEA Nepal, Viram, and a client build under NDA are current builds — architecture and trade-offs are shown where they can be."
        />

        <AvalokanFeature />

        <div className="mt-14 grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-8">
          {SECONDARY.map((entry) => (
            <SecondaryProject key={entry.project.id} entry={entry} />
          ))}
        </div>

        <div className="mt-16">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <h3 className="font-display text-h3 font-semibold text-paper">
              Current builds
            </h3>
            <p className="max-w-md text-small text-slate-500">
              Earlier or ongoing work across Android, web, and client delivery.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-6">
            {CURRENT_BUILDS.map((build) => (
              <CurrentBuildCard key={build.id} build={build} />
            ))}
          </div>
        </div>

        <Link
          to="/projects"
          className="-mx-2 mt-10 inline-flex min-h-11 items-center gap-1 rounded-control px-2 text-small font-medium text-slate-400 transition-colors hover:bg-surface hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-soft"
        >
          All projects <ArrowUpRight size={13} aria-hidden="true" />
        </Link>
      </Container>
    </Section>
  );
}
