import { cn } from "./cn";

const tones = {
  accent: "border-accent-border bg-accent-muted text-accent-text",
  neutral: "border-border-strong bg-surface text-slate-400",
  success: "border-emerald-900/60 bg-emerald-950/30 text-emerald-300",
};

export default function StatusPill({ children, tone = "accent", className, ...rest }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-control border px-2 py-0.5 text-label font-medium tracking-normal",
        tones[tone] || tones.accent,
        className
      )}
      {...rest}
    >
      {children}
    </span>
  );
}
