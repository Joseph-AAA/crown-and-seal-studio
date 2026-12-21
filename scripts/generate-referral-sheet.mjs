/**
 * Referral + launch-offer sheet, one A4 page, to share with couples and friends:
 *   documents/Referral-and-launch-offer-en.pdf, documents/Referral-and-launch-offer-my.pdf
 * Run after changing prices or referral amounts:  npm run generate:referral
 * (Keep the numbers in step with `packages` in src/data/studio.ts.)
 */
import { mkdirSync, readFileSync } from "node:fs";
import puppeteer from "puppeteer-core";
import QRCode from "qrcode";

const chrome = process.env.CHROME_PATH ?? "C:/Program Files/Google/Chrome/Application/chrome.exe";
const logo = `data:image/png;base64,${readFileSync("scripts/og-assets/logo-color.png").toString("base64")}`;

/** Same as src/data/studio.ts. */
const packages = [
  { name: "Essential", price: 229, discount: 10, reward: 20 },
  { name: "Classic", price: 399, discount: 20, reward: 30 },
  { name: "Signature", price: 699, discount: 40, reward: 50 },
  { name: "Premium", price: 899, discount: 50, reward: 60 },
  { name: "Royal", price: 1499, discount: 70, reward: 100, from: true },
];
const LAUNCH = 0.2;

const rm = (n) => `RM ${n.toLocaleString("en-US", { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 })}`;
const round2 = (n) => Math.round(n * 100) / 100;

