import { MessageCircle, Phone } from "lucide-react";

import { contact } from "@/data/site-data";
import { getDictionary, getLocale } from "@/lib/dictionary";
import { fill } from "@/lib/i18n";

/**
 * Zalo and call buttons fixed to the bottom-left of every page, opposite the chat.
 * Renders nothing until a real number is set in data/site-data.ts.
 */
export async function QuickContact() {
  // Zalo is a Vietnamese app: foreign visitors get the call button only.
  const zalo = (await getLocale()) === "vi" ? contact.zalo : "";
  if (!zalo && !contact.phone) return null;
  const t = (await getDictionary()).quickContact;
  return (
    <div className="fixed bottom-5 left-5 z-[55] flex flex-col gap-2.5 print:hidden">
      {zalo && (
        <a
          href={`https://zalo.me/${zalo}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t.zaloLabel}
          className="flex items-center gap-2 rounded-full bg-[#0068ff] py-2.5 pl-3 pr-4 text-sm font-semibold text-white shadow-lg shadow-[#0068ff]/30 hover:brightness-110"
        >
          <MessageCircle aria-hidden className="h-5 w-5" />
          Zalo
        </a>
      )}
      {contact.phone && (
        <a
          href={`tel:${contact.phone}`}
          aria-label={fill(t.callLabel, { phone: contact.phone })}
          className="flex items-center gap-2 rounded-full bg-ink py-2.5 pl-3 pr-4 text-sm font-semibold text-white shadow-lg shadow-ink/30 hover:bg-cobalt"
        >
          <Phone aria-hidden className="h-5 w-5" />
          {t.call}
        </a>
      )}
    </div>
  );
}
