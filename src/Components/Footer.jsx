import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import Container from "./ui/Container";
import ThemeSwitcher from "./ThemeSwitcher";
import { SITE } from "../content/site";

const siteLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Projects", to: "/projects" },
  { label: "Skills", to: "/#skills" },
  { label: "Contact", to: "/contact" },
];

const externalLinks = [
  { label: "Blog", href: SITE.blog, icon: null },
  { label: "GitHub", href: "https://github.com/SamratVsn", icon: FaGithub },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/samratvsn/",
    icon: FaLinkedin,
  },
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
              className="inline-flex items-center gap-2.5 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-soft"
            >
              <span
                aria-hidden="true"
                className="grid h-8 w-8 place-items-center rounded-lg bg-accent font-display text-[0.75rem] font-bold tracking-tight text-ink"
              >
                SP
              </span>
              <span className="font-display text-small font-semibold tracking-tight text-paper">
                Samrat Parajuli
              </span>
            </Link>
            <p className="mt-4 text-small leading-relaxed text-slate-400">
              Android developer and Computer Engineering student at National
              College of Engineering, Nepal. Building with Kotlin and Jetpack
              Compose, and sharing what I learn along the way.
            </p>
            <p className="mt-4 font-mono text-label uppercase tracking-[0.14em] text-slate-500">
              Build · Understand · Share
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <h2 className="mb-4 font-mono text-label uppercase tracking-[0.16em] text-slate-500">
              Site
            </h2>
            <ul className="space-y-2.5">
              {siteLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="rounded text-small text-slate-400 transition-colors hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-soft"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Elsewhere">
            <h2 className="mb-4 font-mono text-label uppercase tracking-[0.16em] text-slate-500">
              Elsewhere
            </h2>
            <ul className="space-y-2.5">
              {externalLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded text-small text-slate-400 transition-colors hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-soft"
                  >
                    {link.icon && <link.icon size={12} aria-hidden="true" />}
                    {link.label}
                    <ArrowUpRight
                      size={11}
                      aria-hidden="true"
                      className="opacity-50"
                    />
                  </a>
                </li>
              ))}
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
              className="rounded transition-colors hover:text-slate-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-soft"
            >
              Privacy Policy
            </Link>
          </p>

          <div className="flex items-center gap-3">
            <span className="font-mono text-label uppercase tracking-[0.12em] text-slate-500">
              Accent
            </span>
            <ThemeSwitcher />
          </div>
        </div>
      </Container>
    </footer>
  );
}
