"use client";

import { useEffect, useState } from "react";
import { fill } from "@/data/content";
import { contact } from "@/data/studio";
import { readReferral } from "@/lib/referral";
import { Icon } from "./Icons";

/**
 * On the studio page: if the visitor came from a referral link, remember the code,
 * add it to every WhatsApp message to the studio, and say so in a small notice.
 * (The enquiry form adds it as a field by itself.)
 */
export function ReferralCapture({ label, banner, close }: { label: string; banner: string; close: string }) {
  const [code, setCode] = useState<string | null>(null);
  const [open, setOpen] = useState(true);

  useEffect(() => {
    const found = readReferral();
    if (!found) return;
    setCode(found);
    for (const a of document.querySelectorAll<HTMLAnchorElement>(`a[href^="https://wa.me/${contact.phone}"]`)) {
      if (a.dataset.ref) continue;
      // Rebuilt like whatsappLink() (%20 for spaces: WhatsApp can show "+" literally).
      const [base, query = ""] = a.href.split("?text=");
      a.href = `${base}?text=${encodeURIComponent(`${decodeURIComponent(query)}\n${label}: ${found}`)}`;
      a.dataset.ref = found;
    }
  }, [label]);

  if (!code || !open) return null;
  return (
    <div className="fixed inset-x-3 bottom-3 z-50 mx-auto flex max-w-lg items-center gap-3 rounded-2xl border border-gold/40 bg-white/95 px-4 py-3 text-[13.5px] text-ink shadow-[0_18px_40px_-18px_rgb(74_30_38/0.55)] backdrop-blur" role="status">
      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gold-pale text-gold-deep">
        <Icon name="check" className="h-4 w-4" />
      </span>
      <p className="flex-1">{fill(banner, { code })}</p>
      <button type="button" onClick={() => setOpen(false)} className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-ink-soft hover:bg-black/5" aria-label={close}>
        ×
      </button>
    </div>
  );
}
