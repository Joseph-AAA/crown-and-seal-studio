/**
 * Draws the link-preview pictures (WhatsApp, Facebook, …) for / and /my:
 *   public/og/og-en.jpg, public/og/og-my.jpg   (1200 × 630)
 * Run after changing the prices or the demo screenshot:  npm run generate:og
 * Then bump OG_VERSION in src/data/studio.ts so chat apps fetch the new picture.
 */
import { readFileSync } from "node:fs";
import puppeteer from "puppeteer-core";

const chrome = process.env.CHROME_PATH ?? "C:/Program Files/Google/Chrome/Application/chrome.exe";
const dataUri = (path, type) => `data:${type};base64,${readFileSync(path).toString("base64")}`;
const logo = dataUri("scripts/og-assets/logo-light.png", "image/png");
const phone = dataUri("public/images/demo/phone-opening.jpg", "image/jpeg");

const text = {
  en: {
    title: "Wedding invitation websites",
    script: "that open like a letter",
    points: "Envelope opening · Online RSVP · Venue map",
    price: `from <b>RM 229</b>`,
  },
  my: {
    title: "မင်္ဂလာဖိတ်စာ ဝက်ဘ်ဆိုက်များ",
    script: "",
    points: "စာအိတ်ဖွင့်ခြင်း · အွန်လိုင်း RSVP · ခန်းမမြေပုံ",
    price: `<b>RM 229</b> မှ စတင်၍`,
  },
};

const page = (lang, t) => `<!doctype html><html lang="${lang}"><head><meta charset="utf-8">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500&family=Jost:wght@400;500&family=Noto+Serif+Myanmar:wght@500&family=Noto+Sans+Myanmar&family=Pinyon+Script&display=block">
<style>
  * { margin: 0; box-sizing: border-box; }
  body { width: 1200px; height: 630px; overflow: hidden; position: relative; color: #fbf6ef;
    background: radial-gradient(circle at 78% 45%, #6b3442 0, #4a1e26 48%, #34131a 100%); font-family: Jost, "Noto Sans Myanmar", sans-serif; }
  .frame { position: absolute; inset: 22px; border: 1.5px solid rgb(201 160 99 / .45); border-radius: 26px; }
  .left { position: absolute; left: 82px; top: 0; bottom: 0; width: 640px; display: flex; flex-direction: column; justify-content: center; }
  .logo { width: 300px; }
  h1 { margin-top: 34px; font: 500 60px/1.08 "Cormorant Garamond", "Noto Serif Myanmar", serif; }
  [lang=my] h1 { font-size: 50px; line-height: 1.55; }
  .script { font: 44px/1 "Pinyon Script", cursive; color: #e2bd7f; margin-top: 8px; }
  .points { margin-top: 26px; font-size: 23px; color: rgb(251 246 239 / .78); letter-spacing: .01em; }
  [lang=my] .points { font-size: 21px; line-height: 1.7; }
  .langs { margin-top: 18px; display: flex; gap: 10px; font-size: 19px; }
  .langs span { border: 1px solid rgb(226 189 127 / .5); border-radius: 99px; padding: 5px 16px; color: #f3dfbb; }
  .price { margin-top: 30px; font-size: 26px; color: #f3dfbb; }
  .price b { font: 500 46px/1 "Cormorant Garamond", serif; font-variant-numeric: lining-nums; color: #fff; }
  .phone { position: absolute; right: 96px; top: 50px; height: 530px; aspect-ratio: 9 / 19.5; border: 9px solid #15100f; border-radius: 40px;
    background: #15100f; transform: rotate(4deg); box-shadow: 0 40px 70px -20px rgb(0 0 0 / .7), 0 0 0 1.5px rgb(201 160 99 / .5); overflow: hidden; }
  .phone img { width: 100%; height: 100%; object-fit: cover; object-position: top; border-radius: 31px; }
  .glow { position: absolute; right: 60px; top: 90px; width: 330px; height: 460px; border-radius: 50%; background: rgb(201 160 99 / .22); filter: blur(60px); }
</style></head><body>
  <div class="frame"></div>
  <div class="glow"></div>
  <div class="left">
    <img class="logo" src="${logo}">
    <h1>${t.title}</h1>
    ${t.script ? `<p class="script">${t.script}</p>` : ""}
    <p class="points">${t.points}</p>
    <p class="langs"><span>မြန်မာ</span><span>English</span><span>中文</span><span>Bahasa Melayu</span></p>
    <p class="price">${t.price}</p>
  </div>
  <div class="phone"><img src="${phone}"></div>
</body></html>`;

const browser = await puppeteer.launch({ executablePath: chrome });
for (const [lang, t] of Object.entries(text)) {
  const p = await browser.newPage();
  await p.setViewport({ width: 1200, height: 630, deviceScaleFactor: 1 });
  await p.setContent(page(lang, t), { waitUntil: "networkidle0" });
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: `public/og/og-${lang}.jpg`, type: "jpeg", quality: 88 });
  console.log(`public/og/og-${lang}.jpg`);
}
await browser.close();
