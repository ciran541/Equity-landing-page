"use client";

import { FaWhatsapp } from "react-icons/fa6";
import { whatsappHref } from "@/data/site";
import { track } from "@/lib/track";

export function WhatsAppLink({
  message,
  className,
  iconSize = 18,
  label,
  children,
}: {
  message: string;
  className?: string;
  iconSize?: number;
  /** Accessible name, for when the link shows only the icon. */
  label?: string;
  children?: React.ReactNode;
}) {
  return (
    <a
      href={whatsappHref(message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      onClick={track.contact}
      className={className}
    >
      <FaWhatsapp size={iconSize} className="shrink-0 text-[#1DA851]" aria-hidden />
      {children}
    </a>
  );
}
