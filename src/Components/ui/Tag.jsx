import { cn } from "./cn";

const tones = {
  default: "border-border bg-elevated/60 text-slate-400",
  accent: "border-accent-border bg-accent-muted text-accent-text",
};

export default function Tag({ children, tone = "default", className, ...rest }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border px-2 py-0.5 text-label font-medium",
        tones[tone] || tones.default,
        className
      )}
      {...rest}
    >
      {children}
    </span>
  );
}
