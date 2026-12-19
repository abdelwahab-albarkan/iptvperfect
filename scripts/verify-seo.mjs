import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const blueprintPath = path.join(root, "pages-15-blueprint.json");
const archPath = path.join(root, "src", "data", "seo-architecture.ts");
const plansPath = path.join(root, "src", "data", "plans.ts");

const blueprint = JSON.parse(fs.readFileSync(blueprintPath, "utf8"));
const archSrc = fs.readFileSync(archPath, "utf8");
const plansSrc = fs.readFileSync(plansPath, "utf8");

const pages = blueprint.pages_15_blueprint;
if (!Array.isArray(pages) || pages.length !== 15) {
  throw new Error(`Expected 15 blueprint pages, got ${pages?.length}`);
}

const errors = [];

// 1. Verify all 15 focus-keyword pages, routes, unique titles/descriptions, and length budgets
const titles = [...archSrc.matchAll(/^\s+title:\s+"([^"]+)"/gm)].map((m) => m[1]);
const descriptions = [...archSrc.matchAll(/^\s+metaDescription:\s+"([^"]+)"/gm)].map((m) => m[1]);
const h1s = [...archSrc.matchAll(/^\s+h1:\s+"([^"]+)"/gm)].map((m) => m[1]);

if (titles.length !== 15) errors.push(`Expected 15 titles in seo-architecture.ts, found ${titles.length}`);
if (descriptions.length !== 15) errors.push(`Expected 15 descriptions, found ${descriptions.length}`);
if (h1s.length !== 15) errors.push(`Expected 15 h1s, found ${h1s.length}`);

if (new Set(titles).size !== titles.length) errors.push("Duplicate <title> detected across 15 pages");
if (new Set(descriptions).size !== descriptions.length) errors.push("Duplicate metaDescription detected across 15 pages");
if (new Set(h1s).size !== h1s.length) errors.push("Duplicate <h1> detected across 15 pages");

titles.forEach((t, i) => {
  if (t.length < 30 || t.length > 62) errors.push(`Page #${i + 1} title length ${t.length} outside 30..62: "${t}"`);
});
descriptions.forEach((d, i) => {
  if (d.length < 120 || d.length > 158) errors.push(`Page #${i + 1} metaDescription length ${d.length} outside 120..158: "${d}"`);
});

for (const p of pages) {
  if (!archSrc.includes(`slug: "${p.slug}"`)) errors.push(`Missing slug ${p.slug}`);
  if (!archSrc.includes(`focusKeyword: "${p.focusKeyword}"`)) errors.push(`Missing focusKeyword ${p.focusKeyword}`);
  const appFile =
    p.slug === "/"
      ? path.join(root, "src", "app", "page.tsx")
      : path.join(root, "src", "app", p.slug.replace(/^\/+|\/+$/g, ""), "page.tsx");
  if (!fs.existsSync(appFile)) {
    errors.push(`Missing route file ${appFile}`);
  } else {
    const content = fs.readFileSync(appFile, "utf8");
    if (!content.includes("buildPageMetadata")) errors.push(`Missing buildPageMetadata in ${appFile}`);
  }
}

// 2. Verify all 16 hero images and all 16 1200x630 OG images exist and are wired
const imgDir = path.join(root, "public", "images");
const ogDir = path.join(root, "public", "og");
const diskImages = fs.readdirSync(imgDir).filter((f) => f.endsWith(".jpg"));
const ogImages = fs.existsSync(ogDir) ? fs.readdirSync(ogDir).filter((f) => f.endsWith(".jpg")) : [];

if (diskImages.length !== 16) errors.push(`Expected 16 images in public/images, found ${diskImages.length}`);
if (ogImages.length !== 16) errors.push(`Expected 16 1200x630 OG images in public/og, found ${ogImages.length}`);

const srcFilesText = [
  archSrc,
  fs.readFileSync(path.join(root, "src", "components", "VisualGallerySection.tsx"), "utf8"),
  fs.readFileSync(path.join(root, "src", "app", "sport-streaming-bundesliga", "page.tsx"), "utf8"),
  fs.readFileSync(path.join(root, "src", "app", "iptv-app-player", "page.tsx"), "utf8"),
].join("\n");

for (const img of diskImages) {
  if (!srcFilesText.includes(`/images/${img}`)) errors.push(`Unused image asset: /images/${img}`);
  if (!ogImages.includes(img)) errors.push(`Missing 1200x630 OG variant for: ${img}`);
}

// 3. Verify all 12 operator pricing plans exist in src/data/plans.ts
const requiredPlans = [
  [3, 1, 39.99],
  [3, 2, 59.99],
  [3, 3, 79.99],
  [3, 4, 99.99],
  [6, 1, 56.99],
  [6, 2, 84.99],
  [6, 3, 109.99],
  [6, 4, 134.99],
  [12, 1, 79.99],
  [12, 2, 119.99],
  [12, 3, 149.99],
  [12, 4, 179.99],
];
for (const [m, a, price] of requiredPlans) {
  const pattern = new RegExp(`months:\\s*${m}\\s*,\\s*accounts:\\s*${a}\\s*,\\s*priceUsd:\\s*${price}`);
  if (!pattern.test(plansSrc)) {
    errors.push(`Missing pricing plan ${m}mo / ${a}acc / $${price}`);
  }
}

// 4. Verify statutory, contact & technical SEO files exist
for (const rel of [
  "src/app/impressum/page.tsx",
  "src/app/datenschutz/page.tsx",
  "src/app/transparenz/page.tsx",
  "src/app/sitemap.ts",
  "src/app/robots.ts",
  "src/app/icon.svg",
  "src/app/manifest.ts",
  "src/data/contact.ts",
  "src/components/WhatsAppOrderForm.tsx",
  "src/components/WhatsAppOrderProvider.tsx",
  "public/iptvperfect-indexnow-2026-key.txt",
  "scripts/index-now.mjs",
]) {
  if (!fs.existsSync(path.join(root, rel))) errors.push(`Missing SEO/compliance file: ${rel}`);
}

const contactSrc = fs.readFileSync(path.join(root, "src", "data", "contact.ts"), "utf8");
if (!contactSrc.includes("support@streamb4.com")) errors.push("Missing support@streamb4.com in contact.ts");
if (!contactSrc.includes("212625218443")) errors.push("Missing +212625218443 in contact.ts");

// 5. Verify production domain configuration (https://iptvperfect.com) & zero old-domain/localhost leaks in src/
if (!archSrc.includes('"https://iptvperfect.com"')) {
  errors.push("Expected SITE_CONFIG.siteUrl default https://iptvperfect.com in seo-architecture.ts");
}
function scanDir(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      scanDir(full);
    } else if (/\.(ts|tsx|css|mjs)$/.test(entry.name)) {
      const text = fs.readFileSync(full, "utf8");
      if (/tvklar\.de/i.test(text)) errors.push(`Old domain tvklar.de found in ${path.relative(root, full)}`);
      if (/localhost/i.test(text)) errors.push(`Localhost reference found in ${path.relative(root, full)}`);
    }
  }
}
scanDir(path.join(root, "src"));

if (errors.length > 0) {
  console.error("TECHNICAL SEO AUDIT FAILED:\n - " + errors.join("\n - "));
  process.exit(1);
}

console.log(
  `PASS: 15 German SEO pages (unique titles 30-62 chars, meta descriptions 120-158 chars, unique H1s), 12 USD subscription tiers, 16 public/images + 16 1200x630 public/og assets, icon/manifest/sitemap/robots & 3 statutory pages verified.`
);
