// Publishes the Market Watch images at web sizes. The originals in content/market-watch/images/ are never changed.
//
//   public/market-watch/images/<name>         at most 1200px wide (sharp enough for the article column on 2x screens)
//   public/market-watch/images/thumbs/<name>  360px wide, for the small pictures on list cards
//
// If the sharp library cannot load, or one image cannot be processed, the original is copied instead,
// so a build never fails or loses a picture because of image resizing.

import fs from "node:fs";
import path from "node:path";

const FULL_WIDTH = 1200;
const THUMB_WIDTH = 360;

export async function publishImages(srcDir, outDir) {
  const thumbDir = path.join(outDir, "thumbs");
  fs.mkdirSync(thumbDir, { recursive: true });

  let sharp = null;
  try {
    sharp = (await import("sharp")).default;
  } catch (e) {
    console.warn("Images: sharp is not available, publishing the originals. " + e.message);
  }

  let before = 0;
  let after = 0;
  let count = 0;
  for (const f of fs.readdirSync(srcDir)) {
    const src = path.join(srcDir, f);
    const full = path.join(outDir, f);
    const thumb = path.join(thumbDir, f);
    const original = fs.readFileSync(src);
    let fullBuf = original;
    let thumbBuf = original;
    const ext = path.extname(f).toLowerCase();
    if (sharp && (ext === ".jpg" || ext === ".jpeg")) {
      try {
        const resize = (width, quality) =>
          sharp(original).rotate().resize({ width, withoutEnlargement: true }).jpeg({ quality, mozjpeg: true }).toBuffer();
        const smaller = await resize(FULL_WIDTH, 82);
        if (smaller.length < original.length) fullBuf = smaller;
        thumbBuf = await resize(THUMB_WIDTH, 76);
      } catch (e) {
        console.warn(`Images: ${f} published as the original (${e.message})`);
      }
    }
    fs.writeFileSync(full, fullBuf);
    fs.writeFileSync(thumb, thumbBuf);
    before += original.length;
    after += fullBuf.length;
    count++;
  }
  const mb = (n) => (n / 1048576).toFixed(1);
  console.log(`Images: ${count} published, ${mb(before)} MB of originals -> ${mb(after)} MB`);
}
