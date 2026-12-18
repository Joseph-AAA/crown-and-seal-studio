/**
 * Takes screenshots of the live S&N invitation for the studio page
 * (hero phones + live-demo browser frame). Run: npm run generate:shots
 *
 * Uses your installed Chrome/Edge (set CHROME_PATH to override).
 * Only opens pages; it never submits the RSVP form.
 */
import { existsSync, mkdirSync } from "node:fs";
import puppeteer from "puppeteer-core";

const DEMO = process.env.DEMO_URL || "https://saw-naw-wedding.crownandsealstudio.com";
const OUT = "public/images/demo";

const candidates = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
].filter(Boolean);
const executablePath = candidates.find((p) => existsSync(p));
if (!executablePath) throw new Error("Chrome/Edge not found — set CHROME_PATH.");

mkdirSync(OUT, { recursive: true });
const browser = await puppeteer.launch({ executablePath, headless: true, args: ["--mute-audio"] });
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

async function shot(path, file, viewport, settle = 4500) {
  const page = await browser.newPage();
  await page.setViewport(viewport);
  await page.goto(`${DEMO}${path}`, { waitUntil: "networkidle2", timeout: 60000 });
  await wait(settle); // let the opening animation finish
  await page.screenshot({ path: `${OUT}/${file}`, type: "jpeg", quality: 86 });
  await page.close();
  console.log("saved", `${OUT}/${file}`);
}

const phone = { width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true };
await shot("/", "phone-opening.jpg", phone);
await shot("/rsvp", "phone-rsvp.jpg", phone);
await shot("/", "desktop-opening.jpg", { width: 1280, height: 800, deviceScaleFactor: 1.5 });

await browser.close();
