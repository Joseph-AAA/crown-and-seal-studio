/**
 * The Royal package scope sheet, one A4 page, to send to couples:
 *   documents/Royal-package-en.pdf, documents/Royal-package-my.pdf
 * Run after changing Royal's price, limits or extras:  npm run generate:royal
 * (Keep it in step with the Royal card in src/data/content.ts.)
 */
import { mkdirSync, readFileSync } from "node:fs";
import puppeteer from "puppeteer-core";

const chrome = process.env.CHROME_PATH ?? "C:/Program Files/Google/Chrome/Application/chrome.exe";
const logo = `data:image/png;base64,${readFileSync("scripts/og-assets/logo-color.png").toString("base64")}`;

const text = {
  en: {
    title: "Royal package",
    subtitle: "A wedding invitation website designed from scratch, just for the two of you",
    price: `from <b>RM 1,499</b>`,
    preparedFor: "Prepared for",
    weddingDate: "Wedding date",
    agreedPrice: "Agreed price",
    includedTitle: "What's included",
    included: [
      "Everything in Premium: opening page, Our Story, Gallery, RSVP, dress code, venue map, music and countdown",
      "Your own artwork, envelope and wax seal",
      "Your own layout and opening animation",
      "Couple dashboard: guest list, RSVPs and your own photos",
      "Up to 6 pages",
      "Up to 4 languages: Burmese, English, Chinese, Malay",
      "Your own .com address for 1 year",
      "Online for 24 months",
    ],
    designTitle: "Design",
    design: [
      ["2 design ideas", "We show you 2 directions; you choose one."],
      ["1 opening animation", "How your invitation opens: envelope, seal, curtain…"],
      ["1 artwork set", "Flowers, frames and seal drawn in your style."],
      ["2 rounds of changes", "To the look and layout, after you choose."],
      ["Wording & details", "Times, names and wording can be updated until the wedding day."],
    ],
    stepsTitle: "How it works · 2–3 weeks",
    steps: [
      ["Your style", "You send your colours, photos and details. We make a mood board and 2 design ideas."],
      ["The design", "You choose one. We design every page and the opening, then change round 1."],
      ["Your invitation", "Change round 2, testing on every phone, and your link is ready to share."],
    ],
    stepsNote: "The time starts once we have all your details and photos. Royal designs can't be rushed.",
    extrasTitle: "Extras",
    extras: [
      ["Extra page", "RM 150"],
      ["Extra feature (e.g. a second event, gift details)", "from RM 200"],
      ["Extra round of design changes", "RM 100"],
      ["Extra language", "RM 50"],
      ["6 more months online", "RM 50"],
      ["Your .com address, from the 2nd year", "RM 99/yr"],
    ],
    notTitle: "Not included",
    notIncluded: "Printing, photography, video editing and filming.",
    payTitle: "Payment",
    pay: "50% deposit to start · balance before your link goes to guests · bank transfer or e-wallet.",
    footer: "Questions? Reply to us on WhatsApp · crownandsealstudio.com",
  },
  my: {
    title: "Royal ပက်ကေ့ချ်",
    subtitle: "သင်တို့နှစ်ဦးအတွက်သာ အစကနေ ဒီဇိုင်းဆွဲပေးမယ့် မင်္ဂလာဖိတ်စာ ဝက်ဘ်ဆိုက်",
    price: `<b>RM 1,499</b> မှ စတင်၍`,
    preparedFor: "စုံတွဲအမည်",
    weddingDate: "မင်္ဂလာနေ့",
    agreedPrice: "သဘောတူဈေးနှုန်း",
    includedTitle: "ပါဝင်သည်များ",
    included: [
      "Premium ပါ အားလုံး — အဖွင့်စာမျက်နှာ၊ ချစ်ခြင်းဇာတ်လမ်း၊ ဓာတ်ပုံပြခန်း၊ RSVP၊ ဝတ်စားဆင်ယင်မှု၊ ခန်းမမြေပုံ၊ သီချင်းနှင့် ရက်ရေတွက်ခြင်း",
      "ကိုယ်ပိုင် ပန်းချီ၊ စာအိတ်နှင့် တံဆိပ်",
      "ကိုယ်ပိုင် အပြင်အဆင်နှင့် အဖွင့် animation",
      "Couple Dashboard — ဧည့်သည်စာရင်း၊ RSVP နှင့် ကိုယ်ပိုင်ဓာတ်ပုံများ",
      "စာမျက်နှာ 6 ခုအထိ",
      "ဘာသာစကား 4 မျိုးအထိ — မြန်မာ၊ အင်္ဂလိပ်၊ တရုတ်၊ မလေး",
      "ကိုယ်ပိုင် .com လိပ်စာ 1 နှစ်",
      "အွန်လိုင်းပေါ်တွင် 24 လ",
    ],
    designTitle: "ဒီဇိုင်း",
    design: [
      ["ဒီဇိုင်း အိုင်ဒီယာ 2 မျိုး", "ပုံစံ 2 မျိုး ပြပေးပြီး တစ်မျိုး ရွေးချယ်ရပါမယ်။"],
      ["အဖွင့် animation 1 မျိုး", "ဖိတ်စာ ပွင့်လာပုံ — စာအိတ်၊ တံဆိပ်၊ ကန့်လန့်ကာ…"],
      ["ပန်းချီ 1 စုံ", "ပန်း၊ ဘောင်နှင့် တံဆိပ်ကို သင့်စတိုင်နဲ့ ဆွဲပေးပါမယ်။"],
      ["ပြင်ဆင်ချက် 2 ကြိမ်", "ရွေးပြီးနောက် ပုံစံနှင့် အပြင်အဆင်ကို ပြင်ဆင်ခြင်း။"],
      ["စာသားနှင့် အချက်အလက်", "အချိန်၊ အမည်နှင့် စာသားများကို မင်္ဂလာနေ့အထိ ပြင်နိုင်ပါတယ်။"],
    ],
    stepsTitle: "လုပ်ဆောင်ပုံ · 2–3 ပတ်",
    steps: [
      ["သင့်စတိုင်", "အရောင်၊ ဓာတ်ပုံနဲ့ အချက်အလက်တွေ ပို့ပေးပါ။ Mood board နဲ့ ဒီဇိုင်း အိုင်ဒီယာ 2 မျိုး ပြင်ဆင်ပေးပါမယ်။"],
      ["ဒီဇိုင်း", "တစ်မျိုး ရွေးပါ။ စာမျက်နှာတိုင်းနဲ့ အဖွင့်ကို ဒီဇိုင်းဆွဲပြီး ပထမအကြိမ် ပြင်ဆင်ပေးပါမယ်။"],
      ["သင့်ဖိတ်စာ", "ဒုတိယအကြိမ် ပြင်ဆင်၊ ဖုန်းတိုင်းမှာ စမ်းသပ်ပြီး လင့်ခ် မျှဝေဖို့ အဆင်သင့်။"],
    ],
    stepsNote: "အချက်အလက်နဲ့ ဓာတ်ပုံ အားလုံးရပြီးမှ အချိန် စတွက်ပါတယ်။ Royal ဒီဇိုင်းကို အမြန် မလုပ်ပေးနိုင်ပါ။",
    extrasTitle: "အပိုဝန်ဆောင်မှုများ",
    extras: [
      ["စာမျက်နှာ အပို", "RM 150"],
      ["လုပ်ဆောင်ချက် အပို (ဥပမာ — ဒုတိယ အခမ်းအနား၊ လက်ဆောင်အချက်အလက်)", "RM 200 မှ စတင်၍"],
      ["ဒီဇိုင်းပြင်ဆင်ချက် အပို 1 ကြိမ်", "RM 100"],
      ["ဘာသာစကား အပို", "RM 50"],
      ["အွန်လိုင်း 6 လ ထပ်တိုး", "RM 50"],
      [".com လိပ်စာ — ဒုတိယနှစ်မှစ", "RM 99/နှစ်"],
    ],
    notTitle: "မပါဝင်ပါ",
    notIncluded: "ပုံနှိပ်ခြင်း၊ ဓာတ်ပုံရိုက်ခြင်း၊ ဗီဒီယို ရိုက်ကူး/တည်းဖြတ်ခြင်း။",
    payTitle: "ငွေပေးချေမှု",
    pay: "စတင်ရန် 50% စရံ · ဧည့်သည်များဆီ လင့်ခ်မပို့မီ ကျန်ငွေ · ဘဏ်လွှဲ သို့မဟုတ် e-wallet။",
    footer: "မေးချင်တာရှိရင် WhatsApp မှာ ပြန်စာပို့ပါ · crownandsealstudio.com",
  },
};

