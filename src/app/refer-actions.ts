"use server";

import { createClient } from "@supabase/supabase-js";

export type ReferState =
  | { status: "idle" }
  | { status: "invalid"; errors: Partial<Record<"name" | "phone", true>> }
  /** existing: this name + phone already had a code, so it is shown again. */
  | { status: "ok"; code: string; name: string; existing: boolean }
  | { status: "failed" };

/** Letters and digits that can't be mixed up when read aloud or typed (no 0/O, 1/I/L). */
const ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
function newCode(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(4));
  return "CS" + Array.from(bytes, (b) => ALPHABET[b % ALPHABET.length]).join("");
}

/** "Aung  Aung " and "aung aung" are the same person. */
function nameKey(name: string): string {
  return name.normalize("NFC").toLowerCase().replace(/\s+/g, " ").trim();
}

/** Digits only, international form: 012-345 6789 → 60123456789; +95 9… stays 959…. */
function normalisePhone(raw: string): string | null {
  let d = raw.replace(/[\s\-().]/g, "");
  if (d.startsWith("+")) d = d.slice(1);
  else if (d.startsWith("0")) d = "6" + d; // Malaysian local number
  return /^\d{10,15}$/.test(d) ? d : null;
}

function text(form: FormData, key: string, max: number): string {
  const v = form.get(key);
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

/**
 * Public /refer form: gives a referral code for a name + phone number.
 * Same phone + same name → the same code again (people lose them);
 * same phone + a different name → a new code (Malaysian SIMs get recycled).
 * It never says whether some other code exists: codes are checked by the studio at booking.
 */
export async function getReferralCode(_prev: ReferState, form: FormData): Promise<ReferState> {
  if (text(form, "company", 200)) return { status: "failed" }; // honeypot: bots only

  const name = text(form, "name", 80).replace(/\s+/g, " ");
  const phone = normalisePhone(text(form, "phone", 30));
  const errors: Extract<ReferState, { status: "invalid" }>["errors"] = {};
  if (name.length < 2) errors.name = true;
  if (!phone) errors.phone = true;
  if (Object.keys(errors).length || !phone) return { status: "invalid", errors };

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) {
    console.warn("[refer] Supabase is not configured.");
    return { status: "failed" };
  }
  const db = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
  const key_ = nameKey(name);

  const find = () => db.from("studio_referrers").select("code").eq("phone", phone).eq("name_key", key_).maybeSingle();

  const found = await find();
  if (found.error) {
    console.error("[refer] lookup failed:", found.error.message);
    return { status: "failed" };
  }
  if (found.data) return { status: "ok", code: found.data.code, name, existing: true };

  for (let attempt = 0; attempt < 5; attempt++) {
    const code = newCode();
    const { error } = await db.from("studio_referrers").insert({ code, name, name_key: key_, phone });
    if (!error) return { status: "ok", code, name, existing: false };
    if (error.code !== "23505") {
      console.error("[refer] insert failed:", error.message);
      return { status: "failed" };
    }
    // Unique clash: either the same person just submitted twice (return their code),
    // or the random code was taken (try another).
    const again = await find();
    if (again.data) return { status: "ok", code: again.data.code, name, existing: true };
  }
  return { status: "failed" };
}
