// Gagal jika identitas instance contoh (Toko Roti Rapi) bocor ke kode aplikasi.
// File contoh di config/examples dan dokumentasi instance sengaja tidak dipindai.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const roots = ["app", "components", "lib", "prisma"];
const forbidden = [/Toko Roti Rapi/i, /Kauman/i, /rotirapi/i, /sejak 1958/i];
const allow = [/config\/examples/, /node_modules/, /\.next/];
const hits = [];

function walk(dir) {
  for (const entry of readdirSync(dir)) {
    const path = join(dir, entry);
    if (allow.some((pattern) => pattern.test(path))) continue;
    if (statSync(path).isDirectory()) walk(path);
    else if (/\.(ts|tsx|js|mjs|prisma)$/.test(path)) {
      const text = readFileSync(path, "utf8");
      for (const pattern of forbidden) {
        if (pattern.test(text)) hits.push(`${path}: ${pattern}`);
      }
    }
  }
}

for (const root of roots) walk(root);
if (hits.length > 0) {
  console.error(hits.join("\n"));
  process.exit(1);
}
console.log("No brand leaks found.");
