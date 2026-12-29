import { image } from "../content/images";
import ResponsiveImage from "./ui/ResponsiveImage";

// Architectural portrait frame shared by the hero, the home About block, and
// the About page. The canvas stays visible around the photograph (no floating
// grey card); a clean #263B5E border, a steel rim and two corner registration
// marks hold the frame while the image eases into the page at its lower edge.
export default function PortraitFrame({
  imageKey = "cinematicphoto",
  alt = "Portrait of Samrat Parajuli, software and Android engineer",
  sizes = "(min-width: 1024px) 30rem, (min-width: 640px) 26rem, 84vw",
  loading = "eager",
  fetchPriority,
  className = "",
  imgClassName = "",
  caption,
}) {
  const portrait = image(imageKey);

  return (
    <figure className={`relative isolate mx-auto w-full ${className}`}>
      {/* Soft blue-steel atmosphere behind the frame, never a solid panel. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-8 -z-10 rounded-full bg-[radial-gradient(closest-side,rgba(37,99,235,0.22),rgba(37,99,235,0.08)_55%,transparent_100%)] blur-2xl"
      />

      <div className="relative rounded-[1.35rem] border border-border bg-canvas p-1.5 steel-rim sm:p-2">
        <div className="relative overflow-hidden rounded-[0.95rem] bg-canvas">
          <ResponsiveImage
            image={portrait}
            alt={alt}
            sizes={sizes}
            className={`aspect-[4/5] w-full object-cover object-center ${imgClassName}`}
            loading={loading}
            fetchPriority={fetchPriority}
          />

          {/* Lower and side fades dissolve the photograph into #081121. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,transparent_0%,transparent_62%,rgba(8,17,33,0.42)_82%,#081121_100%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-[10%] bg-[linear-gradient(to_right,#081121_0%,rgba(8,17,33,0.55)_55%,transparent_100%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-[10%] bg-[linear-gradient(to_left,#081121_0%,rgba(8,17,33,0.55)_55%,transparent_100%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-[linear-gradient(to_bottom,rgba(8,17,33,0.5),transparent)]"
          />
        </div>

        {/* Steel corner accents, architectural rather than ornamental. */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -left-1.5 -top-1.5 h-5 w-5 border-l-2 border-t-2 border-steel-bright/80"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-1.5 -right-1.5 h-5 w-5 border-b-2 border-r-2 border-steel-bright/80"
        />
      </div>

      {caption && (
        <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-border pt-3 text-small text-slate-500">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
