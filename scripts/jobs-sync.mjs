// Keeps the real roles in step with Paterson's own live ads on Indeed and LinkedIn, with Nelson's approval.
//
//   node scripts/jobs-sync.mjs --ads <live-ads.json> --private <roles-private.json> --clients <names.txt>
//        [--write] [--approve <slug>[,<slug>...]] [--key <refs.key>]
//   node scripts/jobs-sync.mjs --check --clients <names.txt>         (check the website copy only)
//
// Files:
//   content/jobs/roles.json (this repo, PUBLIC): website text + whether each role is on the site.
//   <roles-private.json> (Applicant Agent folder, PRIVATE): per slug, its Indeed/LinkedIn ads (id, title,
//     link, open/closed), the Spott job and the client. Never copied into the repo.
//   <live-ads.json>: written by the weekday applicant run from the two posted-jobs lists:
//     { "checkedAt": "...", "boards": { "indeed": { "checked": true, "ads": [ { "id": "...", "title": "...", "url": "..." } ] },
//                                       "linkedin": { "checked": false, "note": "security check shown" } } }
//     A board with "checked": false changes nothing (a failed read can never take a role down).
//
// Rules:
//   - an ad on a checked board is open if it is in that board's list, otherwise closed (private file);
//   - a role SHOULD be on the site while any of its ads is open OR its Spott job is open / Interviewing /
//     Offers (--spott snapshot; Nelson 2 Dec 2026: no ad does not mean the job is not live), and should come
//     off when every ad is closed and the Spott job is Lost / closed;
//   - but nothing goes on or comes off without Nelson's yes: the change is printed as "ASK NELSON" and only
//     applied when its slug is passed with --approve (never on a schedule);
//   - a role can only be approved onto the site if its copy passes the checks (no client names, no
//     unrecognised names, no internal notes, no contact details, complete bullets);
//   - an open ad that belongs to no role is listed as NEW (a role has to be written, then approved);
//   - with --key, the private ad/Spott links are written ENCRYPTED to api/_lib/job-refs.js, so the
//     apply email can say which internal ad someone applied for without the public repo or site showing it.
// Without --write it only reports. Exit code: 10 the public register changed (commit + deploy), 0 otherwise.

import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";
import { loadRegister, saveRegister, checkRole, siteJobs, loadClientNames, REGISTER_FILE } from "./jobs-register.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const opt = (name) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : undefined;
};
const write = args.includes("--write");
const registerFile = opt("--register") || REGISTER_FILE;
const clientNames = loadClientNames(opt("--clients"));
const today = (opt("--today") || new Date().toISOString()).slice(0, 10);
const approve = new Set((opt("--approve") || "").split(",").map((s) => s.trim()).filter(Boolean));
const refsOut = opt("--refs-out") || path.join(root, "api", "_lib", "job-refs.js");

function fail(msg) {
  console.error("jobs-sync: " + msg);
  process.exit(1);
}
const adKey = (board, id) => `${String(board).toLowerCase()}:${String(id)}`;
// Spott job stages that count as a live role (Nelson, 2 Dec 2026: "open or people are interviewing etc").
const LIVE_STAGES = new Set(["open", "Interviewing", "Offers"]);

const reg = loadRegister(registerFile);
const before = JSON.stringify(reg);
const lines = [];
let priv = null;
let privFile = null;

