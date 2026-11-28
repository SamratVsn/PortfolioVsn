// A single, static wash of light at the top of the page. No grid, no glow:
// the hero owns the one patterned surface on the site.
export default function BackgroundFX({ className = "" }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 top-0 h-[52vh] max-h-[600px] ${className}`}
      style={{
        background:
          "linear-gradient(180deg, rgba(59,130,246,0.05) 0%, rgba(7,11,20,0) 100%)",
      }}
    />
  );
}
