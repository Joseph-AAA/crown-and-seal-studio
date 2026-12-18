/**
 * Builds the QR code (as SVG) for the live demo link shown on the studio page.
 * Run: npm run generate:qr
 */
import { mkdirSync, writeFileSync } from "node:fs";
import QRCode from "qrcode";

const DEMO = process.env.DEMO_URL || "https://saw-naw-wedding.crownandsealstudio.com";
mkdirSync("public/images/demo", { recursive: true });
const svg = await QRCode.toString(DEMO, {
  type: "svg",
  margin: 1,
  errorCorrectionLevel: "M",
  color: { dark: "#3b2a33", light: "#ffffff" },
});
writeFileSync("public/images/demo/demo-qr.svg", svg);
console.log("saved public/images/demo/demo-qr.svg →", DEMO);
