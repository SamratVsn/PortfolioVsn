import { cn } from "./cn";

const tones = {
  default: "border-border bg-surface/60 text-slate-400",
  accent: "border-accent-border bg-accent-muted text-accent-text",
};

// Dot colours stay inside the blue family so a tag row reads as one system
// rather than a string of unrelated accents.
const dotColors = [
  "bg-accent",
  "bg-accent-soft",
  "bg-slate-600",
];

export default function Tag({
  children,
  tone = "default",
  dot = false,
  dotIndex = 0,
  className,
  ...rest
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 font-mono text-label tracking-[0.02em]",
        tones[tone] || tones.default,
        className
      )}
      {...rest}
    >
      {dot && (
        <span
          aria-hidden="true"
          className={cn("h-1 w-1 shrink-0 rounded-full", dotColors[dotIndex % dotColors.length])}
        />
      )}
      {children}
    </span>
  );
}
