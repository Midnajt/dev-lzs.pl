import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const photo = path.join(root, "client/assets/legacy/slider/spala-2021-lekka.jpg");
const logo = path.join(root, "logos/logo-lzs.png");
const out = path.join(root, "client/public/assets/images/og-image.jpg");

const W = 1200;
const H = 630;

const bg = await sharp(photo)
  .resize(W, H, { fit: "cover", position: "centre" })
  .modulate({ brightness: 0.72, saturation: 0.9 })
  .toBuffer();

const logoBuf = await sharp(logo).resize({ width: 220, height: 220, fit: "inside" }).png().toBuffer();

const overlay = Buffer.from(`<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#102C23" stop-opacity="0.55"/>
      <stop offset="100%" stop-color="#006D36" stop-opacity="0.72"/>
    </linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#g)"/>
  <text x="80" y="470" font-family="Arial, Helvetica, sans-serif" font-size="54" font-weight="700" fill="#F3F5F1">Krajowe Zrzeszenie LZS</text>
  <text x="80" y="530" font-family="Arial, Helvetica, sans-serif" font-size="28" fill="#C5F34D">Sport na wsi od 1946</text>
</svg>`);

await sharp(bg)
  .composite([
    { input: overlay, top: 0, left: 0 },
    { input: logoBuf, top: 72, left: 80 },
  ])
  .jpeg({ quality: 86, mozjpeg: true })
  .toFile(out);

const info = await sharp(out).metadata();
console.log(`wrote ${out} ${info.width}x${info.height} (${fs.statSync(out).size} bytes)`);
