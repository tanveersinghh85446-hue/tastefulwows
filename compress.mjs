import sharp from "sharp";
import fs from "fs";
import path from "path";

const src = "public/images";
const out = "compressed";
fs.mkdirSync(out, { recursive: true });

for (const f of fs.readdirSync(src)) {
  if (!/\.(jpe?g|png)$/i.test(f)) continue;
  try {
    const buf = await sharp(path.join(src, f))
      .resize({ width: 1920, withoutEnlargement: true })
      .jpeg({ quality: 78, mozjpeg: true })
      .toBuffer();
    fs.writeFileSync(path.join(out, f.replace(/\.png$/i, ".jpg")), buf);
    console.log(f, (buf.length / 1024).toFixed(0) + " KB");
  } catch (e) {
    console.log("SKIPPED", f, e.message);
  }
}
