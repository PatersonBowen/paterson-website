// The real-roles register: content/jobs/roles.json (THIS REPO IS PUBLIC).
//
// It holds only what the website shows: one entry per role with its slug, whether it is on the site
// ("live") and its "copy" in the site's current role-page style (title, location, sector, summary, full
// description, "The Role" bullets, "What You'll Bring" bullets). Nothing that identifies a client, and no
// ad links or Spott IDs: those live in a private file outside the repo (see scripts/jobs-sync.mjs) and
// reach the apply-email function only encrypted (api/_lib/job-refs.js).
//
// Nothing here reaches the website while "publish" is false: the site keeps showing the 20 sample roles.
// When publish is true, every live role whose copy passes checkRole() goes into public/data/jobs.json.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
// ROLES_REGISTER points a local test build at another copy; Vercel never sets it.
export const REGISTER_FILE = process.env.ROLES_REGISTER || path.join(root, "content", "jobs", "roles.json");
export const ALLOWED_WORDS_FILE = path.join(root, "content", "jobs", "allowed-words.txt");

export function loadRegister(file = REGISTER_FILE) {
  const reg = JSON.parse(fs.readFileSync(file, "utf8"));
  if (!Array.isArray(reg.roles)) throw new Error(`${file}: "roles" must be a list`);
  return reg;
}

export function saveRegister(reg, file = REGISTER_FILE) {
  fs.writeFileSync(file, JSON.stringify(reg, null, 2) + "\n");
}

