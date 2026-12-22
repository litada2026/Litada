import { MessageCircle, Phone } from "lucide-react";

import { contact } from "@/data/site-data";

/**
 * Zalo and call buttons fixed to the bottom-left of every page, opposite the chat.
 * Renders nothing until a real number is set in data/site-data.ts.
 */
export function QuickContact() {
  if (!contact.zalo && !contact.phone) return null;
  return (
    <div className="fixed bottom-5 left-5 z-[55] flex flex-col gap-2.5 print:hidden">
      {contact.zalo && (
        <a
          href={`https://zalo.me/${contact.zalo}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Nhắn Zalo cho LITADA"
          className="flex items-center gap-2 rounded-full bg-[#0068ff] py-2.5 pl-3 pr-4 text-sm font-semibold text-white shadow-lg shadow-[#0068ff]/30 hover:brightness-110"
        >
          <MessageCircle aria-hidden className="h-5 w-5" />
          Zalo
        </a>
      )}
      {contact.phone && (
        <a
          href={`tel:${contact.phone}`}
          aria-label={`Gọi LITADA ${contact.phone}`}
          className="flex items-center gap-2 rounded-full bg-ink py-2.5 pl-3 pr-4 text-sm font-semibold text-white shadow-lg shadow-ink/30 hover:bg-cobalt"
        >
          <Phone aria-hidden className="h-5 w-5" />
          Gọi ngay
        </a>
      )}
    </div>
  );
}
