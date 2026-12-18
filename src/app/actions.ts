"use server";

import { createClient } from "@supabase/supabase-js";
import { languages, packages } from "@/data/studio";

export type EnquiryState =
  | { status: "idle" }
  | { status: "invalid"; errors: Partial<Record<"names" | "phone" | "weddingDate" | "message", string>> }
  /** Saved, or could not be saved (then the form offers WhatsApp instead). */
  | { status: "sent" | "failed" };

const PACKAGE_IDS = new Set<string>([...packages.map((p) => p.id), "not-sure"]);
const LANGUAGE_CODES = new Set<string>(languages.map((l) => l.code));

function text(form: FormData, key: string, max: number): string {
  const v = form.get(key);
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

/**
 * Public enquiry form. Anyone can submit, so everything is validated here,
 * and rows are written with the server-only service key (the table has
 * row-level security on and no public policies).
 */
export async function sendEnquiry(_prev: EnquiryState, form: FormData): Promise<EnquiryState> {
  // Honeypot: a hidden field people never fill in, but form-filling bots do.
  if (text(form, "company", 200)) return { status: "sent" };

  const names = text(form, "names", 120);
  const weddingDate = text(form, "weddingDate", 10);
  const pkg = text(form, "package", 20);
  const langs = form.getAll("languages").filter((l): l is string => typeof l === "string" && LANGUAGE_CODES.has(l));
  const phoneRaw = text(form, "phone", 30);
  const phone = phoneRaw.replace(/[\s\-()]/g, "");
  const message = text(form, "message", 1500);

  const errors: Extract<EnquiryState, { status: "invalid" }>["errors"] = {};
  if (names.length < 2) errors.names = "Please write your names.";
  if (!/^\+?\d{9,15}$/.test(phone)) errors.phone = "Please enter a phone number we can WhatsApp, e.g. 012-345 6789.";
  if (weddingDate && !/^\d{4}-\d{2}-\d{2}$/.test(weddingDate)) errors.weddingDate = "Please pick a date.";
  if (Object.keys(errors).length) return { status: "invalid", errors };

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) {
    console.warn("[enquiry] Supabase is not configured; the visitor was offered WhatsApp instead.");
    return { status: "failed" };
  }

  const db = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
  const { error } = await db.from("studio_enquiries").insert({
    names,
    wedding_date: weddingDate || null,
    package: PACKAGE_IDS.has(pkg) ? pkg : "not-sure",
    languages: langs,
    phone,
    message: message || null,
  });
  if (error) {
    console.error("[enquiry] insert failed:", error.message);
    return { status: "failed" };
  }
  return { status: "sent" };
}
