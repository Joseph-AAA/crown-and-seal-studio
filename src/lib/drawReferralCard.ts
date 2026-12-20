import QRCode from "qrcode";

/** The card's words, already in the page's language. */
export interface CardText {
  gift: string;
  useCode: string;
  save: string;
  from: string;
  scan: string;
}

export const CARD_W = 1080;
export const CARD_H = 1350;

/** The page's fonts (next/font gives them generated family names, kept in CSS variables). */
function fonts() {
  const css = getComputedStyle(document.documentElement);
  const v = (name: string) => css.getPropertyValue(name).trim();
  const myanmar = v("--font-noto-myanmar") || "serif";
  return {
    display: `${v("--font-cormorant") || "Georgia"}, ${myanmar}, serif`,
    script: `${v("--font-pinyon") || "cursive"}, cursive`,
    sans: `${v("--font-jost") || "sans-serif"}, ${myanmar}, sans-serif`,
  };
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

/** Centre text, wrapping at spaces to fit maxWidth; returns the y after the last line. */
function wrapCentered(ctx: CanvasRenderingContext2D, text: string, y: number, maxWidth: number, lineHeight: number): number {
  const words = text.split(" ");
  let line = "";
  for (const word of words) {
    const next = line ? `${line} ${word}` : word;
    if (ctx.measureText(next).width > maxWidth && line) {
      ctx.fillText(line, CARD_W / 2, y);
      y += lineHeight;
      line = word;
    } else line = next;
  }
  ctx.fillText(line, CARD_W / 2, y);
  return y + lineHeight;
}

/** Letter-spaced text drawn one character at a time (canvas letterSpacing isn't everywhere yet). */
function spaced(ctx: CanvasRenderingContext2D, text: string, y: number, spacing: number) {
  const widths = [...text].map((ch) => ctx.measureText(ch).width);
  const total = widths.reduce((a, b) => a + b, 0) + spacing * (text.length - 1);
  let x = CARD_W / 2 - total / 2;
  ctx.textAlign = "left";
  [...text].forEach((ch, i) => {
    ctx.fillText(ch, x, y);
    x += widths[i] + spacing;
  });
  ctx.textAlign = "center";
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

/** Draws the referral card (1080 × 1350, good for WhatsApp and status) onto the canvas. */
export async function drawReferralCard(canvas: HTMLCanvasElement, code: string, name: string, link: string, t: CardText) {
  canvas.width = CARD_W;
  canvas.height = CARD_H;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const f = fonts();

  // Make sure every font (incl. Burmese, which loads only when needed) is ready before drawing.
  const all = [t.gift, t.useCode, t.save, t.from, t.scan, code].join(" ");
  await Promise.all([
    document.fonts.load(`500 40px ${f.display}`, all),
    document.fonts.load(`italic 500 40px ${f.display}`, all),
    document.fonts.load(`400 40px ${f.sans}`, all),
    document.fonts.load(`500 40px ${f.sans}`, all),
  ]).catch(() => undefined);
  const [logo, qr] = await Promise.all([
    loadImage("/images/logo-light.png"),
    QRCode.toDataURL(link, { margin: 0, width: 460, color: { dark: "#4a1e26", light: "#ffffff" }, errorCorrectionLevel: "M" }).then(loadImage),
  ]);

  // Background: maroon with a soft gold glow, and a thin gold frame.
  const bg = ctx.createLinearGradient(0, 0, 0, CARD_H);
  bg.addColorStop(0, "#5a2731");
  bg.addColorStop(1, "#33121a");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, CARD_W, CARD_H);
  const glow = ctx.createRadialGradient(CARD_W / 2, 600, 40, CARD_W / 2, 600, 620);
  glow.addColorStop(0, "rgba(201,160,99,0.22)");
  glow.addColorStop(1, "rgba(201,160,99,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, CARD_W, CARD_H);
  ctx.strokeStyle = "rgba(217,191,147,0.6)";
  ctx.lineWidth = 3;
  roundRect(ctx, 36, 36, CARD_W - 72, CARD_H - 72, 40);
  ctx.stroke();

  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";

  // Logo
  const logoW = 470;
  const logoH = (logo.height / logo.width) * logoW;
  ctx.drawImage(logo, (CARD_W - logoW) / 2, 92, logoW, logoH);

  // "A gift for your wedding"
  ctx.fillStyle = "#e2bd7f";
  ctx.font = `500 34px ${f.sans}`;
  ctx.fillText(t.gift, CARD_W / 2, 340);

  // Coupon box with the code
  ctx.setLineDash([14, 10]);
  ctx.strokeStyle = "rgba(226,189,127,0.75)";
  ctx.lineWidth = 3;
  roundRect(ctx, 150, 385, CARD_W - 300, 235, 28);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = "rgba(255,255,255,0.78)";
  ctx.font = `italic 500 40px ${f.display}`;
  ctx.fillText(t.useCode, CARD_W / 2, 450);
  ctx.fillStyle = "#fff6e6";
  // Plain font for the code: every digit the same height (the serif's 7 drops below the line).
  ctx.font = `400 116px ${f.sans}`;
  spaced(ctx, code, 572, 22);

  // "Save up to RM 70 …" and "from Aung Aung"
  ctx.fillStyle = "#fbf6ef";
  ctx.font = `400 36px ${f.sans}`;
  let y = wrapCentered(ctx, t.save, 700, 800, 50);
  ctx.fillStyle = "#e2bd7f";
  ctx.font = `italic 500 42px ${f.display}`;
  y = wrapCentered(ctx, t.from.replace("{name}", name), y + 10, 800, 54);

  // QR code on a white tile, then the link
  const tile = 280;
  const ty = Math.max(y + 20, 870);
  ctx.fillStyle = "#ffffff";
  roundRect(ctx, (CARD_W - tile) / 2, ty, tile, tile, 24);
  ctx.fill();
  ctx.drawImage(qr, (CARD_W - 236) / 2, ty + 22, 236, 236);
  ctx.fillStyle = "rgba(251,246,239,0.7)";
  ctx.font = `400 26px ${f.sans}`;
  ctx.fillText(t.scan, CARD_W / 2, ty + tile + 44);
  ctx.fillStyle = "#f3dfbb";
  ctx.font = `500 28px ${f.sans}`;
  ctx.fillText(link.replace(/^https:\/\//, ""), CARD_W / 2, ty + tile + 82);
}