if (!args.includes("--check")) {
  const adsFile = opt("--ads");
  privFile = opt("--private");
  if (!adsFile || !privFile) fail("give --ads <live-ads.json> and --private <roles-private.json>, or --check");
  let snap;
  try {
    snap = JSON.parse(fs.readFileSync(adsFile, "utf8"));
    priv = JSON.parse(fs.readFileSync(privFile, "utf8"));
  } catch (e) {
    fail(e.message);
  }
  const boards = snap.boards || {};
  if (!Object.keys(boards).length) fail("the live-ads file lists no boards");

  const open = new Map();
  const checked = new Set();
  for (const [board, b] of Object.entries(boards)) {
    if (b && b.checked === true) {
      if (!Array.isArray(b.ads)) fail(`board ${board} is checked but has no "ads" list`);
      checked.add(board.toLowerCase());
      for (const ad of b.ads) open.set(adKey(board, ad.id), ad);
    } else {
      lines.push(`NOT CHECKED: ${board}${b && b.note ? " (" + b.note + ")" : ""}; its ads keep their last state`);
    }
  }

  // Spott job stages (optional --spott <spott-jobs.json>, read-only snapshot from Spott):
  //   { "checkedAt": "...", "checked": true, "jobs": [ { "id": "...", "name": "...", "stage": "Interviewing", "descLength": 3200 } ] }
  // A role whose Spott job is open / Interviewing / Offers stays live even with no open ad (Nelson, 2 Dec 2026).
  const spottFile = opt("--spott");
  let spott = null;
  if (spottFile) {
    try {
      const s = JSON.parse(fs.readFileSync(spottFile, "utf8"));
      if (s.checked === true && Array.isArray(s.jobs)) spott = new Map(s.jobs.map((j) => [String(j.id), j]));
      else lines.push(`NOT CHECKED: spott${s.note ? " (" + s.note + ")" : ""}; Spott-linked roles keep their last state`);
    } catch (e) {
      fail(`cannot read ${spottFile}: ${e.message}`);
    }
  }

  const bySlug = new Map(reg.roles.map((r) => [r.slug, r]));
  const known = new Set();
  const knownSpott = new Set(priv.roles.map((p) => p.spottJobId).filter(Boolean));
  for (const p of priv.roles) {
    if (p.spottJobId && spott) {
      const j = spott.get(String(p.spottJobId));
      const stage = j ? j.stage : "not found";
      if (stage !== p.spottStage) {
        p.spottStage = stage;
        p.spottStageSeen = today;
      }
    }
    for (const ad of p.ads || []) {
      const k = adKey(ad.board, ad.id);
      known.add(k);
      if (!checked.has(String(ad.board).toLowerCase())) continue;
      if (open.has(k)) {
        const seen = open.get(k);
        if (ad.open !== true) ad.openedSeen = today;
        ad.open = true;
        ad.lastSeenOpen = today;
        if (seen.title && seen.title !== ad.title) {
          lines.push(`AD RETITLED: ${p.slug} ${k} "${ad.title}" -> "${seen.title}" (check the website text still matches)`);
          ad.title = seen.title;
        }
      } else if (ad.open !== false) {
        ad.open = false;
        ad.closedOn = today;
      }
    }
    const role = bySlug.get(p.slug);
    if (!role) {
      lines.push(`PRIVATE ENTRY WITHOUT WEBSITE TEXT: ${p.slug}`);
      continue;
    }
    // Nelson ruled this role stays off (e.g. a duplicate of an advertised job): never ask to post it.
    if (p.excluded && role.live !== true) continue;
    const adOpen = (p.ads || []).some((a) => a.open === true);
    const spottLive = LIVE_STAGES.has(String(p.spottStage || ""));
    const shouldBeLive = adOpen || spottLive;
    if (shouldBeLive === (role.live === true)) continue;
    const why = [
      ...(p.ads || []).map((a) => `${a.board} ad ${a.open ? "open" : "closed"} "${a.title}"`),
      ...(p.spottJobId ? [`Spott job ${p.spottStage || "stage unknown"}${p.spottJobName ? ' "' + p.spottJobName + '"' : ""}`] : []),
    ].join("; ");
    // A role whose text fails the checks (e.g. no salary range) cannot go on the site, so do not ask to post it;
    // it is listed under the checks below instead.
    if (shouldBeLive && !approve.has(p.slug) && checkRole(role, clientNames).errors.length) continue;
    if (!approve.has(p.slug)) {
      lines.push(`ASK NELSON: ${shouldBeLive ? "POST" : "REMOVE"} ${p.slug} (${why})`);
      continue;
    }
    if (shouldBeLive) {
      const { errors } = checkRole(role, clientNames);
      if (errors.length) {
        lines.push(`NOT POSTED (approved, but the text fails checks): ${p.slug}`);
        continue;
      }
      role.live = true;
      role.postedOn = today;
      role.removedOn = null;
      lines.push(`POSTED (approved): ${p.slug}`);
    } else {
      role.live = false;
      role.removedOn = today;
      lines.push(`REMOVED (approved): ${p.slug}`);
    }
  }
  for (const slug of approve) if (!priv.roles.some((p) => p.slug === slug)) lines.push(`--approve ${slug}: no such role`);
  for (const [k, ad] of open) {
    if (!known.has(k)) lines.push(`NEW AD, no role yet: ${k} "${ad.title || ""}"${ad.url ? " " + ad.url : ""}`);
  }
  if (spott) {
    for (const j of spott.values()) {
      // spottSkipped[id] = the description length when it was judged too thin; a changed description is reported again.
      const skipped = (priv.spottSkipped || {})[j.id];
      if (!LIVE_STAGES.has(String(j.stage)) || knownSpott.has(String(j.id)) || (skipped !== undefined && skipped === j.descLength)) continue;
      const thin = typeof j.descLength === "number" && j.descLength < 1400;
      lines.push(`NEW SPOTT JOB, no role yet: ${j.id} "${j.name || ""}" (${j.stage}${thin ? ", description too thin for a page" : ""})`);
    }
  }
  priv.lastSync = { at: snap.checkedAt || today, boards: [...checked] };
}

