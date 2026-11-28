import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Restores the top of the page on navigation, or jumps to the anchored section
// when the URL carries a hash (e.g. "/#skills" from the header). One frame is
// deferred so the target section exists before the scroll runs, including on
// lazy routes.
export default function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: "instant" });
      return undefined;
    }

    const id = decodeURIComponent(hash.slice(1));
    let frame = 0;
    let attempts = 0;

    const jump = () => {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: "instant", block: "start" });
        return;
      }
      if (attempts < 3) {
        attempts += 1;
        frame = requestAnimationFrame(jump);
      }
    };

    frame = requestAnimationFrame(jump);
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash]);

  return null;
}
