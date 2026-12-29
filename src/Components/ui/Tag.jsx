import { cn } from "./cn";

const tones = {
  default: "border-border bg-elevated text-slate-400",
  accent: "border-accent-border bg-accent-muted text-accent-text",
};

export default function Tag({ children, tone = "default", className, ...rest }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-control border px-2 py-0.5 text-label font-medium tracking-normal",
        tones[tone] || tones.default,
        className
      )}
      {...rest}
    >
      {children}
    </span>
  );
}
