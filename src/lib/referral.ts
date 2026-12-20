import { REFERRAL_CODE } from "@/data/studio";

const KEY = "cs-ref";
/** A ?ref= code is remembered on this device for 4 months (couples plan slowly). */
const KEEP_MS = 120 * 24 * 60 * 60 * 1000;

/**
 * The referral code this visitor came with: from the ?ref= link (then remembered),
 * or remembered from an earlier visit. Browser only.
 */
export function readReferral(): string | null {
  try {
    const fromUrl = new URLSearchParams(window.location.search).get("ref")?.trim().toUpperCase();
    if (fromUrl && REFERRAL_CODE.test(fromUrl)) {
      localStorage.setItem(KEY, JSON.stringify({ code: fromUrl, at: Date.now() }));
      return fromUrl;
    }
    const saved = JSON.parse(localStorage.getItem(KEY) ?? "null") as { code?: string; at?: number } | null;
    if (saved?.code && REFERRAL_CODE.test(saved.code) && Date.now() - (saved.at ?? 0) < KEEP_MS) return saved.code;
  } catch {
    // private mode or blocked storage: no referral
  }
  return null;
}
