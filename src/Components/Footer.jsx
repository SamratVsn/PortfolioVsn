import {
  FaDev,
  FaGithub,
  FaLinkedin,
  FaMedium,
  FaXTwitter,
} from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import Container from "./ui/Container";
import { SITE, SOCIAL } from "../content/site";

const socialHref = (label) =>
  SOCIAL.find((entry) => entry.label === label)?.href || "#";

const siteLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Projects", to: "/projects" },
  { label: "Skills", to: "/#skills" },
  { label: "Creator", to: "/#creator" },
  { label: "Ethos", to: "/#ethos" },
  { label: "Contact", to: "/contact" },
];

const externalLinks = [
  { label: "GitHub", href: socialHref("GitHub"), icon: FaGithub },
  { label: "LinkedIn", href: socialHref("LinkedIn"), icon: FaLinkedin },
  { label: "Medium", href: socialHref("Medium"), icon: FaMedium },
  { label: "Dev.to", href: socialHref("Dev.to"), icon: FaDev },
  { label: "X", href: socialHref("X"), icon: FaXTwitter },
  { label: "Blog", href: SITE.blog, icon: null },
  { label: "Email", href: `mailto:${SITE.email}`, icon: MdEmail },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-canvas">
      <Container className="py-14 sm:py-16">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr] lg:gap-16">
          <div className="max-w-sm">
            <Link
              to="/"
              className="inline-flex min-h-11 items-center gap-2.5 rounded-control focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-soft"
            >
              <span
                aria-hidden="true"
                className="grid h-9 w-9 place-items-center rounded-control border border-steel bg-accent font-display text-[0.75rem] font-bold tracking-tight text-paper"
              >
                SP
              </span>
              <span className="font-display text-small font-semibold tracking-tight text-paper">
                Samrat Parajuli
              </span>
            </Link>
            <p className="mt-4 text-small leading-relaxed text-slate-400">
              Software and Android engineer, Computer Engineering student at
              National College of Engineering (IOE, Lalitpur), and creator of
              Kotlin Talks. Building resilient software from Kotlin to the core.
            </p>
            <p className="mt-4 font-mono text-label uppercase tracking-label text-slate-500">
              Engineer · Student · Creator · Ethos
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <h2 className="mb-4 text-small font-medium text-slate-500">
              Site
            </h2>
            <ul className="space-y-0.5">
              {siteLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="-mx-2 inline-flex min-h-11 items-center rounded-control px-2 text-small text-slate-400 transition-colors hover:bg-surface hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-soft"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Elsewhere">
            <h2 className="mb-4 text-small font-medium text-slate-500">
              Elsewhere
            </h2>
            <ul className="space-y-0.5">
              {externalLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      {...(link.href.startsWith("mailto:")
                        ? {}
                        : { target: "_blank", rel: "noopener noreferrer" })}
                      className="-mx-2 inline-flex min-h-11 items-center gap-1.5 rounded-control px-2 text-small text-slate-400 transition-colors hover:bg-surface hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-soft"
                    >
                      {Icon && <Icon size={12} aria-hidden="true" />}
                      {link.label}
                      <ArrowUpRight
                        size={11}
                        aria-hidden="true"
                        className="opacity-50"
                      />
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-5 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-label tracking-normal text-slate-500">
            &copy; {year} Samrat Parajuli
            <span aria-hidden="true" className="px-1.5 text-slate-700">
              ·
            </span>
            <Link
              to="/privacy"
              className="rounded-control transition-colors hover:text-slate-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-soft"
            >
              Privacy Policy
            </Link>
          </p>

          <p className="text-label tracking-normal text-slate-500">
            Lalitpur, Nepal · Built with intention
          </p>
        </div>
      </Container>
    </footer>
  );
}
