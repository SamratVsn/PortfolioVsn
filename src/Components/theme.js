export const ACCENT_SEEDS = [
  { id: "midnight", label: "Midnight Blue", swatch: "#3B82F6" },
  { id: "azure", label: "Azure", swatch: "#0EA5E9" },
  { id: "indigo", label: "Indigo", swatch: "#6366F1" },
];

const STORAGE_KEY = "sp-accent-seed";
const DEFAULT_SEED = "midnight";

export function getStoredSeed() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return ACCENT_SEEDS.some((seed) => seed.id === stored) ? stored : DEFAULT_SEED;
  } catch {
    return DEFAULT_SEED;
  }
}

// Writes the seed to <html data-seed> and remembers it. Midnight Blue is the
// base palette in CSS, so it only needs the attribute removed.
export function applySeed(id) {
  const valid = ACCENT_SEEDS.some((seed) => seed.id === id) ? id : DEFAULT_SEED;
  const root = document.documentElement;

  if (valid === DEFAULT_SEED) {
    root.removeAttribute("data-seed");
  } else {
    root.setAttribute("data-seed", valid);
  }

  try {
    localStorage.setItem(STORAGE_KEY, valid);
  } catch {
    /* storage can be unavailable in private mode — the visual change still applies */
  }
}
