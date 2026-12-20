"use client";

import { startTransition, useActionState, useEffect, useRef, useState } from "react";
import { getReferralCode, type ReferState } from "@/app/refer-actions";
import { fill, type Content, type Locale } from "@/data/content";
import { referralLink, referralMax, whatsappLink } from "@/data/studio";
import { CARD_H, CARD_W, drawReferralCard } from "@/lib/drawReferralCard";
import { buttonClass } from "./Buttons";
import { Icon, WhatsAppIcon } from "./Icons";

const field =
  "mt-2 w-full rounded-xl border border-line bg-cream px-4 py-3 text-[15px] text-ink placeholder:text-ink-soft/50 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/25";

type Refer = Content["refer"];

export function ReferForm({ t, locale, generalMessage }: { t: Refer; locale: Locale; generalMessage: string }) {
  const [state, action, pending] = useActionState<ReferState, FormData>(getReferralCode, { status: "idle" });
  // "Make a code for someone else" hides this result (a new submit gives a new state object).
  const [hidden, setHidden] = useState<ReferState | null>(null);
  const errors = state.status === "invalid" ? state.errors : {};

  if (state.status === "ok" && state !== hidden) {
    return <ReferResult t={t} locale={locale} code={state.code} name={state.name} existing={state.existing} onAnother={() => setHidden(state)} />;
  }

  return (
    <form
      className="card p-7 sm:p-9"
      onSubmit={(e) => {
        // Submitted by hand so the fields keep what was typed if something needs fixing.
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        startTransition(() => action(data));
      }}
    >
      <h2 className="font-display text-[2rem] leading-tight text-ink [[lang=my]_&]:text-[1.55rem]">{t.form.title}</h2>

      {state.status === "failed" && (
        <div className="mt-4 rounded-xl border border-[#f1cdd0] bg-[#fbe9e9] p-4 text-[14px] text-maroon" role="alert">
          {t.form.failed}{" "}
          <a href={whatsappLink(generalMessage)} target="_blank" rel="noopener noreferrer" className="font-medium text-whatsapp-deep underline underline-offset-4">
            WhatsApp
          </a>
        </div>
      )}

      <label className="mt-6 block text-[13.5px] font-medium text-ink">
        {t.form.name}
        <input name="name" required maxLength={80} placeholder={t.form.namePlaceholder} autoComplete="name" className={field}
          aria-invalid={!!errors.name} aria-describedby={errors.name ? "err-name" : undefined} />
        {errors.name && <span id="err-name" className="mt-1.5 block text-[13px] font-normal text-[#a3323d]">{t.form.errors.name}</span>}
      </label>

      <label className="mt-5 block text-[13.5px] font-medium text-ink">
        {t.form.phone}
        <input name="phone" type="tel" inputMode="tel" required maxLength={30} placeholder="01X-XXX XXXX" autoComplete="tel" className={field}
          aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "err-phone" : "hint-phone"} />
        {errors.phone ? (
          <span id="err-phone" className="mt-1.5 block text-[13px] font-normal text-[#a3323d]">{t.form.errors.phone}</span>
        ) : (
          <span id="hint-phone" className="mt-1.5 block text-[13px] font-normal text-ink-soft">{t.form.phoneHint}</span>
        )}
      </label>

      {/* Honeypot for bots — hidden from people and screen readers. */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label>
          Company <input name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <button
        type="submit"
        disabled={pending}
        className="mt-7 flex w-full items-center justify-center gap-2 rounded-full bg-maroon px-6 py-4 text-[15px] font-medium text-white transition hover:bg-maroon-soft disabled:opacity-60"
      >
        {pending ? t.form.working : <>{t.form.submit} <Icon name="arrow" className="h-4 w-4" /></>}
      </button>
      <p className="mt-5 text-[12.5px] leading-relaxed text-ink-soft">{t.form.privacy}</p>
    </form>
  );
}

