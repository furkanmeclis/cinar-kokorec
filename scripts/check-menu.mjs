// Checks a menu API response against the contract in docs/menu-api.md.
// Usage: node scripts/check-menu.mjs <url or file> [baseline file]
// With a baseline, it also fails when a published product address is missing.
import { readFileSync } from "node:fs";

const [source, baseline] = process.argv.slice(2);
if (!source) {
  console.error("Usage: node scripts/check-menu.mjs <url or file> [baseline file]");
  process.exit(2);
}

async function load(from) {
  if (!/^https?:/.test(from)) return JSON.parse(readFileSync(from, "utf8"));
  const res = await fetch(from, { headers: { Accept: "application/json" } });
  if (!res.ok) throw new Error(`${from}: HTTP ${res.status}`);
  return res.json();
}

const errors = [];
const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const PATH = /^(\/(?!\/)|https:\/\/)/;
const tl = (n) =>
  new Intl.NumberFormat("tr-TR", {
    minimumFractionDigits: n % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(n) + " ₺";

function need(where, obj, keys, optional = []) {
  for (const k of keys) {
    if (typeof obj?.[k] !== "string") errors.push(`${where}.${k}: must be text`);
    else if (!obj[k].trim() && !optional.includes(k)) errors.push(`${where}.${k}: empty`);
  }
}

const menu = await load(source);
const branches = menu?.branches;
if (!branches || Array.isArray(branches) || !Object.keys(branches).length) {
  console.error("branches: must be a non-empty object keyed by branch id");
  process.exit(1);
}

const ids = new Set();
for (const [key, b] of Object.entries(branches)) {
  if (b.id !== key || !SLUG.test(key)) errors.push(`${key}.id: must be a slug equal to its key`);
  need(key, b, ["name", "shortName", "subtitle", "address", "phone", "phoneHref", "email", "heroImage", "mapUrl", "badge"]);
  need(`${key}.postalAddress`, b.postalAddress, ["street", "locality", "region", "postalCode"]);
  if (!PATH.test(b.heroImage)) errors.push(`${key}.heroImage: must be a root path or https`);
  if (!Array.isArray(b.categories) || !Array.isArray(b.items) || !b.items.length) {
    errors.push(`${key}: categories and items must be non-empty arrays`);
    continue;
  }

  const cats = new Map(b.categories.map((c) => [c.slug, c]));
  if (cats.size !== b.categories.length) errors.push(`${key}.categories: duplicate slug`);
  for (const c of b.categories) {
    need(`${key}.${c.slug}`, c, ["slug", "name", "tagline", "image"], ["tagline"]);
    const n = b.items.filter((i) => i.category === c.slug).length;
    if (c.count !== n || !n) errors.push(`${key}.${c.slug}.count: is ${c.count}, expected ${n} (above 0)`);
  }

  const slugs = new Set();
  for (const i of b.items) {
    const at = `${key}/${i.slug}`;
    need(at, i, ["id", "title", "slug", "fullName", "category", "categoryName", "priceFormatted", "description", "image"], ["description"]);
    if (!SLUG.test(i.slug)) errors.push(`${at}: invalid slug`);
    if (slugs.has(i.slug)) errors.push(`${at}: duplicate slug in branch`);
    if (ids.has(i.id)) errors.push(`${at}: duplicate id ${i.id}`);
    slugs.add(i.slug);
    ids.add(i.id);
    if (typeof i.price !== "number" || !(i.price > 0)) errors.push(`${at}.price: must be a number above 0`);
    else if (i.priceFormatted !== tl(i.price)) errors.push(`${at}.priceFormatted: "${i.priceFormatted}", expected "${tl(i.price)}"`);
    if (typeof i.isFavorite !== "boolean") errors.push(`${at}.isFavorite: must be true or false`);
    if (!PATH.test(i.image)) errors.push(`${at}.image: must be a root path or https`);
    if (cats.get(i.category)?.name !== i.categoryName) errors.push(`${at}: category does not match categories`);
  }
}

if (baseline) {
  for (const [key, b] of Object.entries((await load(baseline)).branches)) {
    for (const i of b.items) {
      const now = branches[key]?.items?.find((x) => x.slug === i.slug);
      if (!now) errors.push(`${key}/${i.slug}: published address is missing`);
      else if (now.id !== i.id) errors.push(`${key}/${i.slug}: id changed`);
    }
  }
}

if (errors.length) {
  console.error(errors.join("\n") + `\n\n${errors.length} problem(s)`);
  process.exit(1);
}
console.log(`OK: ${Object.keys(branches).length} branches, ${ids.size} products`);
