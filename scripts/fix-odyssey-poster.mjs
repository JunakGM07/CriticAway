import sharp from "sharp";

const src = "public/posters/the-odyssey-2026-source.png";
const out = "public/posters/the-odyssey-2026.jpg";

const meta = await sharp(src).metadata();
const width = meta.width ?? 691;
const height = meta.height ?? 1024;

// Soft patch only behind the title words (not a full black strip)
const bandY = Math.round(height * 0.69);
const bandH = Math.round(height * 0.07);
const fontSize = Math.round(width * 0.078);
const fill = "#6AA8F5";

const letters = [..."THE ODYSSEY"];
// Force visible air between every glyph, especially T -> H
const step = Math.round(fontSize * 0.78);
const spaceStep = Math.round(fontSize * 0.42);
const totalW =
  letters.reduce((sum, ch) => sum + (ch === " " ? spaceStep : step), 0);
let x = Math.round((width - totalW) / 2);
const y = bandY + Math.round(bandH * 0.78);

let nodes = "";
for (const ch of letters) {
  if (ch !== " ") {
    nodes += `<text x="${x}" y="${y}" font-family="Segoe UI, Arial, sans-serif" font-size="${fontSize}" font-weight="700" fill="${fill}">${ch}</text>`;
    x += step;
  } else {
    x += spaceStep;
  }
}

const padX = Math.round(width * 0.06);
const overlay = Buffer.from(`<?xml version="1.0" encoding="UTF-8"?>
<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#100c0a" stop-opacity="0.2"/>
      <stop offset="40%" stop-color="#100c0a" stop-opacity="0.88"/>
      <stop offset="100%" stop-color="#100c0a" stop-opacity="0.35"/>
    </linearGradient>
  </defs>
  <rect x="${padX}" y="${bandY}" width="${width - padX * 2}" height="${bandH}" rx="4" fill="url(#g)"/>
  ${nodes}
</svg>`);

await sharp(src)
  .composite([{ input: overlay, top: 0, left: 0 }])
  .jpeg({ quality: 93 })
  .toFile(out);

console.log("OK");
