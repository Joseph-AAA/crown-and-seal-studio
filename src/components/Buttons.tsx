import { callLink, whatsappLink } from "@/data/studio";
import { Icon, WhatsAppIcon } from "./Icons";

const base =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold";

/** Opens the studio's WhatsApp chat with a pre-filled message. The number is never shown. */
export function WhatsAppButton({
  message,
  label = "WhatsApp us",
  size = "md",
  className = "",
}: {
  message?: string;
  label?: string;
  size?: "sm" | "md";
  className?: string;
}) {
  const sz = size === "sm" ? "px-5 py-2.5 text-sm" : "px-7 py-3.5 text-[15px]";
  return (
    <a
      href={whatsappLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} ${sz} bg-whatsapp text-white shadow-[0_10px_24px_-10px_rgb(34_164_90/0.7)] hover:bg-whatsapp-deep ${className}`}
    >
      <WhatsAppIcon className={size === "sm" ? "h-4 w-4" : "h-5 w-5"} />
      {label}
    </a>
  );
}

/** Dials the studio. The number is never shown. */
export function CallButton({ className = "" }: { className?: string }) {
  return (
    <a href={callLink} className={`${base} px-7 py-3.5 text-[15px] bg-maroon text-white hover:bg-maroon-soft ${className}`}>
      <Icon name="phone" className="h-5 w-5" />
      Call us
    </a>
  );
}

export const buttonClass = base;
