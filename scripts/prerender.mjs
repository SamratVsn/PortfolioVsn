import { createServer } from "vite";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { routes, buildSitemap, SITE_ORIGIN } from "./routes.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const distDir = path.join(root, "dist");

const server = await createServer({
  root,
  server: { middlewareMode: true },
  appType: "custom",
  logLevel: "error",
});

const entry = await server.ssrLoadModule("/scripts/prerender-entry.jsx");
const { render } = entry;

// JSONC (wrangler.jsonc) allows comments and trailing commas.
function parseJsonc(text) {
  let out = "";
  let inString = false;
  let escaped = false;
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    if (inString) {
      out += ch;
      if (escaped) escaped = false;
      else if (ch === "\\") escaped = true;
      else if (ch === '"') inString = false;
      continue;
    }
    if (ch === '"') {
      inString = true;
      out += ch;
      continue;
    }
    if (ch === "/" && text[i + 1] === "/") {
      while (i < text.length && text[i] !== "\n") i += 1;
      out += "\n";
      continue;
    }
    if (ch === "/" && text[i + 1] === "*") {
      i += 2;
      while (i < text.length && !(text[i] === "*" && text[i + 1] === "/")) i += 1;
      i += 1;
      continue;
    }
    out += ch;
  }
  return out.replace(/,\s*([}\]])/g, "$1");
}

// Cloudflare `_headers`: a non-indented line starts a URL pattern; indented
// lines are "Name: value" headers belonging to it.
function parseHeadersFile(text) {
  const rules = [];
  let current = null;
  for (const raw of text.split(/\r?\n/)) {
    if (!raw.trim() || raw.trim().startsWith("#")) continue;
    if (!/^\s/.test(raw)) {
      current = { pattern: raw.trim(), headers: {} };
      rules.push(current);
      continue;
    }
    if (!current) continue;
    const colon = raw.indexOf(":");
    if (colon === -1) continue;
    const name = raw.slice(0, colon).trim().toLowerCase();
    const value = raw.slice(colon + 1).trim();
    if (name) current.headers[name] = value;
  }
  return rules;
}