const text = {
  en: {
    url: "https://crownandsealstudio.com/refer",
    title: "Refer & earn",
    subtitle: "Wedding invitation websites · Burmese, English, Chinese and Malay",
    intro: "Know a couple getting married? Give them your referral code: they save on their wedding invitation website, and you earn a reward when they book.",
    stepsTitle: "How it works",
    steps: [
      ["Get your code", "Scan the QR code or visit crownandsealstudio.com/refer, and enter your name and phone number."],
      ["Share it", "Send your card or link to couples who are planning their wedding."],
      ["They save, you earn", "When they book with your code and pay in full, we send you your reward."],
    ],
    tableTitle: "Prices and rewards",
    cols: ["Package", "Normal price", "First 5 couples\n20% launch offer", "With a\nreferral code", "You earn\n(referrer)"],
    from: "from",
    couplePays: "Couple pays",
    launchTitle: "Launch offer: first 5 couples",
    launch: "Our first 5 couples get 20% off their package. They choose either the launch offer or the referral discount, not both. Either way, the person who referred them still earns their reward.",
    termsTitle: "Good to know",
    terms: [
      "Discounts and rewards are on the package price; add-ons are charged in full.",
      "Royal is priced per project (from RM 1,499): the 20% is taken off the agreed price.",
      "The couple tells us the referral code when they book. We check every code.",
      "Rewards are paid after the couple has paid in full, by bank transfer or e-wallet.",
      "The launch offer ends once 5 couples have booked.",
    ],
    qr: "Get your referral code",
    footer: "Questions? WhatsApp us · crownandsealstudio.com",
  },
  my: {
    url: "https://crownandsealstudio.com/my/refer",
    title: "မိတ်ဆက်ပြီး ဆုလာဘ်ယူပါ",
    subtitle: "မင်္ဂလာဖိတ်စာ ဝက်ဘ်ဆိုက်များ · မြန်မာ၊ အင်္ဂလိပ်၊ တရုတ်၊ မလေး",
    intro: "လက်ထပ်မယ့် စုံတွဲ သိပါသလား? သင့်မိတ်ဆက်ကုဒ်ကို ပေးလိုက်ပါ — သူတို့က မင်္ဂလာဖိတ်စာ ဝက်ဘ်ဆိုက်မှာ ငွေသက်သာပြီး၊ သူတို့ မှာယူတဲ့အခါ သင်လည်း ဆုလာဘ် ရရှိပါမယ်။",
    stepsTitle: "လုပ်ဆောင်ပုံ",
    steps: [
      ["ကုဒ် ရယူပါ", "QR ကုဒ်ကို scan ဖတ်ပါ ဒါမှမဟုတ် crownandsealstudio.com/my/refer ကို ဝင်ပြီး နာမည်နဲ့ ဖုန်းနံပါတ် ဖြည့်ပါ။"],
      ["မျှဝေပါ", "မင်္ဂလာပွဲ စီစဉ်နေတဲ့ စုံတွဲတွေဆီ ကတ် ဒါမှမဟုတ် လင့်ခ် ပို့ပေးပါ။"],
      ["သူတို့ သက်သာ၊ သင် ရရှိ", "သင့်ကုဒ်နဲ့ မှာယူပြီး ငွေအပြည့် ပေးချေတဲ့အခါ သင့်ဆုလာဘ်ကို ပို့ပေးပါမယ်။"],
    ],
    tableTitle: "ဈေးနှုန်းနှင့် ဆုလာဘ်",
    cols: ["ပက်ကေ့ချ်", "ပုံမှန်ဈေး", "ပထမ စုံတွဲ 5 တွဲ\n20% လျှော့ဈေး", "မိတ်ဆက်ကုဒ်\nဖြင့်", "သင် ရရှိငွေ\n(မိတ်ဆက်သူ)"],
    from: "မှ စတင်၍",
    couplePays: "စုံတွဲ ပေးရငွေ",
    launchTitle: "စတင်ဖွင့်လှစ်ခြင်း အထူးလျှော့ဈေး — ပထမဆုံး စုံတွဲ 5 တွဲ",
    launch: "ပထမဆုံး စုံတွဲ 5 တွဲက ပက်ကေ့ချ်ဈေးမှာ 20% လျှော့ဈေး ရပါတယ်။ 20% လျှော့ဈေး ဒါမှမဟုတ် မိတ်ဆက် လျှော့ဈေး နှစ်ခုထဲက တစ်ခုကိုသာ ရွေးနိုင်ပါတယ်။ ဘယ်ဟာ ရွေးရွေး မိတ်ဆက်ပေးသူကတော့ ဆုလာဘ် ရရှိပါမယ်။",
    termsTitle: "သိထားသင့်တာလေးတွေ",
    terms: [
      "လျှော့ဈေးနှင့် ဆုလာဘ်များသည် ပက်ကေ့ချ်ဈေးအတွက်သာ ဖြစ်ပြီး အပိုဝန်ဆောင်မှုများကို ဈေးအပြည့် ပေးရပါမယ်။",
      "Royal ကို ပရောဂျက်အလိုက် ဈေးသတ်မှတ်ပါတယ် (RM 1,499 မှ စတင်၍) — သဘောတူဈေးနှုန်းမှ 20% လျှော့ပါမယ်။",
      "စုံတွဲက မှာယူတဲ့အခါ မိတ်ဆက်ကုဒ်ကို ပြောပြရပါမယ်။ ကုဒ်တိုင်းကို စစ်ဆေးပါတယ်။",
      "စုံတွဲက ငွေအပြည့် ပေးချေပြီးမှ ဘဏ်လွှဲ ဒါမှမဟုတ် e-wallet နဲ့ ဆုလာဘ် ပေးပါမယ်။",
      "စုံတွဲ 5 တွဲ မှာယူပြီးတာနဲ့ အထူးလျှော့ဈေး ပြီးဆုံးပါမယ်။",
    ],
    qr: "မိတ်ဆက်ကုဒ် ရယူရန်",
    footer: "မေးချင်တာရှိရင် WhatsApp ပို့ပါ · crownandsealstudio.com",
  },
};

/** Burmese has no line-break dictionary in Chrome: only break between words (at spaces). */
const keepWords = (v) => v.split(/(\s+)/).map((x) => (/^\s*$/.test(x) ? x : `<span class="nw">${x}</span>`)).join("");
const words = (lang, v) => (lang === "my" ? keepWords(v) : v);

