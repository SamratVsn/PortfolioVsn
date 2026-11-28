import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Github, ExternalLink, ArrowUpRight, FolderOpen, Sparkles, Download } from "lucide-react";
import PageHeader from "./PageHeader";
import SectionHeading from "./SectionHeading";
import CategoryFilter from "./CategoryFilter";
import ResponsiveImage from "./ui/ResponsiveImage";
import Container from "./ui/Container";
import Tag from "./ui/Tag";
import StatusPill from "./ui/StatusPill";
import { PROJECTS, TIERS, screenshots } from "../data/projects";

const CATEGORIES = ["All", "Android", "Web", "C", "Experiments"];

/* -- small building blocks --------------------------------------------------- */

function CategoryChip({ category }) {
  return (
    <span className="rounded-md border border-border bg-canvas/85 px-2 py-0.5 font-mono text-label tracking-[0.04em] text-slate-300 backdrop-blur-sm">
      {category}
    </span>
  );
}

function NewBadge() {
  return (
    <StatusPill tone="accent" className="bg-canvas/85 backdrop-blur-sm" dot={false}>
      <Sparkles size={9} aria-hidden="true" />
      New
    </StatusPill>
  );
}

function TagsRow({ tags }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {tags.map((tag, i) => (
        <Tag key={tag} dot dotIndex={i}>
          {tag}
        </Tag>
      ))}
    </div>
  );
}

const LINK_CLASS =
  "relative z-20 inline-flex min-h-9 items-center gap-1.5 rounded text-small text-slate-400 transition-colors hover:text-accent-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-soft";

function ProjectLinks({ project }) {
  return (
    <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-border pt-3">
      {project.github && (
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className={LINK_CLASS}
          title="View source code on GitHub"
          aria-label={`View ${project.title} source code on GitHub`}
        >
          <Github size={13} aria-hidden="true" />
          Code
        </a>
      )}
      {project.live && (
        <a
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className={LINK_CLASS}
          title="View live project"
          aria-label={`Visit ${project.title} live site`}
        >
          <ExternalLink size={13} aria-hidden="true" />
          Live
        </a>
      )}
      {project.download && (
        <a
          href={project.download}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className={LINK_CLASS}
          title={`Download ${project.title} APK`}
          aria-label={`Download ${project.title} APK`}
        >
          <Download size={13} aria-hidden="true" />
          APK
        </a>
      )}
      <span className="ml-auto inline-flex items-center gap-1 text-small text-slate-500 transition-colors duration-300 group-hover:text-accent-text">
        Case study
        <ArrowUpRight
          size={12}
          aria-hidden="true"
          className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      </span>
    </div>
  );
}

function ProjectStatus({ project }) {
  if (!project.status) return null;
  return (
    <StatusPill
      tone={project.tier === "shipped" ? "accent" : "neutral"}
      className="mb-3 w-fit"
    >
      {project.status.replace(" - ", " · ")}
    </StatusPill>
  );
}

/* -- featured entry ---------------------------------------------------------- */

function FeaturedCard({ project, wide = false, priority = false }) {
  const screenshot = screenshots[project.path];

  return (
    <article
      className={`group relative grid gap-5 border-t border-border pt-6 ${
        wide
          ? "md:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] md:items-start md:gap-8 lg:col-span-2"
          : "sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] sm:items-start sm:gap-6"
      }`}
    >
      <Link
        to={project.path}
        className="absolute inset-0 z-10"
        aria-label={`View project: ${project.title}`}
      />

      <div className="relative overflow-hidden rounded-xl border border-border bg-surface">
        <ResponsiveImage
          image={screenshot}
          alt={`Preview of ${project.title}`}
          sizes={
            wide
              ? "(min-width: 1024px) 46vw, 100vw"
              : "(min-width: 1024px) 24vw, (min-width: 640px) 45vw, 100vw"
          }
          className={`w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02] ${
            wide ? "aspect-[16/10]" : "aspect-[16/11]"
          }`}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : undefined}
        />
        <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-2 p-3">
          <CategoryChip category={project.category} />
          {project.isNew && <NewBadge />}
        </div>
      </div>

      <div className="flex min-w-0 flex-1 flex-col">
        <ProjectStatus project={project} />
        <h3
          className={`font-display font-semibold text-paper transition-colors duration-300 group-hover:text-accent-text ${
            wide ? "text-h2" : "text-h3"
          }`}
        >
          {project.title}
        </h3>
        <p className={`mt-2 text-body text-slate-400 ${wide ? "max-w-lg" : ""}`}>
          {project.thesis}
        </p>
        <div className="mt-4 mb-4">
          <TagsRow tags={project.tags} />
        </div>
        <ProjectLinks project={project} />
      </div>
    </article>
  );
}

