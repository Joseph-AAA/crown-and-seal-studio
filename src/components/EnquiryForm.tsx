"use client";

import { startTransition, useActionState, useState } from "react";
import { sendEnquiry, type EnquiryState } from "@/app/actions";
import { languages, packages, whatsappLink } from "@/data/studio";
import { WhatsAppButton } from "./Buttons";
import { Icon } from "./Icons";

const packageOptions = [...packages.map((p) => ({ id: p.id, label: p.name })), { id: "not-sure", label: "Not sure yet" }];

const field =
  "mt-2 w-full rounded-xl border border-line bg-cream px-4 py-3 text-[15px] text-ink placeholder:text-ink-soft/50 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/25";
const chip =
  "cursor-pointer rounded-full border border-line px-4 py-2 text-[13.5px] text-ink-soft transition has-[:checked]:border-maroon has-[:checked]:bg-maroon has-[:checked]:text-white has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-gold";

/** The details the visitor typed, as a WhatsApp message (used if saving fails, or to follow up). */
function summarise(d: FormData): string {
  const pkg = packageOptions.find((p) => p.id === d.get("package"))?.label;
  const langs = d.getAll("languages").map((c) => languages.find((l) => l.code === c)?.english).filter(Boolean);
  return [
    "Hi Crown & Seal Studio! I'd like to make a wedding invitation.",
    d.get("names") && `Names: ${d.get("names")}`,
    d.get("weddingDate") && `Wedding date: ${d.get("weddingDate")}`,
    pkg && `Package: ${pkg}`,
    langs.length > 0 && `Languages: ${langs.join(", ")}`,
    d.get("message") && `Message: ${d.get("message")}`,
  ]
    .filter(Boolean)
    .join("\n");
}

export function EnquiryForm() {
  const [state, action, pending] = useActionState<EnquiryState, FormData>(sendEnquiry, { status: "idle" });
  const [summary, setSummary] = useState("");
  const errors = state.status === "invalid" ? state.errors : {};

  if (state.status === "sent") {
    return (
      <div className="card p-8 text-center sm:p-10" role="status">
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-gold-pale text-gold-deep">
          <Icon name="check" className="h-6 w-6" />
        </span>
        <h3 className="mt-5 font-display text-3xl text-ink">Thank you!</h3>
        <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">
          We&apos;ve received your enquiry and will message you on WhatsApp, usually within a few hours.
        </p>
        <WhatsAppButton className="mt-6" label="Also message us on WhatsApp" message={summary || undefined} />
      </div>
    );
  }

  return (
    <form
      className="card p-7 sm:p-9"
      onSubmit={(e) => {
        // Submitted by hand (not <form action>) so the fields keep what the visitor typed
        // if the server asks for a correction or saving fails.
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        setSummary(summarise(data));
        startTransition(() => action(data));
      }}
    >
      <h3 className="font-display text-[2rem] text-ink">Send an enquiry</h3>

      {state.status === "failed" && (
        <div className="mt-4 rounded-xl border border-[#f1cdd0] bg-[#fbe9e9] p-4 text-[14px] text-maroon" role="alert">
          Sorry, the form couldn&apos;t be sent just now. Please send the same details on WhatsApp — they&apos;re already
          filled in for you.
          <a
            href={whatsappLink(summary || undefined)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 flex w-fit items-center gap-2 font-medium text-whatsapp-deep underline underline-offset-4"
          >
            Send on WhatsApp <Icon name="arrow" className="h-4 w-4" />
          </a>
        </div>
      )}

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <label className="block text-[13.5px] font-medium text-ink">
          Your names
          <input name="names" required maxLength={120} placeholder="e.g. Aung & May" autoComplete="name" className={field}
            aria-invalid={!!errors.names} aria-describedby={errors.names ? "err-names" : undefined} />
          {errors.names && <span id="err-names" className="mt-1.5 block text-[13px] font-normal text-[#a3323d]">{errors.names}</span>}
        </label>
        <label className="block text-[13.5px] font-medium text-ink">
          Wedding date
          <input name="weddingDate" type="date" className={field} aria-invalid={!!errors.weddingDate} />
          {errors.weddingDate && <span className="mt-1.5 block text-[13px] font-normal text-[#a3323d]">{errors.weddingDate}</span>}
        </label>
      </div>

      <fieldset className="mt-6">
        <legend className="text-[13.5px] font-medium text-ink">Package</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {packageOptions.map((p) => (
            <label key={p.id} className={chip}>
              <input type="radio" name="package" value={p.id} defaultChecked={p.id === "not-sure"} className="sr-only" />
              {p.label}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="mt-6">
        <legend className="text-[13.5px] font-medium text-ink">Languages</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {languages.map((l) => (
            <label key={l.code} className={chip} lang={l.code}>
              <input type="checkbox" name="languages" value={l.code} defaultChecked={l.code === "my" || l.code === "en"} className="sr-only" />
              {l.label}
            </label>
          ))}
        </div>
      </fieldset>

      <label className="mt-6 block text-[13.5px] font-medium text-ink">
        WhatsApp number
        <input name="phone" type="tel" inputMode="tel" required maxLength={30} placeholder="01X-XXX XXXX" autoComplete="tel" className={field}
          aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "err-phone" : undefined} />
        {errors.phone && <span id="err-phone" className="mt-1.5 block text-[13px] font-normal text-[#a3323d]">{errors.phone}</span>}
      </label>

      <label className="mt-6 block text-[13.5px] font-medium text-ink">
        Message <span className="font-normal text-ink-soft">(optional)</span>
        <textarea name="message" rows={3} maxLength={1500} placeholder="Anything you'd like us to know…" className={`${field} resize-y`} />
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
        className="mt-8 flex w-full items-center justify-center gap-2 rounded-full bg-maroon px-6 py-4 text-[15px] font-medium text-white transition hover:bg-maroon-soft disabled:opacity-60"
      >
        {pending ? "Sending…" : <>Send enquiry <Icon name="arrow" className="h-4 w-4" /></>}
      </button>
    </form>
  );
}
