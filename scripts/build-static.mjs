import { cp, mkdir, readdir, readFile, rm, stat } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const checkOnly = process.argv.includes("--check-only");

const requiredPages = [
  "index.html",
  "contact.html",
  "projects.html",
  "ams.html",
  "support.html",
  "digitrak.html",
  "business-card.html",
  "hoc-card.html",
];

const requiredRootFiles = ["styles.css", "script.js"];
const externalSchemes = /^(https?:|mailto:|tel:|data:|javascript:)/i;
const htmlAttrPattern = /\b(?:href|src)=["']([^"']+)["']/gi;
const cssUrlPattern = /url\((?:"([^"]+)"|'([^']+)'|([^'")]+))\)/gi;

const errors = [];

function normalizeLocalTarget(rawTarget, fromFile) {
  const target = rawTarget.trim();

  if (!target || externalSchemes.test(target)) {
    return null;
  }

  if (target.startsWith("#")) {
    return {
      file: fromFile,
      anchor: target.slice(1),
      display: `${fromFile}${target}`,
    };
  }

  const [withoutHash, anchor] = target.split("#");
  const [withoutQuery] = withoutHash.split("?");
  const relativeTarget = withoutQuery.startsWith("/")
    ? withoutQuery.slice(1)
    : withoutQuery;

  if (!relativeTarget) {
    return null;
  }

  return {
    file: path.normalize(path.join(path.dirname(fromFile), decodeURI(relativeTarget))),
    anchor,
    display: target,
  };
}

function hasAnchor(html, anchor) {
  const escaped = anchor.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`\\b(?:id|name)=["']${escaped}["']`).test(html);
}

async function listHtmlPages() {
  const entries = await readdir(root, { withFileTypes: true });
  return entries
    .filter((entry) => entry.isFile() && entry.name.endsWith(".html"))
    .map((entry) => entry.name)
    .sort();
}

async function validateHtmlReferences(page) {
  const html = await readFile(path.join(root, page), "utf8");
  const matches = [...html.matchAll(htmlAttrPattern)];

  for (const match of matches) {
    const target = normalizeLocalTarget(match[1], page);

    if (!target) {
      continue;
    }

    const absoluteTarget = path.join(root, target.file);

    if (!existsSync(absoluteTarget)) {
      errors.push(`${page}: missing local reference "${target.display}"`);
      continue;
    }

    if (target.anchor && target.file.endsWith(".html")) {
      const targetHtml = await readFile(absoluteTarget, "utf8");

      if (!hasAnchor(targetHtml, target.anchor)) {
        errors.push(`${page}: missing anchor "#${target.anchor}" in ${target.file}`);
      }
    }
  }
}

async function validateCssReferences() {
  const css = await readFile(path.join(root, "styles.css"), "utf8");
  const matches = [...css.matchAll(cssUrlPattern)];

  for (const match of matches) {
    const rawTarget = match[1] ?? match[2] ?? match[3];
    const target = normalizeLocalTarget(rawTarget, "styles.css");

    if (!target) {
      continue;
    }

    const absoluteTarget = path.join(root, target.file);

    if (!existsSync(absoluteTarget)) {
      errors.push(`styles.css: missing local url("${rawTarget}")`);
    }
  }
}

async function validateProject() {
  for (const page of requiredPages) {
    if (!existsSync(path.join(root, page))) {
      errors.push(`Missing required page: ${page}`);
    }
  }

  for (const file of requiredRootFiles) {
    if (!existsSync(path.join(root, file))) {
      errors.push(`Missing required file: ${file}`);
    }
  }

  if (!existsSync(path.join(root, "assets"))) {
    errors.push("Missing required assets directory");
  }

  const htmlPages = await listHtmlPages();

  for (const page of htmlPages) {
    await validateHtmlReferences(page);
  }

  await validateCssReferences();

  if (errors.length > 0) {
    throw new Error(`Static validation failed:\n- ${errors.join("\n- ")}`);
  }
}

async function copyAssetsDirectory() {
  const sourceAssets = path.join(root, "assets");
  const targetAssets = path.join(dist, "assets");

  await cp(sourceAssets, targetAssets, {
    recursive: true,
    filter: (source) => path.basename(source) !== ".DS_Store",
  });
}

async function build() {
  await validateProject();

  if (checkOnly) {
    console.log("Static validation passed.");
    return;
  }

  await rm(dist, { recursive: true, force: true });
  await mkdir(dist, { recursive: true });

  const htmlPages = await listHtmlPages();

  for (const page of htmlPages) {
    await cp(path.join(root, page), path.join(dist, page));
  }

  for (const file of requiredRootFiles) {
    await cp(path.join(root, file), path.join(dist, file));
  }

  await copyAssetsDirectory();

  const pagesCount = htmlPages.length;
  const assetsStats = await stat(path.join(dist, "assets"));

  if (!assetsStats.isDirectory()) {
    throw new Error("Build output is missing dist/assets");
  }

  console.log(`Static validation passed.`);
  console.log(`Built ${pagesCount} HTML pages to dist/.`);
}

build().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