let blocked = 0;
for (const role of reg.roles) {
  const { errors, warnings } = checkRole(role, clientNames);
  if (errors.length) blocked++;
  if (errors.length || warnings.length) {
    lines.push(`${role.live ? "ON-SITE ROLE" : "role"} ${role.slug}:`);
    for (const e of errors) lines.push(`   BLOCKED  ${e}`);
    for (const w of warnings) lines.push(`   flag     ${w}`);
  }
}

const shown = siteJobs(reg, clientNames);
const live = reg.roles.filter((r) => r.live).length;
lines.push(
  reg.publish === true
    ? `Website: ${shown.length} real role(s) shown` + (shown.length ? "" : " -> none pass, so the site falls back to the 20 sample roles")
    : `Website: publish is OFF, the site keeps the 20 sample roles (${live} role(s) approved, ${reg.roles.length - blocked} with complete text)`
);
if (!clientNames.length) lines.push("WARNING: no client-name list given (--clients); client names were not checked");
console.log(lines.join("\n"));

// Encrypted slug -> internal ad map for the apply email (api/_lib/job-refs.js).
function writeRefs(keyFile) {
  const key = Buffer.from(fs.readFileSync(keyFile, "utf8").trim(), "base64");
  if (key.length !== 32) fail(`${keyFile} must hold a base64 32-byte key`);
  const map = {};
  for (const p of priv.roles) {
    const role = reg.roles.find((r) => r.slug === p.slug);
    map[p.slug] = {
      title: role ? role.copy.title : "",
      ads: (p.ads || []).map((a) => ({ board: a.board, title: a.title, url: a.url })),
      spottJobId: p.spottJobId || null,
      spottJobName: p.spottJobName || null,
      client: p.client || null,
    };
  }
  const plain = JSON.stringify(map);
  const old = fs.existsSync(refsOut) ? fs.readFileSync(refsOut, "utf8") : "";
  const digest = crypto.createHash("sha256").update(plain).update(key).digest("hex").slice(0, 16);
  if (old.includes(`digest: "${digest}"`)) return false; // unchanged; keep the file byte-identical
  const iv = crypto.randomBytes(12);
  const c = crypto.createCipheriv("aes-256-gcm", key, iv);
  const data = Buffer.concat([c.update(plain, "utf8"), c.final()]);
  const body =
    `// GENERATED by scripts/jobs-sync.mjs --key. Encrypted (AES-256-GCM, key in the JOB_REFS_KEY env var):\n` +
    `// which internal ad (Indeed / LinkedIn / Spott job) each website role belongs to, for the apply email.\n` +
    `// The repo is public, so this must never be stored in plain text. Do not edit by hand.\n` +
    `export const JOB_REFS = { v: 1, digest: "${digest}", iv: "${iv.toString("base64")}", tag: "${c.getAuthTag().toString("base64")}", data: "${data.toString("base64")}" };\n`;
  fs.writeFileSync(refsOut, body);
  return true;
}

const changed = JSON.stringify(reg) !== before;
if (write) {
  if (changed) saveRegister(reg, registerFile);
  if (priv) fs.writeFileSync(privFile, JSON.stringify(priv, null, 2) + "\n");
  if (priv && opt("--key") && writeRefs(opt("--key"))) console.log(`Encrypted ad references updated: ${refsOut}`);
  if (changed) console.log(`Register updated: ${registerFile}`);
} else if (changed) {
  console.log("(dry run: nothing written; add --write)");
}
process.exit(changed ? 10 : 0);
