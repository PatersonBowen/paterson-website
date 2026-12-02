// node --test scripts/jobs-sync.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import crypto from "node:crypto";
import { spawnSync } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";
import { checkRole, siteJobs, loadRegister, toSiteJob } from "./jobs-register.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const SYNC = path.join(here, "jobs-sync.mjs");
const REAL = path.join(here, "..", "content", "jobs", "roles.json");
const EST = "commercial-estimator-retail-hospitality-long-island";
const AE = "assistant-estimator-architectural-millwork-new-jersey";
const SUP = "superintendent-retail-hospitality-fit-out-nyc";
const MIA = "project-manager-luxury-residential-miami";

// A private file shaped like the real one, with made-up client details.
const PRIVATE = {
  roles: [
    { slug: EST, ads: [{ board: "indeed", id: "ac3349e849af", title: "Commercial Estimator | LI", url: "https://www.indeed.com/job/x" }], spottJobId: "sp-1", spottJobName: "Estimators", client: "Acme Builders" },
    { slug: AE, ads: [{ board: "indeed", id: "f6fa3776545a", title: "Assistant Estimator | NJ" }], spottJobId: null, client: null },
    { slug: SUP, ads: [{ board: "indeed", id: "1e6c48c5e37f", title: "Superintendent | NYC" }] },
    { slug: MIA, ads: [{ board: "linkedin", id: "4494544934", title: "PM | Miami" }] },
  ],
};
const allOpen = {
  indeed: { checked: true, ads: [{ id: "ac3349e849af" }, { id: "f6fa3776545a" }, { id: "1e6c48c5e37f" }] },
  linkedin: { checked: true, ads: [{ id: "4494544934" }] },
};

function tmp() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "jobs-sync-"));
  const reg = path.join(dir, "roles.json");
  const priv = path.join(dir, "private.json");
  const key = path.join(dir, "refs.key");
  // Start from the real website text, but with nothing posted and publish off.
  const start = JSON.parse(fs.readFileSync(REAL, "utf8"));
  start.publish = false;
  for (const r of start.roles) { r.live = false; delete r.postedOn; delete r.removedOn; }
  fs.writeFileSync(reg, JSON.stringify(start));
  fs.writeFileSync(priv, JSON.stringify(PRIVATE));
  fs.writeFileSync(key, crypto.randomBytes(32).toString("base64"));
  return { dir, reg, priv, key, refs: path.join(dir, "job-refs.js") };
}
function ads(dir, boards) {
  const f = path.join(dir, "ads-" + Math.random().toString(36).slice(2) + ".json");
  fs.writeFileSync(f, JSON.stringify({ checkedAt: "2026-12-02T15:00:00+04:00", boards }));
  return f;
}
function sync(t, boards, extra = []) {
  const r = spawnSync(process.execPath, [SYNC, "--register", t.reg, "--private", t.priv, "--ads", ads(t.dir, boards), "--today", "2026-12-02", "--write", "--key", t.key, "--refs-out", t.refs, ...extra], { encoding: "utf8" });
  return { code: r.status, out: r.stdout + r.stderr, reg: JSON.parse(fs.readFileSync(t.reg, "utf8")), priv: JSON.parse(fs.readFileSync(t.priv, "utf8")) };
}
const role = (r, slug) => r.roles.find((x) => x.slug === slug);

test("committed register: nothing internal in it", () => {
  const reg = loadRegister(REAL);
  const raw = fs.readFileSync(REAL, "utf8");
  assert.doesNotMatch(raw, /indeed\.com|linkedin\.com|spott|"ads"|"client"/i);
});

test("open ads only PROPOSE a post; nothing goes live without --approve", () => {
  const t = tmp();
  const r = sync(t, allOpen);
  assert.equal(r.code, 0);
  for (const x of r.reg.roles) assert.notEqual(x.live, true, x.slug);
  assert.match(r.out, new RegExp(`ASK NELSON: POST ${EST}`));
  assert.match(r.out, new RegExp(`ASK NELSON: POST ${MIA}`));
  assert.equal(r.priv.roles[0].ads[0].open, true); // ad state is still recorded privately
});

