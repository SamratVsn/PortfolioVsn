// WCAG contrast gate for the Deep Royal Blue + Nordic Steel palette.
//
// Guards the exact token values in src/index.css and the semantic pairs the
// UI actually renders, so a palette edit cannot silently drop below AA.
// Normal text needs >= 4.5:1, large text >= 3:1, and UI boundaries / focus
// indicators >= 3:1 (WCAG 1.4.3 and 1.4.11).
//
// Usage: node scripts/check-contrast.mjs

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const css = fs.readFileSync(path.join(root, "src", "index.css"), "utf-8").toLowerCase();

const HEX = {
  canvas: "#081121",
  surface: "#0f1b33",
  elevated: "#142340",
  border: "#263b5e",
  borderStrong: "#3b5982",
  borderControl: "#7ea3cc",
  royal: "#2563eb",
  royalDeep: "#1d4ed8",
  steel: "#7ea3cc",
  steelBright: "#9cb8d9",
  paper: "#f1f5f9",
  muted: "#9fb0c7",
  slate300: "#b6c8de",
  slate400: "#9fb0c7",
  slate500: "#8fa3bf",
  accentText: "#9cb8d9",
  accentSoft: "#9cb8d9",
};

// Token definitions that must stay in src/index.css (name -> expected value).
const TOKENS = [
  ["--color-canvas", HEX.canvas],
  ["--color-surface", HEX.surface],
  ["--color-elevated", HEX.elevated],
  ["--color-border", HEX.border],
  ["--color-border-strong", HEX.borderStrong],
  ["--color-border-control", HEX.borderControl],
  ["--color-royal", HEX.royal],
  ["--color-royal-deep", HEX.royalDeep],
  ["--color-steel", HEX.steel],
  ["--color-steel-bright", HEX.steelBright],
  ["--color-paper", HEX.paper],
  ["--color-ink", HEX.paper],
  ["--color-muted", HEX.muted],
  ["--color-accent", HEX.royal],
  ["--color-accent-hover", HEX.royalDeep],
  ["--color-accent-text", HEX.accentText],
  ["--color-accent-soft", HEX.accentSoft],
  ["--color-slate-300", HEX.slate300],
  ["--color-slate-400", HEX.slate400],
  ["--color-slate-500", HEX.slate500],
];

function toRgb(hex) {
  const value = hex.replace("#", "");
  const normalized =
    value.length === 3
      ? value
          .split("")
          .map((char) => char + char)
          .join("")
      : value;
  return [0, 2, 4].map((offset) => parseInt(normalized.slice(offset, offset + 2), 16));
}

function luminance(hex) {
  const [r, g, b] = toRgb(hex).map((channel) => {
    const c = channel / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(foreground, background) {
  const a = luminance(foreground);
  const b = luminance(background);
  const lighter = Math.max(a, b);
  const darker = Math.min(a, b);
  return (lighter + 0.05) / (darker + 0.05);
}

const PAIRS = [
  // Body and heading text on each surface.
  ["paper on canvas", HEX.paper, HEX.canvas, 4.5],
  ["paper on surface", HEX.paper, HEX.surface, 4.5],
  ["paper on elevated", HEX.paper, HEX.elevated, 4.5],
  ["slate-300 on canvas", HEX.slate300, HEX.canvas, 4.5],
  ["slate-300 on surface", HEX.slate300, HEX.surface, 4.5],
  ["slate-300 on elevated", HEX.slate300, HEX.elevated, 4.5],
  ["slate-400 (muted) on canvas", HEX.slate400, HEX.canvas, 4.5],
  ["slate-400 (muted) on surface", HEX.slate400, HEX.surface, 4.5],
  ["slate-400 (muted) on elevated", HEX.slate400, HEX.elevated, 4.5],
  ["slate-500 on canvas", HEX.slate500, HEX.canvas, 4.5],
  ["slate-500 on surface", HEX.slate500, HEX.surface, 4.5],
  ["slate-500 on elevated", HEX.slate500, HEX.elevated, 4.5],

  // Nordic steel labels and accent text.
  ["steel on canvas", HEX.steel, HEX.canvas, 4.5],
  ["steel on surface", HEX.steel, HEX.surface, 4.5],
  ["steel on elevated", HEX.steel, HEX.elevated, 4.5],
  ["steel-bright (accent-text) on canvas", HEX.steelBright, HEX.canvas, 4.5],
  ["steel-bright (accent-text) on surface", HEX.steelBright, HEX.surface, 4.5],
  ["steel-bright (accent-text) on elevated", HEX.steelBright, HEX.elevated, 4.5],

  // Primary button states: #F1F5F9 on #2563EB and hover #1D4ED8.
  ["primary button text on #2563EB", HEX.paper, HEX.royal, 4.5],
  ["primary button hover text on #1D4ED8", HEX.paper, HEX.royalDeep, 4.5],

  // Non-text UI boundaries and focus indicators need >= 3:1.
  ["form control border (#7EA3CC) on canvas", HEX.borderControl, HEX.canvas, 3],
  ["form control border (#7EA3CC) on surface", HEX.borderControl, HEX.surface, 3],
  ["focus ring (#9CB8D9) on canvas", HEX.accentSoft, HEX.canvas, 3],
  ["focus ring (#9CB8D9) on surface", HEX.accentSoft, HEX.surface, 3],
];

const problems = [];

for (const [token, expected] of TOKENS) {
  const escaped = token.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = css.match(new RegExp(`${escaped}:\\s*([^;]+);`));
  if (!match) {
    problems.push(`src/index.css: token ${token} is missing`);
  } else if (match[1].trim() !== expected) {
    problems.push(
      `src/index.css: ${token} is ${match[1].trim()}, expected ${expected}`
    );
  }
}

let worst = Infinity;
for (const [label, foreground, background, minimum] of PAIRS) {
  const ratio = contrast(foreground, background);
  worst = Math.min(worst, ratio);
  const pass = ratio >= minimum;
  if (!pass) {
    problems.push(
      `${label}: ${foreground} on ${background} is ${ratio.toFixed(2)}:1, needs >= ${minimum}:1`
    );
  }
  console.log(
    `${pass ? "ok  " : "FAIL"} ${ratio.toFixed(2).padStart(5)}:1 (min ${minimum}:1)  ${label} — ${foreground} on ${background}`
  );
}

// Guard against accidental small-text usage of the saturated royal blue.
const royalOnCanvas = contrast(HEX.royal, HEX.canvas);
console.log(
  `\nnote  ${royalOnCanvas.toFixed(2)}:1  #2563EB on canvas — fills and large accents only, never small text (accent-text is #9CB8D9)`
);

if (problems.length > 0) {
  console.error(`\ncheck-contrast failed with ${problems.length} problem(s):`);
  for (const problem of problems) console.error(`  - ${problem}`);
  process.exit(1);
}

console.log(
  `\ncheck-contrast passed: ${TOKENS.length} tokens, ${PAIRS.length} pairs, lowest ratio ${worst.toFixed(2)}:1.`
);
