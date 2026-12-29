import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { Menu, X } from "lucide-react";
import Container from "./ui/Container";
import { IDENTITY_SHORT } from "../content/site";

const navLinks = [
  { name: "Home", to: "/" },
  { name: "About", to: "/about" },
  { name: "Projects", to: "/projects" },
  { name: "Skills", to: "/#skills" },
  { name: "Creator", to: "/#creator" },
  { name: "Ethos", to: "/#ethos" },
];

const homeHashes = new Set(["#skills", "#creator", "#ethos"]);

function isActivePath(pathname, hash, to) {
  const [path, toHash] = to.split("#");
  if (toHash) return pathname === path && hash === `#${toHash}`;
  if (path === "/") return pathname === "/" && !homeHashes.has(hash);
  return pathname === path || pathname.startsWith(`${path}/`);
}

export default function Header() {
  const { pathname, hash } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const triggerRef = useRef(null);
  const panelRef = useRef(null);

  // Any navigation closes the mobile panel.
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname, hash]);

  // While the mobile panel is open: move focus into the panel, lock the page
  // behind it, and return focus to the trigger when Escape closes it.
  useEffect(() => {
    if (!menuOpen) return undefined;

    const firstLink = panelRef.current?.querySelector("a");
    firstLink?.focus({ preventScroll: true });

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-control focus:bg-accent focus:px-4 focus:py-2 focus:text-small focus:font-semibold focus:text-ink"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-50 border-b border-border bg-canvas/85 backdrop-blur-md">
        <Container className="flex h-16 items-center justify-between gap-4">
          {/* Brand */}
          <Link
            to="/"
            className="group flex min-h-11 shrink-0 items-center gap-3 rounded-control focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-soft"
          >
            <span
              aria-hidden="true"
              className="grid h-10 w-10 place-items-center rounded-control border border-steel bg-accent font-display text-[0.8125rem] font-bold tracking-tight text-paper transition-colors group-hover:bg-accent-hover"
            >
              SP
            </span>
            <span className="flex flex-col leading-tight">
              <span className="font-display text-small font-semibold tracking-tight text-paper">
                Samrat Parajuli
              </span>
              <span className="hidden text-label font-medium text-slate-400 sm:block">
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
                  className={`relative inline-flex min-h-11 items-center rounded-control px-3.5 text-small font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-soft ${
                    active
                      ? "bg-surface text-paper"
                      : "text-slate-400 hover:bg-surface hover:text-paper"
                  }`}
                >
                  {link.name}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-3.5 bottom-1 h-0.5 rounded-full transition-colors ${
                      active ? "bg-accent-soft" : "bg-transparent"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <a
              href="https://github.com/SamratVsn"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile (opens in a new tab)"
              className="hidden h-11 w-11 items-center justify-center rounded-control border border-transparent text-slate-400 transition-colors hover:border-border hover:bg-surface hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-soft lg:inline-flex"
            >
              <FaGithub size={16} aria-hidden="true" />
            </a>

            <Link
              to="/contact"
              className="hidden min-h-11 items-center rounded-control bg-accent px-4 text-small font-semibold text-paper transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-soft sm:inline-flex"
            >
              Get in touch
            </Link>

            <button
              ref={triggerRef}
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="inline-flex h-11 w-11 items-center justify-center rounded-control border border-border text-slate-300 transition-colors hover:border-border-strong hover:bg-surface hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-soft lg:hidden"
            >
              {menuOpen ? <X size={17} aria-hidden="true" /> : <Menu size={17} aria-hidden="true" />}
            </button>
          </div>
        </Container>

        {/* Mobile panel */}
        <div
          id="mobile-nav"
          ref={panelRef}
          hidden={!menuOpen}
          className="max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain border-t border-border bg-canvas lg:hidden"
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
                      className={`flex min-h-11 items-center justify-between rounded-control border-l-2 py-2.5 pl-3 pr-2 text-body font-medium transition-colors ${
                        active
                          ? "border-accent-soft bg-surface text-paper"
                          : "border-transparent text-slate-400 hover:bg-surface hover:text-paper"
                      }`}
                    >
                      {link.name}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
              <div className="flex items-center gap-2">
                <a
                  href="https://github.com/SamratVsn"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-control px-2 text-small font-medium text-slate-400 transition-colors hover:bg-surface hover:text-paper"
                >
                  <FaGithub size={15} aria-hidden="true" /> GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/samratvsn/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-control px-2 text-small font-medium text-slate-400 transition-colors hover:bg-surface hover:text-paper"
                >
                  <FaLinkedin size={15} aria-hidden="true" /> LinkedIn
                </a>
              </div>
              <Link
                to="/contact"
                className="inline-flex min-h-11 items-center rounded-control bg-accent px-4 text-small font-semibold text-paper transition-colors hover:bg-accent-hover"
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