test("approved post: only roles with complete, clean text go on", () => {
  const t = tmp();
  const reg = JSON.parse(fs.readFileSync(t.reg, "utf8"));
  role(reg, SUP).copy.description = []; // an unfinished role
  fs.writeFileSync(t.reg, JSON.stringify(reg));
  const r = sync(t, allOpen, ["--approve", `${EST},${AE},${SUP}`]);
  assert.equal(r.code, 10);
  assert.equal(role(r.reg, EST).live, true);
  assert.equal(role(r.reg, AE).live, true);
  assert.notEqual(role(r.reg, SUP).live, true);
  assert.match(r.out, new RegExp(`NOT POSTED \\(approved, but the text fails checks\\): ${SUP}`));
  r.reg.publish = true;
  assert.deepEqual(siteJobs(r.reg).map((j) => j.slug).sort(), [AE, EST].sort());
});

test("a closed ad proposes removal; it only comes off when approved", () => {
  const t = tmp();
  sync(t, allOpen, ["--approve", `${EST},${AE}`]);
  const less = JSON.parse(JSON.stringify(allOpen));
  less.indeed.ads = less.indeed.ads.filter((a) => a.id !== "ac3349e849af");
  const ask = sync(t, less);
  assert.match(ask.out, new RegExp(`ASK NELSON: REMOVE ${EST}`));
  assert.equal(role(ask.reg, EST).live, true);
  const done = sync(t, less, ["--approve", EST]);
  assert.equal(done.code, 10);
  assert.equal(role(done.reg, EST).live, false);
  assert.equal(role(done.reg, EST).removedOn, "2026-12-02");
  assert.equal(sync(t, less).code, 0);
});

test("a board that could not be read proposes nothing", () => {
  const t = tmp();
  sync(t, allOpen, ["--approve", `${EST},${AE}`]);
  const r = sync(t, { indeed: { checked: false, note: "Cloudflare check" }, linkedin: allOpen.linkedin });
  assert.doesNotMatch(r.out, /REMOVE/);
  assert.match(r.out, /NOT CHECKED: indeed \(Cloudflare check\)/);
});

test("an open ad with no role is reported as NEW", () => {
  const t = tmp();
  const more = JSON.parse(JSON.stringify(allOpen));
  more.linkedin.ads.push({ id: "4499999999", title: "Estimator | Something | NYC" });
  assert.match(sync(t, more).out, /NEW AD, no role yet: linkedin:4499999999 "Estimator \| Something \| NYC"/);
});

test("the encrypted ad map decrypts to the private links, and the email lines name the internal ad", async () => {
  const t = tmp();
  sync(t, allOpen);
  const src = fs.readFileSync(t.refs, "utf8");
  assert.doesNotMatch(src, /Acme|indeed\.com|Estimators/); // nothing readable
  // Re-running with no change leaves the file byte-identical (no noise commits).
  sync(t, allOpen);
  assert.equal(fs.readFileSync(t.refs, "utf8"), src);
  // The email lookup, with the key as Vercel would provide it.
  const lib = path.join(t.dir, "lib");
  fs.mkdirSync(lib);
  fs.copyFileSync(path.join(here, "..", "api", "_lib", "job-ref-lookup.js"), path.join(lib, "job-ref-lookup.js"));
  fs.copyFileSync(t.refs, path.join(lib, "job-refs.js"));
  fs.writeFileSync(path.join(t.dir, "package.json"), '{"type":"module"}');
  process.env.JOB_REFS_KEY = fs.readFileSync(t.key, "utf8").trim();
  const { internalAdFor, slugFrom } = await import(pathToFileURL(path.join(lib, "job-ref-lookup.js")).href);
  assert.equal(slugFrom({}, `https://patersoncompany.com/jobs/${EST}`), EST);
  assert.equal(slugFrom({ roleSlug: AE }, ""), AE);
  assert.equal(slugFrom({ roleSlug: "../x" }, ""), null);
  const info = await internalAdFor(EST);
  assert.match(info.lines.join("\n"), /Spott job: Estimators - Acme Builders https:\/\/app\.spott\.io\/jobs\/sp-1/);
  assert.match(info.lines.join("\n"), /Indeed ad: Commercial Estimator \| LI https:\/\/www\.indeed\.com\/job\/x/);
  assert.equal(info.subjectTag, " [Indeed: Commercial Estimator | LI]");
  assert.match((await internalAdFor("senior-project-executive-nyc-highrise")).lines[0], /none recorded/);
});

