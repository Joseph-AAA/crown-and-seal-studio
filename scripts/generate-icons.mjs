/**
 * Makes the browser-tab / Google / phone icons from the crown (same shape as the logo).
 * Run: npm run generate:icons
 */
import { writeFile } from "node:fs/promises";
import sharp from "sharp";

const BG = "#4a1f24";
const GOLD = "#c99a55";
/** Big enough to read at 16px, and still inside the circle Google crops to. */
const SCALE = 1.25;

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <rect width="512" height="512" fill="${BG}"/>
  <g fill="${GOLD}" transform="translate(256 256) scale(${SCALE}) translate(-256 -250)">
    <path d="M116 204 188 256 256 174 323 256 396 204 381 318H131Z"/>
    <circle cx="116" cy="188" r="16"/><circle cx="256" cy="160" r="16"/><circle cx="396" cy="188" r="16"/>
    <rect x="131" y="334" width="250" height="21" rx="10.5"/>
  </g>
</svg>`;

const png = (size) => sharp(Buffer.from(svg), { density: 288 }).resize(size, size).png().toBuffer();

/** An .ico file is a small header, one 16-byte entry per picture, then the pictures (PNG is allowed). */
async function ico(sizes) {
  const pictures = await Promise.all(sizes.map(png));
  const header = Buffer.alloc(6 + 16 * sizes.length);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(sizes.length, 4);
  let offset = header.length;
  pictures.forEach((picture, i) => {
    const at = 6 + 16 * i;
    header.writeUInt8(sizes[i], at);
    header.writeUInt8(sizes[i], at + 1);
    header.writeUInt16LE(1, at + 4);
    header.writeUInt16LE(32, at + 6);
    header.writeUInt32LE(picture.length, at + 8);
    header.writeUInt32LE(offset, at + 12);
    offset += picture.length;
  });
  return Buffer.concat([header, ...pictures]);
}

await writeFile("src/app/icon.png", await png(512));
await writeFile("src/app/apple-icon.png", await png(180));
await writeFile("src/app/favicon.ico", await ico([16, 32, 48]));
console.log("icons written");
