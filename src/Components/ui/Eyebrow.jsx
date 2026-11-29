import { cn } from "./cn";

// A quiet supporting label. It used to carry a dot and a rule; both were
// decorative and have been removed so headings can speak for themselves.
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
        "text-small font-medium",
        tone === "accent" ? "text-accent-text" : "text-slate-500",
        className
      )}
      {...rest}
    >
      {children}
    </Tag>
  );
}
