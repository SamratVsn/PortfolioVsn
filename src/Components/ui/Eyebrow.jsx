import { cn } from "./cn";

// A quiet supporting label. Uppercase mono is reserved for short section
// labels; body copy stays in Inter so contrast and rhythm remain readable.
export default function Eyebrow({
  as: Tag = "p",
  children,
  tone = "muted",
  className,
  ...rest
}) {
  return (
    <Tag
      className={cn(
        "font-mono text-label font-medium uppercase tracking-[0.16em]",
        tone === "accent" ? "text-accent-text" : "text-slate-500",
        className
      )}
      {...rest}
    >
      {children}
    </Tag>
  );
}
