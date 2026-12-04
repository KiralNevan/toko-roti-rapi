// Gagal jika identitas instance contoh (Toko Roti Rapi) bocor ke kode aplikasi.
// File contoh di config/examples, docs/examples, plans, assets, dan references
// sengaja tidak dipindai; lihat AGENTS.md.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");

const scannedRoots = ["app", "components", "lib", "prisma", "config"];
const scannedExtensions = /\.(ts|tsx|mts|cts|js|jsx|mjs|cjs|css|json|prisma)$/;

// Prefix relatif terhadap root repo. Tidak ada allowlist untuk kode aplikasi.
const allowedPrefixes = [
  "config/examples/",
  "docs/examples/",
  "node_modules/",
  ".next/",
];

export const forbiddenPatterns = [
  { label: "Toko Roti Rapi", pattern: /Toko Roti Rapi/i },
  {
    label: "toko roti rapi (variasi spasi/tanda hubung)",
    pattern: /toko[\s-]*roti[\s-]*rapi/i,
  },
  { label: "roti-rapi", pattern: /roti-rapi/i },
  { label: "CV. Toko Rapi", pattern: /CV\.\s*Toko Rapi/i },
  { label: "Kauman", pattern: /Kauman/i },
  { label: "rotirapi", pattern: /rotirapi/i },
  { label: "1958", pattern: /\b1958\b/ },
  { label: "nomor WhatsApp lama", pattern: /6285100604013/ },
];

export function toPosixPath(path) {
  return path.split(sep).join("/");
}

export function isAllowedPath(path) {
  const normalized = toPosixPath(path).replace(/^\.\//, "");
  return allowedPrefixes.some(
    (prefix) =>
      normalized === prefix.slice(0, -1) || normalized.startsWith(prefix),
  );
}

export function findBrandLeaks(text, file = "<text>") {
  return forbiddenPatterns
    .filter(({ pattern }) => pattern.test(text))
    .map(({ label }) => ({ file, pattern: label }));
}

function scanFile(root, path, hits) {
  const rel = toPosixPath(relative(root, path));
  if (!scannedExtensions.test(rel)) return;

  for (const hit of findBrandLeaks(readFileSync(path, "utf8"), rel)) {
    hits.push(hit);
  }
}

function walk(root, dir, hits) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    const rel = toPosixPath(relative(root, path));

    if (isAllowedPath(rel)) continue;
    if (entry.isDirectory()) walk(root, path, hits);
    else if (entry.isFile()) scanFile(root, path, hits);
  }
}

export function scanRepository(root = repoRoot) {
  const hits = [];

  for (const name of scannedRoots) {
    const path = join(root, name);
    if (existsSync(path) && statSync(path).isDirectory()) {
      walk(root, path, hits);
    }
  }

  for (const entry of readdirSync(root, { withFileTypes: true })) {
    if (!entry.isFile()) continue;
    const path = join(root, entry.name);
    if (isAllowedPath(entry.name)) continue;
    scanFile(root, path, hits);
  }

  return hits.sort((a, b) => a.file.localeCompare(b.file));
}

const invokedPath = process.argv[1] ? resolve(process.argv[1]) : "";
if (invokedPath === fileURLToPath(import.meta.url)) {
  const hits = scanRepository();
  if (hits.length > 0) {
    console.error(hits.map((hit) => `${hit.file}: ${hit.pattern}`).join("\n"));
    process.exitCode = 1;
  } else {
    console.log("No brand leaks found.");
  }
}
