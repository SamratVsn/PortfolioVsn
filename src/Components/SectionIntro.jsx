// Small shared intro block for the four-side sections: one mono label, one
// display heading, one restrained description. No decorative rules.
export default function SectionIntro({
  id,
  eyebrow,
  title,
  description,
  className = "",
  titleClassName = "",
}) {
  return (
    <div className={className}>
      {eyebrow && (
        <p className="mb-3 font-mono text-label font-medium uppercase tracking-label text-steel">
          {eyebrow}
        </p>
      )}
      <h2
        id={id}
        className={`max-w-xl text-balance font-display text-h2 font-semibold text-paper ${titleClassName}`}
      >
        {title}
      </h2>
      {description && (
        <p className="mt-4 max-w-measure text-pretty text-body text-slate-400">
          {description}
        </p>
      )}
    </div>
  );
}
