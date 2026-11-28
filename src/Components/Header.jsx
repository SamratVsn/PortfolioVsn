import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FaGithub } from "react-icons/fa6";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Container from "./ui/Container";
import { IDENTITY_SHORT, SITE } from "../content/site";

const navLinks = [
  { name: "Home", to: "/" },
  { name: "About", to: "/about" },
  { name: "Projects", to: "/projects" },
  { name: "Skills", to: "/#skills" },
];

const blogHref = SITE.blog;

function isActivePath(pathname, hash, to) {
  if (to === "/#skills") return pathname === "/" && hash === "#skills";
  if (to === "/") return pathname === "/" && hash !== "#skills";
  return pathname === to || pathname.startsWith(`${to}/`);
}

export default function Header() {
  const { pathname, hash } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  // Any navigation closes the mobile panel.
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname, hash]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-small focus:font-semibold focus:text-ink"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-50 border-b border-border bg-canvas/85 backdrop-blur-md supports-[backdrop-filter]:bg-canvas/70">
        <Container className="flex h-16 items-center justify-between gap-4">
          {/* Brand */}
          <Link
            to="/"
            className="group flex shrink-0 items-center gap-3 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-soft"
          >
            <span
              aria-hidden="true"
              className="grid h-9 w-9 place-items-center rounded-lg bg-accent font-display text-[0.8125rem] font-bold tracking-tight text-ink transition-colors group-hover:bg-accent-hover"
            >
              SP
            </span>
            <span className="flex flex-col leading-tight">
              <span className="font-display text-small font-semibold tracking-tight text-paper">
                Samrat Parajuli
              </span>
              <span className="hidden text-label font-medium uppercase tracking-[0.16em] text-slate-500 sm:block">
                {IDENTITY_SHORT}
              </span>
            </span>
            <span className="sr-only">— home</span>
          </Link>

          {/* Desktop navigation */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => {
              const active = isActivePath(pathname, hash, link.to);
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  aria-current={active ? "page" : undefined}
                  className={`relative rounded-md px-3 py-2 text-small font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-soft ${
                    active ? "text-paper" : "text-slate-400 hover:text-paper"
                  }`}
                >
                  {link.name}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-3 -bottom-[1px] h-0.5 rounded-full transition-colors ${
                      active ? "bg-accent" : "bg-transparent"
                    }`}
                  />
                </Link>
              );
            })}
            <a
              href={blogHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-md px-3 py-2 text-small font-medium text-slate-400 transition-colors hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-soft"
            >
              Blog
              <ArrowUpRight size={12} className="opacity-60" aria-hidden="true" />
            </a>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <a
              href="https://github.com/SamratVsn"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile (opens in a new tab)"
              className="hidden rounded-md p-2 text-slate-400 transition-colors hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-soft lg:inline-flex"
            >
              <FaGithub size={16} aria-hidden="true" />
            </a>

            <Link
              to="/contact"
              className="hidden rounded-lg bg-accent px-4 py-2 text-small font-semibold text-ink transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-soft sm:inline-flex"
            >
              Get in touch
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border text-slate-300 transition-colors hover:border-border-strong hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-soft lg:hidden"
            >
              {menuOpen ? <X size={17} aria-hidden="true" /> : <Menu size={17} aria-hidden="true" />}
            </button>
          </div>
        </Container>

        {/* Mobile panel */}
        <div
          id="mobile-nav"
          hidden={!menuOpen}
          className="border-t border-border bg-canvas lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="px-5 py-4 sm:px-6">
            <ul className="flex flex-col">
              {navLinks.map((link) => {
                const active = isActivePath(pathname, hash, link.to);
                return (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      aria-current={active ? "page" : undefined}
                      className={`flex min-h-11 items-center justify-between border-l-2 py-2.5 pl-3 text-body font-medium transition-colors ${
                        active
                          ? "border-accent text-paper"
                          : "border-transparent text-slate-400 hover:text-paper"
                      }`}
                    >
                      {link.name}
                      {active && (
                        <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
                      )}
                    </Link>
                  </li>
                );
              })}
              <li>
                <a
                  href={blogHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-11 items-center justify-between border-l-2 border-transparent py-2.5 pl-3 text-body font-medium text-slate-400 transition-colors hover:text-paper"
                >
                  Blog
                  <ArrowUpRight size={14} className="opacity-60" aria-hidden="true" />
                </a>
              </li>
            </ul>

            <div className="mt-4 flex items-center justify-between gap-3 border-t border-border pt-4">
              <a
                href="https://github.com/SamratVsn"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 text-small font-medium text-slate-400 transition-colors hover:text-paper"
              >
                <FaGithub size={15} aria-hidden="true" /> GitHub
              </a>
              <Link
                to="/contact"
                className="rounded-lg bg-accent px-4 py-2.5 text-small font-semibold text-ink transition-colors hover:bg-accent-hover"
              >
                Get in touch
              </Link>
            </div>
          </nav>
        </div>
      </header>
    </>
  );
}