let allowed;
function allowedWords() {
  if (!allowed) {
    allowed = new Set();
    for (const line of fs.readFileSync(ALLOWED_WORDS_FILE, "utf8").split(/\r?\n/)) {
      for (const w of line.replace(/#.*/, "").split(/\s+/)) if (w) allowed.add(w.toLowerCase());
    }
  }
  return allowed;
}

// Capitalised words that are not at the start of a sentence or bullet and are not on the allowlist:
// these are what a firm, brand, person or street name looks like.
export function unknownNames(field, text, isList = false) {
  const words = allowedWords();
  const found = new Set();
  const titleCase = ["title", "location", "sector", "position", "constructionType", "market", "employmentType"].includes(field);
  for (const sentence of String(text || "").split(isList ? /\n/ : /(?<=[.!?])\s+|\n/)) {
    const tokens = sentence.match(/[A-Za-z][A-Za-z0-9&'’./-]*/g) || [];
    tokens.forEach((tok, i) => {
      const t = tok.replace(/[.'’]+$/, "");
      if (!/[A-Z]/.test(t)) return; // lower-case word
      if (i === 0 && !titleCase && !/[A-Z].*[A-Z]/.test(t)) return; // ordinary sentence start
      const parts = t.split(/[/-]/).filter(Boolean);
      if (words.has(t.toLowerCase()) || parts.every((p) => words.has(p.toLowerCase()) || !/[A-Z]/.test(p))) return;
      found.add(t);
    });
  }
  return [...found];
}

// Phrases that mark text as an internal note rather than ad copy. Spott job descriptions carry these
// (e.g. "Must drive their own car - from Russ"). A hit blocks the role until the copy is fixed.
const INTERNAL_NOTE = [
  [/\b(?:from|per|via|says|said|ask|asked)\s+[A-Z][a-z]+\s*[).]?\s*$/m, 'ends with a "from <name>" style note'],
  [/\s[-–—]\s*(?:from|per)\s+[A-Z][a-z]+/, 'contains a "- from <name>" note'],
  [/\b(?:our client|the client|client said|client wants|client is|fee|retainer|placement fee|spott|do not share|don't share|tbc|tbd|\?\?)\b/i, "contains internal/agency wording"],
  [/https?:\/\/|www\.|\b[a-z0-9-]+\.(?:com|net|org|co|io|us|nyc)\b/i, "contains a web address"],
  [/[\w.+-]+@[\w-]+\.[\w.]+/, "contains an email address"],
  [/\+?\d[\d ().-]{8,}\d/, "contains what looks like a phone number"],
];

const FIELDS = ["title", "location", "sector", "position", "constructionType", "market", "summary", "fullDescription"];
const textOf = (copy) => [...FIELDS.map((k) => copy[k]), ...(copy.description || []), ...(copy.requirements || [])].filter(Boolean).join("\n");

// Returns { errors, warnings }. Errors keep a role off the site; warnings are reported only.
// clientNames: client firm names and web domains (kept outside this repo) that must never appear.
export function checkRole(role, clientNames = []) {
  const errors = [];
  const warnings = [];
  const c = role.copy || {};
  if (!role.slug || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(role.slug)) errors.push("slug must be lower-case words joined by hyphens");
  for (const k of ["title", "sector", "summary", "fullDescription"]) if (!String(c[k] || "").trim()) errors.push(`copy.${k} is empty`);
  if (!Array.isArray(c.description) || c.description.filter(Boolean).length < 2) errors.push('"The Role" needs at least 2 bullets (copy.description) taken from the ad or Spott');
  if (!Array.isArray(c.requirements) || c.requirements.filter(Boolean).length < 2) errors.push('"What You\'ll Bring" needs at least 2 bullets (copy.requirements) taken from the ad or Spott');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(c.postedAt || ""))) errors.push("copy.postedAt must be the ad's posted date, YYYY-MM-DD");
  if (!String(c.location || "").trim()) warnings.push("no location stated (left blank on the site)");
  const hasMin = typeof c.salaryMin === "number";
  const hasMax = typeof c.salaryMax === "number";
  if (hasMin !== hasMax) errors.push("salaryMin and salaryMax must both be set or both be left out");
  else if (!hasMin) errors.push("no salary range (Nelson, 2 Dec 2026: roles without a salary range stay off the site)");
  else if (c.salaryMin > c.salaryMax) errors.push("salaryMin is above salaryMax");
  if (!String(c.position || "").trim()) warnings.push("no position (role will not appear under the Position filter)");

  const text = textOf(c);
  for (const [re, why] of INTERNAL_NOTE) if (re.test(text)) errors.push(`copy ${why}: "${(text.match(re) || [""])[0].trim()}"`);
  const lower = text.toLowerCase();
  for (const name of clientNames) {
    const n = String(name || "").trim().toLowerCase();
    if (n.length < 3) continue;
    const re = new RegExp(`(^|[^a-z0-9])${n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}([^a-z0-9]|$)`);
    if (re.test(lower)) errors.push(`copy names a client ("${name}")`);
  }
  const names = new Set();
  for (const k of FIELDS) for (const n of unknownNames(k, c[k])) names.add(n);
  for (const k of ["description", "requirements"]) for (const n of unknownNames(k, (c[k] || []).join("\n"), true)) names.add(n);
  if (names.size) errors.push(`unrecognised name(s): ${[...names].join(", ")} (remove, or add to content/jobs/allowed-words.txt if generic)`);
  return { errors, warnings };
}

// The only fields that leave this file for the public site. Deliberately a fixed list: nothing else in
// the register (or added to it later) can leak into jobs.json.
export function toSiteJob(role) {
  const c = role.copy;
  return {
    id: role.slug,
    slug: role.slug,
    title: c.title,
    company: "Confidential",
    location: c.location || "",
    market: c.market || "",
    sector: c.sector,
    employmentType: c.employmentType || "Permanent",
    position: c.position || "",
    constructionType: c.constructionType || "",
    scale: "",
    salaryMin: typeof c.salaryMin === "number" ? c.salaryMin : null,
    salaryMax: typeof c.salaryMax === "number" ? c.salaryMax : null,
    // "Posted" on the site = the day the role went onto the website (Nelson, 2 Dec 2026), not the ad/Spott date.
    postedAt: role.postedOn || c.postedAt,
    summary: c.summary,
    fullDescription: c.fullDescription,
    description: c.description.filter(Boolean),
    requirements: c.requirements.filter(Boolean),
  };
}

// The roles the site shows: nothing unless publish is on; then approved live roles whose copy passes.
export function siteJobs(reg, clientNames = []) {
  if (reg.publish !== true) return [];
  return reg.roles.filter((r) => r.live === true && checkRole(r, clientNames).errors.length === 0).map(toSiteJob);
}

// Client names and domains used by checkRole. Kept outside the repo; missing file = no names.
export function loadClientNames(file) {
  if (!file || !fs.existsSync(file)) return [];
  return fs
    .readFileSync(file, "utf8")
    .split(/\r?\n/)
    .map((s) => s.replace(/#.*/, "").trim())
    .filter(Boolean);
}