function ReferResult({ t, locale, code, name, existing, onAnother }: {
  t: Refer;
  locale: Locale;
  code: string;
  name: string;
  existing: boolean;
  onAnother: () => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [image, setImage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const link = referralLink(code, locale);
  const message = fill(t.shareMessage, { code, link, maxDiscount: referralMax.discount });
  const fileName = `Crown-and-Seal-referral-${code}.png`;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const card = {
      gift: t.card.gift,
      useCode: t.card.useCode,
      save: fill(t.card.save, { maxDiscount: referralMax.discount }),
      from: t.card.from,
      scan: t.card.scan,
    };
    let cancelled = false;
    drawReferralCard(canvas, code, name, link, card).then(() => {
      if (!cancelled) setImage(canvas.toDataURL("image/png"));
    });
    return () => {
      cancelled = true;
    };
  }, [code, name, link, t]);

  async function share() {
    const canvas = canvasRef.current;
    const blob = canvas && (await new Promise<Blob | null>((r) => canvas.toBlob(r, "image/png")));
    const file = blob && new File([blob], fileName, { type: "image/png" });
    if (file && navigator.canShare?.({ files: [file] })) {
      try {
        await navigator.share({ files: [file], text: message });
        return;
      } catch {
        return; // closed the share sheet
      }
    }
    window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, "_blank", "noopener");
  }

  return (
    <div className="card p-7 text-center sm:p-9" role="status">
      <h2 className="font-display text-[2rem] leading-tight text-ink [[lang=my]_&]:text-[1.55rem]">{existing ? t.result.existingTitle : t.result.newTitle}</h2>
      <p className="mt-2 text-[14.5px] text-ink-soft">{t.result.text}</p>
      <p className="mt-5 text-[2.4rem] font-normal leading-none tracking-[0.16em] text-maroon" lang="en">{code}</p>

      <canvas ref={canvasRef} width={CARD_W} height={CARD_H} className="hidden" aria-hidden="true" />
      <div className="mx-auto mt-6 aspect-[4/5] w-full max-w-[19rem] overflow-hidden rounded-2xl bg-maroon/10 shadow-[0_24px_50px_-24px_rgb(74_30_38/0.6)]">
        {/* eslint-disable-next-line @next/next/no-img-element -- a drawn data URL, nothing to optimise */}
        {image && <img src={image} alt={`${t.card.useCode}: ${code}`} className="h-full w-full" />}
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <a href={image ?? undefined} download={fileName} className={`${buttonClass} bg-maroon px-6 py-3.5 text-[15px] text-white hover:bg-maroon-soft ${image ? "" : "pointer-events-none opacity-60"}`}>
          <Icon name="arrow" className="h-4 w-4 rotate-90" /> {t.result.download}
        </a>
        <button type="button" onClick={share} disabled={!image} className={`${buttonClass} border border-maroon px-6 py-3.5 text-[15px] text-maroon hover:bg-maroon hover:text-white disabled:opacity-60`}>
          {t.result.share}
        </button>
        <a href={`https://wa.me/?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer" className={`${buttonClass} bg-whatsapp px-6 py-3.5 text-[15px] text-white hover:bg-whatsapp-deep`}>
          <WhatsAppIcon className="h-4 w-4" /> {t.result.shareWhatsapp}
        </a>
        <button
          type="button"
          onClick={() => navigator.clipboard?.writeText(link).then(() => { setCopied(true); setTimeout(() => setCopied(false), 2000); })}
          className={`${buttonClass} border border-line px-6 py-3.5 text-[15px] text-ink-soft hover:border-gold hover:text-maroon`}
        >
          {copied ? t.result.copied : t.result.copyLink}
        </button>
      </div>
      <p className="mt-4 break-all text-[13px] text-ink-soft" lang="en">{link}</p>
      <button type="button" onClick={onAnother} className="mt-5 text-[14px] text-gold-deep underline underline-offset-4">
        {t.result.another}
      </button>
    </div>
  );
}
