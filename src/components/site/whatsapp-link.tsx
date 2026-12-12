import { MessageCircle } from "lucide-react";
import type { ReactNode } from "react";

import { siteConfig } from "@/lib/site-config";
import { whatsappLink } from "@/lib/site-rules";

type Props = {
  purpose: keyof typeof siteConfig.whatsapp.messages;
  className: string;
  children: ReactNode;
  showIcon?: boolean;
  onClick?: () => void;
};

/** Opens WhatsApp with the academy number and the prefilled message for this purpose. */
export function WhatsappLink({ purpose, className, children, showIcon = true, onClick }: Props) {
  return (
    <a
      href={whatsappLink(siteConfig.whatsapp.number, siteConfig.whatsapp.messages[purpose])}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      {...(onClick ? { onClick } : {})}
    >
      {showIcon ? <MessageCircle className="size-5 shrink-0" aria-hidden="true" /> : null}
      {children}
    </a>
  );
}
