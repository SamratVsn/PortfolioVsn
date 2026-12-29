// Class builders live outside Button.jsx so the component file only exports
// components (react-refresh requirement) and other primitives can reuse the
// same button contract.
export const buttonBase =
  "inline-flex items-center justify-center gap-2 rounded-control font-semibold transition-[color,background-color,border-color,transform] duration-150 motion-safe:active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-soft disabled:pointer-events-none disabled:opacity-60";

export const buttonVariants = {
  // #F1F5F9 on #2563EB (4.72:1) and #1D4ED8 on hover (6.12:1).
  primary: "bg-accent text-ink hover:bg-accent-hover",
  secondary:
    "border border-steel bg-transparent text-steel-bright hover:border-steel-bright hover:bg-surface hover:text-paper",
  ghost: "text-slate-400 hover:text-paper",
  danger: "border border-red-900/60 bg-red-950/30 text-red-300 hover:text-red-200",
};

export const buttonSizes = {
  sm: "min-h-11 px-3.5 text-small",
  md: "min-h-11 px-5 text-small",
  lg: "min-h-12 px-6 text-body",
};

export function buttonClassName({ variant = "primary", size = "md", className } = {}) {
  return [
    buttonBase,
    buttonVariants[variant] || buttonVariants.primary,
    buttonSizes[size] || buttonSizes.md,
    className,
  ]
    .filter(Boolean)
    .join(" ");
}
