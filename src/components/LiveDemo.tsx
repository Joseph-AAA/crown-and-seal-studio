"use client";

import Image from "next/image";
import { useState } from "react";
import { demo } from "@/data/studio";
import { buttonClass } from "./Buttons";
import { Icon } from "./Icons";

export function LiveDemo() {
  const [qrOpen, setQrOpen] = useState(false);

  return (
    <section id="demo" className="bg-[linear-gradient(120deg,#4a3352_0%,#6a5272_55%,#9a7189_100%)] px-5 py-20 text-white sm:px-8 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <p className="eyebrow !text-gold-pale">Live demo</p>
          <h2 className="mt-3 font-display text-[2.5rem] leading-tight sm:text-5xl">See a real invitation</h2>
          <p className="mt-3 font-display text-2xl italic text-gold-pale">{demo.couple}</p>
          <p className="mt-5 max-w-lg text-[15.5px] leading-relaxed text-white/85">
            A real wedding in Kuala Lumpur, shared with the couple&apos;s kind permission. Open it on your phone, tap the seal,
            switch languages — exactly what your guests will see.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={demo.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`${buttonClass} bg-white px-7 py-3.5 text-[15px] text-plum hover:bg-gold-pale`}
            >
              Open the demo <Icon name="arrow" className="h-4 w-4" />
            </a>
            {/* On a phone the visitor is already on the right device, so the QR button only shows on larger screens. */}
            <button
              type="button"
              onClick={() => setQrOpen((o) => !o)}
              aria-expanded={qrOpen}
              aria-controls="demo-qr"
              className={`${buttonClass} hidden border border-white/60 px-7 py-3.5 text-[15px] hover:bg-white/10 sm:inline-flex`}
            >
              <Icon name="qr" className="h-4 w-4" /> Scan QR on your phone
            </button>
          </div>
          {qrOpen && (
            <div id="demo-qr" className="mt-6 inline-flex items-center gap-5 rounded-2xl bg-white p-4 text-ink shadow-xl">
              {/* eslint-disable-next-line @next/next/no-img-element -- small static SVG */}
              <img src="/images/demo/demo-qr.svg" alt={`QR code for ${demo.host}`} width={132} height={132} />
              <p className="max-w-[12rem] text-[13.5px] leading-snug text-ink-soft">
                Point your phone camera here to open the invitation.
              </p>
            </div>
          )}
        </div>

        <a
          href={demo.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group block overflow-hidden rounded-2xl bg-[#f4ece6] shadow-[0_40px_80px_-30px_rgb(20_10_20/0.6)]"
          aria-label="Open the live demo invitation"
        >
          <div className="flex items-center gap-2 px-4 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-[#e3c9bd]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#e3c9bd]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#e3c9bd]" />
            <span className="ml-3 truncate rounded-md bg-white px-3 py-1 text-[12px] text-ink-soft">{demo.host}</span>
          </div>
          <div className="relative aspect-[16/10]">
            <Image
              src="/images/demo/desktop-opening.jpg"
              alt="The live demo invitation on a computer screen"
              fill
              sizes="(min-width: 1024px) 600px, 100vw"
              className="object-cover object-top transition duration-500 group-hover:scale-[1.02]"
            />
          </div>
        </a>
      </div>
    </section>
  );
}
