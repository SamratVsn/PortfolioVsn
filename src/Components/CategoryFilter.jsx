export default function CategoryFilter({
  categories,
  active,
  onChange,
  label = "Filter by category",
}) {
  return (
    <div className="mb-8 sm:mb-10">
      <div
        role="group"
        aria-label={label}
        className="flex flex-wrap items-center gap-2"
      >
        {categories.map((cat) => {
          const isActive = active === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => onChange(cat)}
              aria-pressed={isActive}
              className={`inline-flex min-h-9 items-center rounded-md border px-3 font-mono text-label tracking-[0.04em] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-soft ${
                isActive
                  ? "border-accent-border bg-accent-muted text-accent-text"
                  : "border-border text-slate-400 hover:border-border-strong hover:text-paper"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>
    </div>
  );
}
