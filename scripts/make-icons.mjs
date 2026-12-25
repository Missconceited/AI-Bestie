import { mkdir } from "node:fs/promises";
import sharp from "sharp";

const svg = (size) => `
<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 512 512">
  <rect width="512" height="512" rx="108" fill="#3B1D38"/>
  <rect x="46" y="46" width="420" height="420" rx="92" fill="#472444"/>
  <rect x="78" y="78" width="356" height="356" rx="78" fill="none" stroke="#C9A45C" stroke-width="10"/>
  <text x="256" y="292" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="132" font-weight="700" fill="#C9A45C">BHQ</text>
</svg>`;

await mkdir("public/icons", { recursive: true });
for (const [name, size] of [
  ["icon-192.png", 192],
  ["icon-512.png", 512],
  ["apple-touch-icon.png", 180],
  ["favicon-32.png", 32],
]) {
  await sharp(Buffer.from(svg(size))).png().toFile(`public/icons/${name}`);
}
console.log("icons written");