test("identifying-information checks catch names, notes, contacts and web addresses", () => {
  const good = JSON.parse(JSON.stringify(role(loadRegister(REAL), EST)));
  assert.deepEqual(checkRole(good, ["Acme Builders"]).errors, []);
  const add = (field, text) => {
    const r = JSON.parse(JSON.stringify(good));
    if (Array.isArray(r.copy[field])) r.copy[field].push(text);
    else r.copy[field] += text;
    return checkRole(r, ["Acme Builders", "acme-usa.com"]).errors.join(" | ");
  };
  assert.match(add("requirements", "Must drive their own car - from Russ"), /from <name>/);
  assert.match(add("fullDescription", " Working for Acme Builders."), /names a client/);
  assert.match(add("fullDescription", " See acme-usa.com."), /web address|names a client/);
  assert.match(add("fullDescription", " Reporting to the owner, Mr Delisi."), /unrecognised name.*Delisi/);
  assert.match(add("summary", " Projects for Nike and Equinox."), /unrecognised name.*Nike.*Equinox/);
  assert.match(add("location", ", 1 Franklin Avenue"), /unrecognised name.*Franklin/);
  assert.match(add("summary", " Call 516 810 1234 or mail jo@x.com."), /phone/);
  // The public job shape is a fixed list of fields; internal keys never pass through.
  const leaky = JSON.parse(JSON.stringify(good));
  leaky.spottJobId = "x";
  leaky.copy.client = "Acme";
  const out = JSON.stringify(toSiteJob(leaky));
  assert.doesNotMatch(out, /Acme|spott/i);
  assert.equal(toSiteJob(leaky).company, "Confidential");
});

function spottFile(t, jobs, checked = true) {
  const f = path.join(t.dir, "spott-" + Math.random().toString(36).slice(2) + ".json");
  fs.writeFileSync(f, JSON.stringify(checked ? { checkedAt: "2026-12-02", checked: true, jobs } : { checked: false, note: "Spott not reachable" }));
  return f;
}

test("Spott: an open/interviewing job keeps its role live after the ad closes; Lost proposes removal", () => {
  const t = tmp();
  sync(t, allOpen, ["--approve", EST, "--spott", spottFile(t, [{ id: "sp-1", stage: "Interviewing" }])]);
  const noAd = JSON.parse(JSON.stringify(allOpen));
  noAd.indeed.ads = noAd.indeed.ads.filter((a) => a.id !== "ac3349e849af");
  const still = sync(t, noAd, ["--spott", spottFile(t, [{ id: "sp-1", stage: "Offers" }])]);
  assert.doesNotMatch(still.out, new RegExp(`REMOVE ${EST}`));
  assert.equal(role(still.reg, EST).live, true);
  const lost = sync(t, noAd, ["--spott", spottFile(t, [{ id: "sp-1", stage: "Lost" }])]);
  assert.match(lost.out, new RegExp(`ASK NELSON: REMOVE ${EST} .*Spott job Lost`));
  assert.equal(role(lost.reg, EST).live, true); // still needs Nelson's yes
  const unread = sync(t, noAd, ["--spott", spottFile(t, [], false)]);
  assert.match(unread.out, /NOT CHECKED: spott/);
});

test("Spott: a live-stage job with no role is reported, thin ones marked", () => {
  const t = tmp();
  const r = sync(t, allOpen, ["--spott", spottFile(t, [
    { id: "sp-9", name: "Estimator", stage: "open", descLength: 3000 },
    { id: "sp-8", name: "Superintendent", stage: "Interviewing", descLength: 20 },
    { id: "sp-7", name: "PM", stage: "closed", descLength: 3000 },
  ])]);
  assert.match(r.out, /NEW SPOTT JOB, no role yet: sp-9 "Estimator" \(open\)/);
  assert.match(r.out, /NEW SPOTT JOB, no role yet: sp-8 "Superintendent" \(Interviewing, description too thin for a page\)/);
  assert.doesNotMatch(r.out, /sp-7/);
});
