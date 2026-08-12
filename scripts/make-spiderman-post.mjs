import sharp from "sharp";

const width = 1080;
const height = 1350;

const overlay = Buffer.from(`<?xml version="1.0" encoding="UTF-8"?>
<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="topFade" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#07080d" stop-opacity="0.55"/>
      <stop offset="35%" stop-color="#07080d" stop-opacity="0.12"/>
      <stop offset="58%" stop-color="#07080d" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#07080d" stop-opacity="0.94"/>
    </linearGradient>
    <linearGradient id="badge" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#1e3a8a"/>
      <stop offset="45%" stop-color="#111827"/>
      <stop offset="100%" stop-color="#9f1239"/>
    </linearGradient>
    <linearGradient id="ring" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#fbbf24"/>
      <stop offset="50%" stop-color="#f8fafc"/>
      <stop offset="100%" stop-color="#60a5fa"/>
    </linearGradient>
    <filter id="soft" x="-30%" y="-30%" width="160%" height="160%">
      <feDropShadow dx="0" dy="12" stdDeviation="16" flood-color="#000000" flood-opacity="0.6"/>
    </filter>
  </defs>

  <rect width="${width}" height="${height}" fill="url(#topFade)"/>

  <text x="64" y="96" font-family="Arial Black, Arial, sans-serif" font-size="44" font-weight="800" fill="#ffffff">Critic</text>
  <text x="218" y="96" font-family="Arial Black, Arial, sans-serif" font-size="44" font-weight="800" fill="#fb7185">Away</text>

  <g transform="translate(740, 170)" filter="url(#soft)">
    <circle cx="130" cy="130" r="126" fill="url(#badge)" stroke="url(#ring)" stroke-width="9"/>
    <circle cx="130" cy="130" r="108" fill="none" stroke="#93c5fd" stroke-opacity="0.35" stroke-width="2"/>
    <path d="M30,130 C44,74 78,42 114,28" fill="none" stroke="#fbbf24" stroke-width="5" stroke-linecap="round"/>
    <path d="M230,130 C216,74 182,42 146,28" fill="none" stroke="#fbbf24" stroke-width="5" stroke-linecap="round"/>
    <path d="M30,130 C44,186 78,218 114,232" fill="none" stroke="#60a5fa" stroke-width="5" stroke-linecap="round"/>
    <path d="M230,130 C216,186 182,218 146,232" fill="none" stroke="#60a5fa" stroke-width="5" stroke-linecap="round"/>
    <text x="130" y="118" text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-size="68" font-weight="800" fill="#ffffff">9/10</text>
    <text x="130" y="158" text-anchor="middle" font-family="Arial, sans-serif" font-size="26" font-weight="700" letter-spacing="5" fill="#fbbf24">CLAPS</text>
    <!-- Clear clapping hands icon -->
    <g transform="translate(78, 170)">
      <!-- left hand -->
      <path d="M34,42
        C28,40 22,34 22,28
        C22,24 26,22 29,24
        C27,18 30,14 34,14
        C38,14 40,18 40,22
        C41,16 45,14 48,16
        C52,18 52,24 50,28
        C53,24 58,26 58,31
        C58,36 54,40 48,42
        Z" fill="#fb7185"/>
      <!-- right hand, angled toward left like a clap -->
      <path d="M70,42
        C64,38 62,32 64,26
        C66,22 70,22 72,25
        C72,18 76,15 80,16
        C84,17 85,22 84,26
        C86,20 91,20 93,24
        C96,28 94,34 90,37
        C94,36 98,40 96,44
        C94,48 88,48 82,46
        C76,48 72,46 70,42
        Z" fill="#60a5fa"/>
      <!-- motion marks -->
      <path d="M12,24 C8,20 8,14 12,10" fill="none" stroke="#fbbf24" stroke-width="3" stroke-linecap="round"/>
      <path d="M18,20 C15,17 15,12 18,9" fill="none" stroke="#fbbf24" stroke-width="3" stroke-linecap="round"/>
    </g>
  </g>

  <text x="64" y="1115" font-family="Arial Black, Arial, sans-serif" font-size="58" font-weight="800" fill="#ffffff">Spider-Man:</text>
  <text x="64" y="1188" font-family="Arial Black, Arial, sans-serif" font-size="58" font-weight="800" fill="#ffffff">No Way Home</text>
  <text x="64" y="1255" font-family="Arial, sans-serif" font-size="28" fill="#93c5fd">Thunderous Ovations</text>
</svg>`);

const poster = await sharp("public/posters/spider-man-no-way-home.jpg")
  .resize(width, height, { fit: "cover", position: "centre" })
  .modulate({ brightness: 0.8, saturation: 1.06 })
  .toBuffer();

await sharp(poster)
  .composite([{ input: overlay, top: 0, left: 0 }])
  .png()
  .toFile("public/social/criticaway-spiderman-9claps.png");

console.log("OK public/social/criticaway-spiderman-9claps.png");
