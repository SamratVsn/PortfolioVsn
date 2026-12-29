// Page headers used to animate in and carry an eyebrow. Both were decoration:
// the h1 and its description are the page's actual entry point.
export default function PageHeader({ title, description }) {
  return (
    <div className="mb-12 sm:mb-14">
      <h1 className="mb-4 max-w-3xl text-balance font-display text-h1 font-semibold text-paper">
        {title}
      </h1>
      {description && (
        <p className="max-w-measure text-pretty text-body-lg text-slate-400">{description}</p>
      )}
    </div>
  );
}
