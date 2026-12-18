import { whatsappLink } from "@/data/studio";
import { WhatsAppIcon } from "./Icons";

export const buttonClass =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold";

/** Opens the studio's WhatsApp chat with a pre-filled message. The number is never shown. */
export function WhatsAppButton({
  message,
  label,
  size = "md",
  iconOnlyOnPhone = false,
  className = "",
}: {
  message: string;
  label: string;
  size?: "sm" | "md";
  /** Header on small phones: just the WhatsApp icon (label kept for screen readers). */
  iconOnlyOnPhone?: boolean;
  className?: string;
}) {
  const sz = size === "sm" ? "px-5 py-2.5 text-sm" : "px-7 py-3.5 text-[15px]";
  return (
    <a
      href={whatsappLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={iconOnlyOnPhone ? label : undefined}
      className={`${buttonClass} ${sz} ${iconOnlyOnPhone ? "max-[420px]:px-3" : ""} bg-whatsapp text-white shadow-[0_10px_24px_-10px_rgb(34_164_90/0.7)] hover:bg-whatsapp-deep ${className}`}
    >
      <WhatsAppIcon className={size === "sm" ? "h-4 w-4" : "h-5 w-5"} />
      <span className={iconOnlyOnPhone ? "max-[420px]:sr-only" : ""}>{label}</span>
    </a>
  );
}
