// Looks up which internal ad (Indeed / LinkedIn ad, Spott job) a website role belongs to, for the apply
// email only. The map is stored encrypted in ./job-refs.js (the repo is public); the key is the
// JOB_REFS_KEY environment variable (Vercel project settings), never committed.

import crypto from "node:crypto";

let cache;

async function loadRefs() {
  if (cache !== undefined) return cache;
  cache = null;
  try {
    const keyB64 = process.env.JOB_REFS_KEY;
    if (!keyB64) return cache;
    const { JOB_REFS } = await import("./job-refs.js");
    const key = Buffer.from(keyB64, "base64");
    const d = crypto.createDecipheriv("aes-256-gcm", key, Buffer.from(JOB_REFS.iv, "base64"));
    d.setAuthTag(Buffer.from(JOB_REFS.tag, "base64"));
    const plain = Buffer.concat([d.update(Buffer.from(JOB_REFS.data, "base64")), d.final()]).toString("utf8");
    cache = JSON.parse(plain);
  } catch (e) {
    console.warn("job refs not available: " + e.message);
  }
  return cache;
}

// The slug of the role being applied for: sent by the form (roleSlug), or taken from the page address.
export function slugFrom(body, referer) {
  const ok = (s) => (typeof s === "string" && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(s) ? s : null);
  if (ok(body && body.roleSlug)) return body.roleSlug;
  try {
    const m = new URL(referer || "").pathname.match(/^\/jobs\/([^/]+)$/);
    return m ? ok(decodeURIComponent(m[1])) : null;
  } catch (_) {
    return null;
  }
}

// { lines: [text lines], subjectTag } describing the internal ad, or a note saying why it is missing.
export async function internalAdFor(slug) {
  if (!slug) return { lines: ["Internal ad: not known (no role address was sent)"], subjectTag: "" };
  const refs = await loadRefs();
  if (!refs) return { lines: [`Internal ad: lookup unavailable (JOB_REFS_KEY not set or wrong). Website role: /jobs/${slug}`], subjectTag: "" };
  const r = refs[slug];
  if (!r) return { lines: [`Internal ad: none recorded for website role /jobs/${slug} (sample role or not mapped)`], subjectTag: "" };
  const lines = [];
  if (r.spottJobName || r.spottJobId) {
    lines.push(`Spott job: ${[r.spottJobName, r.client].filter(Boolean).join(" - ")}${r.spottJobId ? ` https://app.spott.io/jobs/${r.spottJobId}` : ""}`);
  } else {
    lines.push("Spott job: not linked yet");
  }
  for (const a of r.ads || []) lines.push(`${a.board === "linkedin" ? "LinkedIn" : a.board === "indeed" ? "Indeed" : a.board} ad: ${a.title} ${a.url || ""}`.trim());
  lines.push(`Website role: /jobs/${slug}`);
  const first = (r.ads || [])[0];
  return { lines, subjectTag: first ? ` [${first.board === "linkedin" ? "LinkedIn" : "Indeed"}: ${first.title}]` : "" };
}
