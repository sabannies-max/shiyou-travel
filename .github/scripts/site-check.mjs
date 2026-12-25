#!/usr/bin/env node
/**
 * Lightweight repository checks for the published Shiyou Travel site.
 * Uses only Node.js built-ins so CI stays on the free GitHub Actions runner.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const SITE_ORIGIN = "https://shiyou-travel.pages.dev";
const UMAMI_ID = "b1d9bcc6-1948-4eeb-9cbe-c217370577b3";
const TRAVELPAYOUTS_MARKER = "582466";
const KLOOK_URL = "https://klook.tp.st/5YR5sjUT";
const LEGACY_HOST = "shiyou-otake.netlify.app";

const REQUIRED_FILES = [
  "index.html",
  "ja/index.html",
  "shop.html",
  "ja/shop.html",
  "sitemap.xml",
  "robots.txt",
  "llms.txt",
  "404.html",
];

// Current main has a few non-canonical or utility pages that omit some SEO tags.
// Keep those exceptions explicit so a real regression on a published page still fails.
const SKIP_DESCRIPTION = new Set(["404.html", "portfolio.html", "saved.html", "ja/saved.html"]);
const SKIP_CANONICAL = new Set(["404.html"]);
const SKIP_HREFLANG = new Set(["404.html", "portfolio.html", "inspire.html"]);
const SKIP_UMAMI = new Set(["portfolio.html"]);
const SKIP_SITEMAP_MEMBERSHIP = new Set([
  "404.html",
  "portfolio.html",
  "inspire.html",
  "budget-ja.html",
]);

const TRAVELPAYOUTS_PAGES = [
  "index.html",
  "ja/index.html",
  "checklist.html",
  "ja/checklist.html",
  "inspire.html",
  "map.html",
  "ja/map.html",
  "notes.html",
  "ja/notes.html",
  "place.html",
  "ja/place.html",
  "plan.html",
  "ja/plan.html",
  "recommend.html",
  "ja/recommend.html",
  "shop.html",
  "ja/shop.html",
  "stays.html",
  "ja/stays.html",
  "tours.html",
  "ja/tours.html",
];

const SHOP_PAGES = ["shop.html", "ja/shop.html"];
const SHOP_PRICES = ["$12.99", "$9.99", "$16.99"];
const SHOP_EVENTS = ["etsy_click_original", "etsy_click_minimalist", "etsy_click_bundle"];

const failures = [];

function fail(file, reason) {
  failures.push({ file, reason });
}

function read(rel) {
  return fs.readFileSync(path.join(ROOT, rel), "utf8");
}

function exists(rel) {
  return fs.existsSync(path.join(ROOT, rel));
}

function listHtmlFiles() {
  const rootHtml = fs
    .readdirSync(ROOT)
    .filter((name) => name.endsWith(".html"))
    .map((name) => name);
  const jaDir = path.join(ROOT, "ja");
  const jaHtml = fs.existsSync(jaDir)
    ? fs
        .readdirSync(jaDir)
        .filter((name) => name.endsWith(".html"))
        .map((name) => `ja/${name}`)
    : [];
  return [...rootHtml, ...jaHtml].sort();
}

function decodeEntities(value) {
  return value
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

function attr(tag, name) {
  const match = tag.match(new RegExp(`\\b${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, "i"));
  if (!match) return null;
  return decodeEntities(match[1] ?? match[2] ?? match[3] ?? "");
}

function findTags(html, tagName) {
  const re = new RegExp(`<${tagName}\\b[^>]*>`, "gi");
  return html.match(re) ?? [];
}

function hasTag(html, pattern) {
  return pattern.test(html);
}

function collectIds(html) {
  const ids = new Set();
  for (const match of html.matchAll(/\b(?:id|name)\s*=\s*(?:"([^"]+)"|'([^']+)'|([^\s>]+))/gi)) {
    ids.add(decodeEntities(match[1] ?? match[2] ?? match[3]));
  }
  return ids;
}

function stripQueryHash(value) {
  return value.split("#")[0].split("?")[0];
}

function posixJoin(fromRel, hrefPath) {
  const baseDir = path.posix.dirname(`/${fromRel}`);
  return path.posix.normalize(path.posix.join(baseDir, hrefPath));
}

function mapUrlPathToFile(urlPath) {
  let clean = decodeURIComponent(urlPath || "/");
  if (!clean.startsWith("/")) clean = `/${clean}`;
  if (clean === "/" || clean === "") return "index.html";
  if (clean === "/ja" || clean === "/ja/") return "ja/index.html";

  const rel = clean.replace(/^\//, "").replace(/\/$/, "");
  const candidates = [rel, `${rel}.html`, `${rel}/index.html`];
  if (rel.endsWith(".html")) candidates.unshift(rel);
  for (const candidate of candidates) {
    if (candidate && exists(candidate) && fs.statSync(path.join(ROOT, candidate)).isFile()) {
      return candidate;
    }
  }
  return null;
}

function resolveInternalTarget(fromRel, rawHref) {
  const href = decodeEntities(rawHref.trim());
  if (!href || href.startsWith("mailto:") || href.startsWith("tel:") || href.startsWith("javascript:") || href.startsWith("data:")) {
    return null;
  }

  let pathname;
  let hash = "";
  if (/^https?:\/\//i.test(href)) {
    let url;
    try {
      url = new URL(href);
    } catch {
      return { error: `invalid URL ${href}` };
    }
    if (url.origin !== SITE_ORIGIN) return null;
    pathname = url.pathname;
    hash = url.hash ? url.hash.slice(1) : "";
  } else if (href.startsWith("#")) {
    return { file: fromRel, hash: href.slice(1) };
  } else {
    const withoutHash = href.split("#");
    hash = withoutHash[1] ?? "";
    const withoutQuery = stripQueryHash(withoutHash[0]);
    if (!withoutQuery) return { file: fromRel, hash };
    pathname = withoutQuery.startsWith("/")
      ? withoutQuery
      : posixJoin(fromRel, withoutQuery);
  }

  const mapped = mapUrlPathToFile(pathname);
  if (mapped) return { file: mapped, hash };

  const assetRel = pathname.replace(/^\//, "");
  if (assetRel && exists(assetRel) && fs.statSync(path.join(ROOT, assetRel)).isFile()) {
    return { file: assetRel, hash: "" };
  }
  return { error: `unresolved internal target ${href}` };
}

function expectedCanonicalPath(rel) {
  if (rel === "index.html") return "/";
  if (rel === "ja/index.html") return "/ja/";
  if (rel === "budget-ja.html") return "/ja/budget";
  if (rel === "portfolio.html") return "/about";
  if (rel.startsWith("ja/")) return `/${rel.replace(/\.html$/, "")}`;
  return `/${rel.replace(/\.html$/, "")}`;
}

function counterpartPath(urlPath) {
  if (urlPath === "/" || urlPath === "") return "/ja/";
  if (urlPath === "/ja" || urlPath === "/ja/") return "/";
  if (urlPath.startsWith("/ja/")) return urlPath.slice(3) || "/";
  return `/ja${urlPath}`;
}

function parseHreflang(html) {
  const map = {};
  for (const tag of findTags(html, "link")) {
    const rel = (attr(tag, "rel") || "").toLowerCase();
    const lang = attr(tag, "hreflang");
    const href = attr(tag, "href");
    if (rel.split(/\s+/).includes("alternate") && lang && href) {
      map[lang.toLowerCase()] = href;
    }
  }
  return map;
}

function canonicalHref(html) {
  for (const tag of findTags(html, "link")) {
    const rel = (attr(tag, "rel") || "").toLowerCase();
    if (rel.split(/\s+/).includes("canonical")) return attr(tag, "href");
  }
  return null;
}

function descriptionContent(html) {
  for (const tag of findTags(html, "meta")) {
    if ((attr(tag, "name") || "").toLowerCase() === "description") {
      return attr(tag, "content");
    }
  }
  return null;
}

function checkRequiredFiles() {
  for (const rel of REQUIRED_FILES) {
    if (!exists(rel)) fail(rel, "required file is missing");
  }
}

function checkHtmlStructure(rel, html) {
  if (!/^<!doctype html>/i.test(html.trimStart())) {
    fail(rel, "missing <!doctype html>");
  }
  for (const [open, close, label] of [
    [/<html\b/i, /<\/html>/i, "html"],
    [/<head\b/i, /<\/head>/i, "head"],
    [/<body\b/i, /<\/body>/i, "body"],
    [/<title\b/i, /<\/title>/i, "title"],
  ]) {
    if (!hasTag(html, open) || !hasTag(html, close)) {
      fail(rel, `missing <${label}> structure`);
    }
  }
  const titleMatch = html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i);
  if (!titleMatch || !titleMatch[1].trim()) {
    fail(rel, "empty or missing <title>");
  }
}

function checkSeo(rel, html) {
  if (!SKIP_DESCRIPTION.has(rel)) {
    const description = descriptionContent(html);
    if (!description || !description.trim()) {
      fail(rel, 'missing <meta name="description">');
    }
  }

  if (!SKIP_CANONICAL.has(rel)) {
    const canonical = canonicalHref(html);
    if (!canonical) {
      fail(rel, 'missing <link rel="canonical">');
    } else {
      let url;
      try {
        url = new URL(canonical);
      } catch {
        fail(rel, `canonical is not a valid URL: ${canonical}`);
        url = null;
      }
      if (url) {
        if (url.origin !== SITE_ORIGIN) {
          fail(rel, `canonical host must be ${SITE_ORIGIN}, got ${canonical}`);
        }
        const expected = expectedCanonicalPath(rel);
        const actual = url.pathname === "" ? "/" : url.pathname;
        if (actual !== expected) {
          fail(rel, `canonical path ${actual} does not match ${expected}`);
        }
        if (!mapUrlPathToFile(url.pathname)) {
          fail(rel, `canonical does not resolve to a repo page: ${canonical}`);
        }
      }
    }
  }

  if (!SKIP_HREFLANG.has(rel)) {
    const langs = parseHreflang(html);
    for (const needed of ["en", "ja", "x-default"]) {
      if (!langs[needed]) fail(rel, `missing hreflang="${needed}"`);
    }
    if (langs.en && langs.ja && langs["x-default"]) {
      if (langs["x-default"] !== langs.en) {
        fail(rel, "hreflang x-default must match the English URL");
      }
      for (const [lang, href] of Object.entries(langs)) {
        let url;
        try {
          url = new URL(href);
        } catch {
          fail(rel, `hreflang ${lang} is not a valid URL: ${href}`);
          continue;
        }
        if (url.origin !== SITE_ORIGIN) {
          fail(rel, `hreflang ${lang} host must be ${SITE_ORIGIN}`);
        }
        if (!mapUrlPathToFile(url.pathname)) {
          fail(rel, `hreflang ${lang} does not resolve to a repo page: ${href}`);
        }
      }
      try {
        const enPath = new URL(langs.en).pathname;
        const jaPath = new URL(langs.ja).pathname;
        if (counterpartPath(enPath) !== jaPath && !(enPath === "/" && jaPath === "/ja/")) {
          fail(rel, `hreflang en/ja pair is inconsistent: ${langs.en} vs ${langs.ja}`);
        }
      } catch {
        // URL errors already reported above.
      }
      const canonical = canonicalHref(html);
      if (canonical) {
        const isJa = rel.startsWith("ja/") || rel === "budget-ja.html";
        const expectedSelf = isJa ? langs.ja : langs.en;
        if (canonical !== expectedSelf) {
          fail(rel, `canonical ${canonical} does not match the page language hreflang ${expectedSelf}`);
        }
      }
    }
  }

  if (!SKIP_UMAMI.has(rel) && !html.includes(UMAMI_ID)) {
    fail(rel, `missing Umami website id ${UMAMI_ID}`);
  }
}

function checkInternalLinks(rel, html, idCache) {
  const attrRe = /\b(?:href|src)\s*=\s*(?:"([^"]*)"|'([^']*)')/gi;
  for (const match of html.matchAll(attrRe)) {
    const raw = match[1] ?? match[2] ?? "";
    const resolved = resolveInternalTarget(rel, raw);
    if (!resolved) continue;
    if (resolved.error) {
      fail(rel, resolved.error);
      continue;
    }
    if (resolved.hash) {
      if (!idCache.has(resolved.file)) {
        idCache.set(resolved.file, exists(resolved.file) ? collectIds(read(resolved.file)) : new Set());
      }
      if (!idCache.get(resolved.file).has(resolved.hash)) {
        fail(rel, `missing anchor #${resolved.hash} in ${resolved.file} (from ${raw})`);
      }
    }
  }
}

function assertWellFormedXml(rel, xml) {
  const text = xml.replace(/^\uFEFF/, "");
  if (!text.trim()) {
    fail(rel, "XML file is empty");
    return false;
  }
  const stack = [];
  const tagRe = /<!--[\s\S]*?-->|<\?[\s\S]*?\?>|<!\[CDATA\[[\s\S]*?\]\]>|<\/?([A-Za-z_][\w:.-]*)\b[^>]*\/?>/g;
  let lastIndex = 0;
  let match;
  while ((match = tagRe.exec(text))) {
    const between = text.slice(lastIndex, match.index);
    if (/[<>]/.test(between)) {
      fail(rel, "XML contains stray < or > outside tags");
      return false;
    }
    lastIndex = tagRe.lastIndex;
    const raw = match[0];
    if (raw.startsWith("<!--") || raw.startsWith("<?") || raw.startsWith("<![CDATA[")) continue;
    const name = match[1];
    const closing = raw.startsWith("</");
    const selfClosing = raw.endsWith("/>");
    if (closing) {
      const open = stack.pop();
      if (open !== name) {
        fail(rel, `XML tag mismatch: expected </${open ?? "none"}>, found </${name}>`);
        return false;
      }
    } else if (!selfClosing) {
      stack.push(name);
    }
  }
  if (/[<>]/.test(text.slice(lastIndex))) {
    fail(rel, "XML contains stray < or > outside tags");
    return false;
  }
  if (stack.length) {
    fail(rel, `XML has unclosed tag <${stack[stack.length - 1]}>`);
    return false;
  }
  if (/&(?!amp;|lt;|gt;|quot;|apos;|#\d+;|#x[0-9A-Fa-f]+;)/.test(text)) {
    fail(rel, "XML contains an unescaped ampersand");
    return false;
  }
  return true;
}

function sitemapLocs(xml) {
  return [...xml.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/gi)].map((match) => decodeEntities(match[1].trim()));
}

function checkSitemap() {
  if (!exists("sitemap.xml")) return;
  const xml = read("sitemap.xml");
  if (!assertWellFormedXml("sitemap.xml", xml)) return;
  if (!/<urlset\b/i.test(xml) || !/<\/urlset>/i.test(xml)) {
    fail("sitemap.xml", "missing urlset root");
  }

  const locs = sitemapLocs(xml);
  if (!locs.length) fail("sitemap.xml", "no <loc> entries found");

  const locPaths = new Set();
  for (const loc of locs) {
    let url;
    try {
      url = new URL(loc);
    } catch {
      fail("sitemap.xml", `invalid <loc> URL: ${loc}`);
      continue;
    }
    if (url.origin !== SITE_ORIGIN) {
      fail("sitemap.xml", `<loc> host must be ${SITE_ORIGIN}: ${loc}`);
    }
    const mapped = mapUrlPathToFile(url.pathname);
    if (!mapped) {
      fail("sitemap.xml", `<loc> does not map to a repo page: ${loc}`);
    }
    locPaths.add(url.pathname === "" ? "/" : url.pathname);
  }

  for (const locPath of locPaths) {
    const pair = counterpartPath(locPath);
    const pairKey = pair === "/ja" ? "/ja/" : pair;
    if (!locPaths.has(pair) && !locPaths.has(pairKey) && !(pair === "/" && locPaths.has("/"))) {
      fail("sitemap.xml", `missing language counterpart for ${locPath} (expected ${pair})`);
    }
  }

  for (const rel of listHtmlFiles()) {
    if (SKIP_SITEMAP_MEMBERSHIP.has(rel) || SKIP_HREFLANG.has(rel)) continue;
    const expected = expectedCanonicalPath(rel);
    if (![...locPaths].some((locPath) => locPath === expected || (expected === "/ja/" && locPath === "/ja"))) {
      fail("sitemap.xml", `published page ${rel} is missing from sitemap (${expected})`);
    }
  }
}

function checkIdentifiers() {
  for (const rel of SHOP_PAGES) {
    if (!exists(rel)) continue;
    const html = read(rel);
    if (!html.includes(KLOOK_URL)) fail(rel, `missing Klook link ${KLOOK_URL}`);
    for (const price of SHOP_PRICES) {
      if (!html.includes(price)) fail(rel, `missing approved Becoming 2027 price ${price}`);
    }
    for (const eventName of SHOP_EVENTS) {
      if (!html.includes(eventName)) fail(rel, `missing Umami event ${eventName}`);
    }
  }

  for (const rel of TRAVELPAYOUTS_PAGES) {
    if (!exists(rel)) {
      fail(rel, "expected Travelpayouts page is missing");
      continue;
    }
    if (!read(rel).includes(TRAVELPAYOUTS_MARKER)) {
      fail(rel, `missing Travelpayouts marker ${TRAVELPAYOUTS_MARKER}`);
    }
  }
}

function publishedTextFiles() {
  const files = [];
  for (const name of fs.readdirSync(ROOT)) {
    if (name === "WEBSITE_AUDIT.md") continue;
    if (/\.(html|xml|txt)$/i.test(name)) files.push(name);
  }
  const jaDir = path.join(ROOT, "ja");
  if (fs.existsSync(jaDir)) {
    for (const name of fs.readdirSync(jaDir)) {
      if (/\.(html|xml|txt)$/i.test(name)) files.push(`ja/${name}`);
    }
  }
  return files;
}

function checkLegacyHost() {
  for (const rel of publishedTextFiles()) {
    if (read(rel).includes(LEGACY_HOST)) {
      fail(rel, `contains accidental legacy host ${LEGACY_HOST}`);
    }
  }
}

function main() {
  const started = Date.now();
  checkRequiredFiles();

  const htmlFiles = listHtmlFiles();
  const idCache = new Map();
  for (const rel of htmlFiles) {
    const html = read(rel);
    idCache.set(rel, collectIds(html));
    checkHtmlStructure(rel, html);
    checkSeo(rel, html);
    checkInternalLinks(rel, html, idCache);
  }

  checkSitemap();
  checkIdentifiers();
  checkLegacyHost();

  const elapsedMs = Date.now() - started;
  if (failures.length) {
    console.error(`Site check failed with ${failures.length} issue(s) in ${elapsedMs}ms:`);
    for (const item of failures) {
      console.error(`- ${item.file}: ${item.reason}`);
    }
    process.exit(1);
  }

  console.log(
    `Site check passed: ${htmlFiles.length} HTML files, sitemap, links, SEO, and identifiers verified in ${elapsedMs}ms.`,
  );
}

main();