// Hosting config is deliberately explicit (Cloudflare static asset config plus
// _redirects/_headers are easier to audit than a generated file), so the build
// verifies they still match the single route manifest. Drift fails the build
// instead of shipping a 404 or a shadowed asset.
function checkHostingConfig() {
  const problems = [];
  const publicRoutes = routes.filter((route) => route.file !== "404.html");

  // ── public/_redirects -> dist/_redirects (copied by Vite) ───────────────
  const expectedRedirects = new Map([["/index.html", "/"]]);
  expectedRedirects.set("/home", "/");
  for (const route of publicRoutes) {
    if (route.url !== "/") expectedRedirects.set(`${route.url}.html`, route.url);
  }

  const redirectsFile = path.join(distDir, "_redirects");
  if (!fs.existsSync(redirectsFile)) {
    problems.push("dist/_redirects is missing (public/_redirects was not copied)");
  } else {
    const actualRedirects = new Map();
    for (const raw of fs.readFileSync(redirectsFile, "utf-8").split(/\r?\n/)) {
      const line = raw.trim();
      if (!line || line.startsWith("#")) continue;
      const [source, destination, code = "302"] = line.split(/\s+/);
      if (source.includes("*") || source.includes(":")) {
        problems.push(`_redirects ${source}: catch-all/dynamic redirects are not allowed (would shadow static assets)`);
        continue;
      }
      if (code !== "301") {
        problems.push(`_redirects ${source}: expected permanent 301, found ${code}`);
      }
      actualRedirects.set(source, destination);
    }
    for (const [source, destination] of expectedRedirects) {
      if (!actualRedirects.has(source)) {
        problems.push(`_redirects: missing legacy redirect ${source} -> ${destination}`);
      } else if (actualRedirects.get(source) !== destination) {
        problems.push(
          `_redirects ${source}: expected ${destination}, found ${actualRedirects.get(source)}`
        );
      }
    }
    for (const source of actualRedirects.keys()) {
      if (!expectedRedirects.has(source)) {
        problems.push(`_redirects ${source}: no matching route or known legacy path`);
      }
    }
  }

  // ── public/_headers -> dist/_headers (copied by Vite) ───────────────────
  const headersFile = path.join(distDir, "_headers");
  if (!fs.existsSync(headersFile)) {
    problems.push("dist/_headers is missing (public/_headers was not copied)");
  } else {
    const rules = parseHeadersFile(fs.readFileSync(headersFile, "utf-8"));
    const byPattern = new Map(rules.map((rule) => [rule.pattern, rule.headers]));

    const security = byPattern.get("/*") || {};
    const csp = security["content-security-policy"] || "";
    const cspDirectives = Object.fromEntries(
      csp
        .split(";")
        .map((part) => part.trim())
        .filter(Boolean)
        .map((part) => [part.split(/\s+/)[0], part])
    );
    const requireCsp = (directive, expected) => {
      if (!cspDirectives[directive]?.includes(expected)) {
        problems.push(`_headers CSP: ${directive} must include ${expected} (found: ${cspDirectives[directive] ?? "nothing"})`);
      }
    };
    requireCsp("default-src", "'self'");
    requireCsp("script-src", "'self'");
    requireCsp("style-src", "'self'");
    requireCsp("style-src", "'unsafe-inline'");
    requireCsp("font-src", "'self'");
    requireCsp("img-src", "'self'");
    requireCsp("img-src", "data:");
    requireCsp("connect-src", "'self'");
    requireCsp("connect-src", "https://api.emailjs.com");
    requireCsp("object-src", "'none'");
    requireCsp("base-uri", "'self'");
    requireCsp("form-action", "'self'");
    requireCsp("frame-ancestors", "'self'");
    if (/script-src[^;]*('unsafe-inline'|'unsafe-eval'|sha256-)/.test(csp)) {
      problems.push("_headers CSP: script-src must not allow inline scripts, hashes, or eval");
    }
    const allowedScriptSources = new Set([
      "script-src",
      "'self'",
      "https://static.cloudflareinsights.com",
    ]);
    const unexpectedScriptSources = (cspDirectives["script-src"] || "")
      .split(/\s+/)
      .filter(Boolean)
      .filter((token) => !allowedScriptSources.has(token));
    if (unexpectedScriptSources.length > 0) {
      problems.push(
        `_headers CSP: script-src has unexpected source(s): ${unexpectedScriptSources.join(", ")}`
      );
    }
    if (!security["referrer-policy"]) problems.push("_headers /*: missing Referrer-Policy");
    if (security["x-content-type-options"] !== "nosniff") {
      problems.push("_headers /*: X-Content-Type-Options must be nosniff");
    }
    if (!security["permissions-policy"]) problems.push("_headers /*: missing Permissions-Policy");

    if (byPattern.get("/*")?.["cache-control"]) {
      problems.push("_headers /*: must not set Cache-Control on every path (would comma-join with per-asset rules)");
    }

    const expectedHtmlCache = "public, max-age=0, must-revalidate";
    for (const route of publicRoutes) {
      const rule = byPattern.get(route.url);
      if (!rule) {
        problems.push(`_headers: missing revalidate rule for HTML route ${route.url}`);
      } else if (rule["cache-control"] !== expectedHtmlCache) {
        problems.push(
          `_headers ${route.url}: Cache-Control must be "${expectedHtmlCache}", found "${rule["cache-control"] ?? "nothing"}"`
        );
      }
    }

    const expectedAssetCaches = {
      "/assets/*": "public, max-age=31536000, immutable",
      "/og/*": "public, max-age=604800",
      "/img/*": "public, max-age=604800",
      "/fonts/*": "public, max-age=2592000",
      "/media/*": "public, max-age=604800",
    };
    for (const [pattern, expected] of Object.entries(expectedAssetCaches)) {
      const rule = byPattern.get(pattern);
      if (!rule) {
        problems.push(`_headers: missing cache rule ${pattern}`);
      } else if (rule["cache-control"] !== expected) {
        problems.push(
          `_headers ${pattern}: Cache-Control must be "${expected}", found "${rule["cache-control"] ?? "nothing"}"`
        );
      }
    }

    const knownPatterns = new Set([
      "/*",
      ...expectedAssetCaches ? Object.keys(expectedAssetCaches) : [],
      ...publicRoutes.map((route) => route.url),
    ]);
    for (const pattern of byPattern.keys()) {
      if (!knownPatterns.has(pattern)) {
        problems.push(`_headers ${pattern}: no matching route or asset rule`);
      }
    }
  }

  // ── wrangler.jsonc (Cloudflare Workers static assets) ───────────────────
  const wranglerFile = path.join(root, "wrangler.jsonc");
  if (!fs.existsSync(wranglerFile)) {
    problems.push("wrangler.jsonc is missing");
  } else {
    try {
      const config = JSON.parse(parseJsonc(fs.readFileSync(wranglerFile, "utf-8")));
      const assets = config.assets || {};
      const directory = String(assets.directory || "").replace(/^\.\//, "").replace(/\/+$/, "");
      if (directory !== "dist") {
        problems.push(`wrangler.jsonc assets.directory: expected ./dist, found ${assets.directory ?? "nothing"}`);
      }
      if (assets.html_handling !== "auto-trailing-slash") {
        problems.push("wrangler.jsonc assets.html_handling: expected auto-trailing-slash");
      }
      if (assets.not_found_handling !== "404-page") {
        problems.push("wrangler.jsonc assets.not_found_handling: expected 404-page");
      }
      const canonicalHost = new URL(SITE_ORIGIN).hostname;
      const customDomains = (Array.isArray(config.routes) ? config.routes : [])
        .filter((route) => route && route.custom_domain === true)
        .map((route) => String(route.pattern || "").replace(/^https?:\/\//, "").replace(/\/$/, ""));
      if (!customDomains.includes(canonicalHost)) {
        problems.push(
          `wrangler.jsonc routes: missing custom_domain route for ${canonicalHost}`
        );
      }
    } catch (error) {
      problems.push(`wrangler.jsonc: invalid JSON (${error.message})`);
    }
  }

  if (problems.length > 0) {
    throw new Error(
      `Cloudflare hosting config is out of sync with src/content/routes.js:\n  - ${problems.join("\n  - ")}`
    );
  }
  console.log(
    `Cloudflare hosting config matches ${publicRoutes.length} public routes + 404.`
  );
}

const template = fs.readFileSync(path.join(distDir, "index.html"), "utf-8");

const manifest = JSON.parse(
  fs.readFileSync(path.join(distDir, ".vite", "manifest.json"), "utf-8")
);
const assetMap = new Map();
for (const [key, value] of Object.entries(manifest)) {
  if (value && typeof value.file === "string") {
    assetMap.set(`/${key}`, `/${value.file}`);
  }
}

// Head-only tags must not appear inside #root: they would be duplicated when
// the prerendered markup hydrates. SEO.jsx only records head props during SSR,
// so nothing should match this — it stays as a safety net for future edits.
function stripHeadOnlyTags(html) {
  return html
    .replace(/<title[^>]*>[\s\S]*?<\/title>/gi, "")
    .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, "")
    .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, "")
    .replace(/<(base|meta|link|noscript)[^>]*\/?>/gi, "");
}

// Vite rewrites imported assets to hashed files; the SSR render still emits the
// dev URL (/src/assets/…), so map it through the build manifest.
function rewriteAssetUrls(html) {
  return html.replace(/(src|href)="(\/src\/assets\/[^"]+)"/g, (match, attr, url) => {
    const mapped = assetMap.get(url);
    return mapped ? `${attr}="${mapped}"` : match;
  });
}

const START = "<!-- ROUTE_SEO_START -->";
const END = "<!-- ROUTE_SEO_END -->";

checkHostingConfig();

for (const route of routes) {
  const { content, head } = await render(route.url);

  const startIdx = template.indexOf(START);
  const endIdx = template.indexOf(END);
  if (startIdx === -1 || endIdx === -1 || endIdx <= startIdx) {
    throw new Error("ROUTE_SEO markers not found in dist/index.html");
  }

  const prefix = template.slice(0, startIdx + START.length + 1);
  const suffix = "    " + template.slice(endIdx);
  let html = prefix + head + "\n" + suffix;

  html = html.replace(
    '<div id="root"></div>',
    `<div id="root">${stripHeadOnlyTags(content)}</div>`
  );
  html = rewriteAssetUrls(html);

  const outFile = path.join(distDir, route.file);
  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, html, "utf-8");
  console.log(`Prerendered ${route.url} -> ${route.file}`);
}

fs.writeFileSync(path.join(distDir, "sitemap.xml"), buildSitemap(), "utf-8");
console.log("Wrote dist/sitemap.xml");

await server.close();
console.log("Prerendering complete.");