/** Burmese has no line-break dictionary in Chrome: only break between words (at spaces). */
const keepWords = (v) => v.split(/(\s+)/).map((x) => (/^\s*$/.test(x) ? x : `<span class="nw">${x}</span>`)).join("");
function wordsOnly(t) {
  const fix = (v) => (typeof v === "string" ? (v.includes("<") ? v : keepWords(v)) : Array.isArray(v) ? v.map(fix) : v);
  return Object.fromEntries(Object.entries(t).map(([k, v]) => [k, fix(v)]));
}

const html = (lang, t) => `<!doctype html><html lang="${lang}"><head><meta charset="utf-8">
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
  h1 { font: 500 25pt/1.1 "Cormorant Garamond", "Noto Serif Myanmar", serif; color: #4a1e26; text-align: right; }
  [lang=my] h1 { font-size: 19pt; line-height: 1.5; }
  .sub { text-align: right; color: #7a6264; margin-top: 1mm; max-width: 120mm; margin-left: auto; }
  .price { text-align: right; margin-top: 2mm; color: #8a6431; }
  .price b { font: 500 21pt/1 "Cormorant Garamond", serif; color: #4a1e26; }
  .fields { display: grid; grid-template-columns: 1.4fr 1fr 1fr; gap: 6mm; margin-top: 5mm; font-size: 8.5pt; color: #7a6264; }
  .fields div { border-bottom: 0.6pt solid #cdb894; padding-bottom: 5mm; }
  h2 { font: 500 14pt/1.2 "Cormorant Garamond", "Noto Serif Myanmar", serif; color: #4a1e26; margin: 5.5mm 0 2.2mm; }
  [lang=my] h2 { font-size: 11.5pt; line-height: 1.6; }
  .cols { display: grid; grid-template-columns: 1fr 1fr; gap: 8mm; }
  ul.check { list-style: none; }
  ul.check li { position: relative; padding-left: 5.5mm; margin-bottom: 1.3mm; }
  ul.check li::before { content: "✓"; position: absolute; left: 0; color: #b98a4c; font-weight: 500; }
  dl.design div { display: grid; grid-template-columns: 33mm 1fr; gap: 2mm; margin-bottom: 1.4mm; }
  [lang=my] dl.design div { grid-template-columns: 36mm 1fr; }
  dt { font-weight: 500; color: #4a1e26; }
  dd { color: #5b4a4c; }
  ol.steps { list-style: none; display: grid; grid-template-columns: repeat(3, 1fr); gap: 4mm; }
  ol.steps li { background: #fff; border: 0.6pt solid #e6d6bd; border-radius: 3mm; padding: 3mm 3.5mm; }
  ol.steps b { display: block; font: 500 12pt/1.2 "Cormorant Garamond", "Noto Serif Myanmar", serif; color: #4a1e26; margin-bottom: 1mm; }
  [lang=my] ol.steps b { font-size: 10pt; line-height: 1.6; }
  ol.steps b span { color: #b98a4c; margin-right: 1.5mm; }
  .note { margin-top: 2mm; font-size: 8.5pt; color: #7a6264; }
  table { width: 100%; border-collapse: collapse; }
  td { padding: 1.3mm 0; border-bottom: 0.5pt dotted #d9c6a6; }
  td:last-child { text-align: right; white-space: nowrap; font-weight: 500; color: #4a1e26; padding-left: 3mm; }
  footer { position: absolute; left: 15mm; right: 15mm; bottom: 11mm; text-align: center; font-size: 8.5pt; color: #8a6431; border-top: 0.6pt solid #d9bf93; padding-top: 3mm; }
</style></head><body><div class="page">
  <header>
    <img class="logo" src="${logo}">
    <div><h1>${t.title}</h1><p class="sub">${t.subtitle}</p><p class="price">${t.price}</p></div>
  </header>
  <div class="fields"><div>${t.preparedFor}</div><div>${t.weddingDate}</div><div>${t.agreedPrice}</div></div>
  <div class="cols">
    <section><h2>${t.includedTitle}</h2><ul class="check">${t.included.map((i) => `<li>${i}</li>`).join("")}</ul></section>
    <section><h2>${t.designTitle}</h2><dl class="design">${t.design.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("")}</dl></section>
  </div>
  <h2>${t.stepsTitle}</h2>
  <ol class="steps">${t.steps.map(([a, b], i) => `<li><b><span>${i + 1}</span>${a}</b>${b}</li>`).join("")}</ol>
  <p class="note">${t.stepsNote}</p>
  <div class="cols">
    <section><h2>${t.extrasTitle}</h2><table>${t.extras.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join("")}</table></section>
    <section><h2>${t.notTitle}</h2><p>${t.notIncluded}</p><h2>${t.payTitle}</h2><p>${t.pay}</p></section>
  </div>
  <footer>${t.footer}</footer>
</div></body></html>`;

mkdirSync("documents", { recursive: true });
const browser = await puppeteer.launch({ executablePath: chrome });
for (const [lang, t] of Object.entries(text)) {
  const p = await browser.newPage();
  await p.setContent(html(lang, lang === "my" ? wordsOnly(t) : t), { waitUntil: "networkidle0" });
  await p.evaluate(() => document.fonts.ready);
  const out = `documents/Royal-package-${lang}.pdf`;
  await p.pdf({ path: out, format: "A4", printBackground: true, pageRanges: "1" });
  if (process.argv.includes("--png")) {
    await p.setViewport({ width: 794, height: 1123, deviceScaleFactor: 1.3 });
    await p.screenshot({ path: `${process.argv[process.argv.indexOf("--png") + 1]}/royal-${lang}.png` });
  }
  console.log(out);
}
await browser.close();
