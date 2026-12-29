import { Component } from "react";
import { buttonClassName } from "./ui/buttonStyles";

// Catches render/chunk errors inside a route so a failed navigation never
// leaves a blank canvas. Offers a reload and a full-page route back home.
export default class RouteErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error("Route render error:", error, info);
  }

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <main
        id="main-content"
        className="flex min-h-screen items-center justify-center bg-canvas px-5 py-16 text-slate-300"
      >
        <div className="w-full max-w-md rounded-panel border border-border bg-surface p-6 text-center sm:p-8">
          <p className="font-mono text-label font-medium uppercase tracking-label text-steel">
            Something went wrong
          </p>
          <h1 className="mt-3 text-balance font-display text-h2 font-semibold text-paper">
            This page couldn&apos;t load.
          </h1>
          <p className="mx-auto mt-3 max-w-measure text-pretty text-body text-slate-400">
            An unexpected error interrupted the page. Reload it, or head back
            home and try again.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className={buttonClassName({ variant: "primary", size: "md" })}
            >
              Reload page
            </button>
            <a
              href="/"
              className={buttonClassName({ variant: "secondary", size: "md" })}
            >
              Back to home
            </a>
          </div>
        </div>
      </main>
    );
  }
}
