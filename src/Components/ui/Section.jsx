import { cn } from "./cn";

// Three documented section rhythms replace the ad-hoc py-14/16/20/24 values
// across pages. `divided` draws the hairline between full-width sections.
const spacingMap = {
  tight: "py-10 sm:py-12",
  default: "py-14 sm:py-16",
  loose: "py-16 sm:py-20",
};

export default function Section({
  as: Tag = "section",
  spacing = "default",
  divided = false,
  className,
  children,
  ...rest
}) {
  return (
    <Tag
      className={cn(
        spacingMap[spacing] || spacingMap.default,
        divided && "border-t border-border",
        className
      )}
      {...rest}
    >
      {children}
    </Tag>
  );
}
