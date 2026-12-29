export default function SectionHeading({
  title,
  subtitle,
  align = "left",
  as = "h2",
  id,
}) {
  const Tag = as;
  const alignCls =
    align === "center" ? "text-center items-center" : "text-left items-start";

  return (
    <div className={`flex flex-col ${alignCls} mb-10 sm:mb-12`}>
      <Tag
        id={id}
        className="mb-3 max-w-2xl text-balance font-display text-h2 font-semibold text-paper"
      >
        {title}
      </Tag>
      {subtitle && (
        <p className="max-w-measure text-pretty text-body text-slate-400">{subtitle}</p>
      )}
    </div>
  );
}