const html = (lang, t, qr) => `<!doctype html><html lang="${lang}"><head><meta charset="utf-8">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;1,500&family=Jost:wght@400;500&family=Noto+Serif+Myanmar:wght@500&family=Noto+Sans+Myanmar:wght@400;500&display=block">
<style>
  @page { size: A4; margin: 0; }
  * { margin: 0; padding: 0; box-sizing: border-box; }
  * { font-variant-numeric: lining-nums !important; } /* the font: shorthand resets it otherwise */
  body { width: 210mm; height: 297mm; overflow: hidden; background: #fbf6ef; color: #3a2a2c;
    font: 10pt/1.45 Jost, "Noto Sans Myanmar", sans-serif; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  [lang=my] body { font-size: 9pt; line-height: 1.6; }
  .nw { white-space: nowrap; }
  .page { position: relative; height: 100%; padding: 13mm 15mm 12mm; }
  .page::before { content: ""; position: absolute; inset: 6mm; border: 0.6pt solid #d9bf93; border-radius: 4mm; pointer-events: none; }
  header { display: flex; justify-content: space-between; align-items: flex-end; border-bottom: 0.6pt solid #d9bf93; padding-bottom: 5mm; }
  .logo { width: 50mm; }
  h1 { font: 500 27pt/1.1 "Cormorant Garamond", "Noto Serif Myanmar", serif; color: #4a1e26; text-align: right; }
  [lang=my] h1 { font-size: 19pt; line-height: 1.5; }
  .sub { text-align: right; color: #7a6264; margin-top: 1mm; }
  .intro { margin-top: 5mm; font-size: 11pt; color: #4a3a3c; }
  [lang=my] .intro { font-size: 9.6pt; }
  h2 { font: 500 14pt/1.2 "Cormorant Garamond", "Noto Serif Myanmar", serif; color: #4a1e26; margin: 5.5mm 0 2.4mm; }
  [lang=my] h2 { font-size: 11.5pt; line-height: 1.6; }
  .top { display: grid; grid-template-columns: 1fr 40mm; gap: 8mm; align-items: start; }
  ol.steps { list-style: none; display: grid; gap: 2.2mm; }
  ol.steps li { display: grid; grid-template-columns: 7mm 1fr; gap: 2.5mm; }
  ol.steps .n { width: 6.5mm; height: 6.5mm; border-radius: 50%; background: #4a1e26; color: #fff; display: grid; place-items: center; font: 500 10pt "Cormorant Garamond", serif; }
  ol.steps b { color: #4a1e26; font-weight: 500; }
  .qr { text-align: center; background: #fff; border: 0.6pt solid #e6d6bd; border-radius: 3mm; padding: 3mm; margin-top: 8mm; }
  .qr img { width: 32mm; height: 32mm; display: block; margin: 0 auto; }
  .qr p { margin-top: 1.5mm; font-size: 8.5pt; color: #4a1e26; font-weight: 500; }
  table { width: 100%; border-collapse: separate; border-spacing: 0; background: #fff; border: 0.6pt solid #e6d6bd; border-radius: 3mm; overflow: hidden; }
  th { background: #f4ead9; color: #5b4a4c; font-weight: 500; font-size: 8.5pt; line-height: 1.3; padding: 2.4mm 3mm; text-align: right; white-space: pre-line; vertical-align: bottom; }
  [lang=my] th { font-size: 8pt; line-height: 1.5; }
  th:first-child, td:first-child { text-align: left; }
  td { padding: 2.4mm 3mm; border-top: 0.5pt solid #efe3cf; text-align: right; white-space: nowrap; }
  td.pkg { font: 500 13pt/1 "Cormorant Garamond", serif; color: #4a1e26; }
  td .was { display: block; font-size: 7.5pt; color: #9a8486; }
  td.reward { font-weight: 500; color: #4a1e26; background: #fbf3e6; }
  .from { font-size: 7.5pt; color: #7a6264; }
  .launch { margin-top: 5mm; background: #4a1e26; color: #fbf6ef; border-radius: 3mm; padding: 3.5mm 5mm; }
  .launch b { display: block; font: 500 13pt/1.3 "Cormorant Garamond", "Noto Serif Myanmar", serif; color: #f3dfbb; margin-bottom: 1mm; }
  [lang=my] .launch b { font-size: 10.5pt; line-height: 1.6; }
  ul.terms { list-style: none; }
  ul.terms li { position: relative; padding-left: 5mm; margin-bottom: 1.2mm; }
  ul.terms li::before { content: "✦"; position: absolute; left: 0; color: #b98a4c; }
  footer { position: absolute; left: 15mm; right: 15mm; bottom: 11mm; text-align: center; font-size: 8.5pt; color: #8a6431; border-top: 0.6pt solid #d9bf93; padding-top: 3mm; }
</style></head><body><div class="page">
  <header>
    <img class="logo" src="${logo}">
    <div><h1>${words(lang, t.title)}</h1><p class="sub">${words(lang, t.subtitle)}</p></div>
  </header>
  <div class="top">
    <div>
      <p class="intro">${words(lang, t.intro)}</p>
      <h2>${t.stepsTitle}</h2>
      <ol class="steps">${t.steps.map(([a, b], i) => `<li><span class="n">${i + 1}</span><span><b>${words(lang, a)}</b> — ${words(lang, b)}</span></li>`).join("")}</ol>
    </div>
    <div class="qr"><img src="${qr}"><p>${words(lang, t.qr)}</p></div>
  </div>
  <h2>${t.tableTitle}</h2>
  <table>
    <tr>${t.cols.map((c) => `<th>${c}</th>`).join("")}</tr>
    ${packages.map((p) => {
      const fb = p.from && lang === "en" ? `<span class="from">${t.from}</span> ` : "";
      const fa = p.from && lang === "my" ? ` <span class="from">${t.from}</span>` : "";
      return `<tr>
        <td class="pkg">${p.name}</td>
        <td>${fb}${rm(p.price)}${fa}</td>
        <td>${fb}${rm(round2(p.price * (1 - LAUNCH)))}${fa}<span class="was">− ${rm(round2(p.price * LAUNCH))}</span></td>
        <td>${fb}${rm(p.price - p.discount)}${fa}<span class="was">− ${rm(p.discount)}</span></td>
        <td class="reward">${rm(p.reward)}</td>
      </tr>`;
    }).join("")}
  </table>
  <div class="launch"><b>${words(lang, t.launchTitle)}</b>${words(lang, t.launch)}</div>
  <h2>${t.termsTitle}</h2>
  <ul class="terms">${t.terms.map((x) => `<li>${words(lang, x)}</li>`).join("")}</ul>
  <footer>${words(lang, t.footer)}</footer>
</div></body></html>`;

mkdirSync("documents", { recursive: true });
const browser = await puppeteer.launch({ executablePath: chrome });
for (const [lang, t] of Object.entries(text)) {
  const qr = await QRCode.toDataURL(t.url, { margin: 0, width: 400, color: { dark: "#4a1e26", light: "#ffffff" } });
  const p = await browser.newPage();
  await p.setContent(html(lang, t, qr), { waitUntil: "networkidle0" });
  await p.evaluate(() => document.fonts.ready);
  const out = `documents/Referral-and-launch-offer-${lang}.pdf`;
  await p.pdf({ path: out, format: "A4", printBackground: true, pageRanges: "1" });
  if (process.argv.includes("--png")) {
    await p.setViewport({ width: 794, height: 1123, deviceScaleFactor: 1.3 });
    await p.screenshot({ path: `${process.argv[process.argv.indexOf("--png") + 1]}/referral-${lang}.png` });
  }
  console.log(out);
}
await browser.close();