/* -- compact entry ----------------------------------------------------------- */

function ProjectCard({ project }) {
  const screenshot = screenshots[project.path];

  return (
    <article className="group relative flex flex-col border-t border-border pt-5">
      <Link
        to={project.path}
        className="absolute inset-0 z-10"
        aria-label={`View project: ${project.title}`}
      />

      <div className="relative overflow-hidden rounded-lg border border-border bg-surface">
        <ResponsiveImage
          image={screenshot}
          alt={`Preview of ${project.title}`}
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
          className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
          loading="lazy"
        />
        <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-2 p-2.5">
          <CategoryChip category={project.category} />
          {project.isNew && <NewBadge />}
        </div>
      </div>

      <div className="mt-4 flex flex-1 flex-col">
        <ProjectStatus project={project} />
        <h3 className="font-display text-h4 font-semibold text-paper transition-colors duration-300 group-hover:text-accent-text">
          {project.title}
        </h3>
        <p className="mt-1.5 mb-3 line-clamp-2 text-small text-slate-400">
          {project.thesis}
        </p>
        <div className="mb-3">
          <TagsRow tags={project.tags} />
        </div>
        <ProjectLinks project={project} />
      </div>
    </article>
  );
}

/* -- page -------------------------------------------------------------------- */

export default function ProjectGrid() {
  const [activeCategory, setActiveCategory] = useState("All");
  const hasMounted = useRef(false);

  useEffect(() => {
    hasMounted.current = true;
  }, []);

  const matches = (project) =>
    activeCategory === "All" || project.category === activeCategory;

  const tiers = TIERS.map((tier) => ({
    ...tier,
    projects: PROJECTS.filter(
      (project) => project.tier === tier.id && matches(project)
    ),
  }));

  const hasAny = tiers.some((tier) => tier.projects.length > 0);
  const shownCount = tiers.reduce((total, tier) => total + tier.projects.length, 0);

  return (
    <Container className="pb-6">
      <PageHeader
        eyebrow="Work"
        title={
          <>
            Projects<span className="text-accent">.</span>
          </>
        }
        description="Shipped Android applications first, then the coursework and experiments that built the engineering behind them."
      />

      <CategoryFilter
        categories={CATEGORIES}
        active={activeCategory}
        onChange={setActiveCategory}
        label="Filter projects by category"
      />

      <p role="status" aria-live="polite" className="sr-only">
        {shownCount} {shownCount === 1 ? "project" : "projects"} shown
        {activeCategory === "All" ? "" : ` in ${activeCategory}`}.
      </p>

      {tiers.map((tier, tierIndex) => {
        if (tier.projects.length === 0) return null;

        const gridClass =
          tier.id === "foundations"
            ? "grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3"
            : "grid grid-cols-1 gap-x-8 gap-y-10 lg:grid-cols-2";

        const cards = tier.projects.map((project, index) =>
          tier.id === "shipped" ? (
            <FeaturedCard
              key={project.id}
              project={project}
              wide={index === 0}
              priority={tierIndex === 0 && index === 0}
            />
          ) : (
            <ProjectCard key={project.id} project={project} />
          )
        );

        return (
          <section
            key={tier.id}
            className={`${tierIndex < tiers.length - 1 ? "mb-16 sm:mb-20" : ""} ${
              tierIndex === 0 ? "" : "defer-paint"
            }`}
            aria-labelledby={`tier-${tier.id}`}
          >
            <SectionHeading
              id={`tier-${tier.id}`}
              eyebrow={tier.eyebrow}
              title={tier.title}
              subtitle={tier.subtitle}
            />

            <div
              key={`${tier.id}-${activeCategory}`}
              className={`${gridClass}${hasMounted.current ? " grid-enter" : ""}`}
            >
              {cards}
            </div>
          </section>
        );
      })}

      {!hasAny && (
        <div className="flex flex-col items-center justify-center rounded-xl border border-border px-6 py-20 text-center">
          <FolderOpen size={28} className="mb-4 text-slate-500" aria-hidden="true" />
          <p className="mb-1 text-small font-medium text-paper">Nothing here yet</p>
          <p className="max-w-sm text-small text-slate-400">
            I haven&apos;t published anything in this category yet. Check back soon.
          </p>
        </div>
      )}
    </Container>
  );
}
