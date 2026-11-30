// Build step: writes one page per role at public/jobs/<slug>.html, copied from the job shell (public/_job.html).
// Because only real role addresses exist as files, any other /jobs/... address now returns a true 404.
// (Previously every /jobs/... address returned 200.)
//
// The roles are the live ones from public/data/jobs.json. While there are none, the site shows the sample
// roles built into index.html, so their pages are written instead (the same rule the site itself follows).
// A new role gets its page in the same build that first reads it from Airtable.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, "public");
const shellFile = path.join(outDir, "_job.html");

function sampleSlugs() {
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  const template = JSON.parse(html.match(/<script type="__bundler\/template">([\s\S]*?)<\/script>/)[1]);
  const start = template.indexOf("const MOCK_JOBS = [");
  if (start < 0) return [];
  const block = template.slice(start, template.indexOf("\n];", start));
  return [...block.matchAll(/\bslug:\s*"([^"]+)"/g)].map((m) => m[1]);
}

let live = [];
try {
  live = (JSON.parse(fs.readFileSync(path.join(outDir, "data", "jobs.json"), "utf8")).jobs || []).map((j) => String(j.slug || j.id));
} catch (_) {
  // No live roles.
}

const slugs = live.length ? live : sampleSlugs();
const shell = fs.readFileSync(shellFile, "utf8");
fs.mkdirSync(path.join(outDir, "jobs"), { recursive: true });
let written = 0;
for (const slug of slugs) {
  // A slug that cannot be a file name would escape the folder or break the build; skip and say so.
  if (!slug || /[\\/:*?"<>|]/.test(slug) || slug === "." || slug === "..") {
    console.warn(`Job pages: "${slug}" is not a usable web address; fix the Slug in Airtable`);
    continue;
  }
  fs.writeFileSync(path.join(outDir, "jobs", `${slug}.html`), shell);
  written++;
}
fs.rmSync(shellFile);
console.log(`Job pages: ${written} written (${live.length ? "live roles" : "sample roles"})`);
