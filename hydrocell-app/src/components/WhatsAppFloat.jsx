import { WHATSAPP_FLOAT } from "../data/content";
import { WhatsappIcon } from "./ui";

export default function WhatsAppFloat() {
  return (
    <a
      href={WHATSAPP_FLOAT}
      target="_blank"
      rel="noopener"
      aria-label="Escríbenos por WhatsApp"
      className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-[90] w-[72px] h-[72px] sm:w-24 sm:h-24 rounded-[10px] bg-[#25d366] grid place-items-center shadow-[0_14px_34px_-8px_rgba(37,211,102,.75)] transition-colors hover:bg-[#1ebe5d]"
    >
      <WhatsappIcon className="w-11 h-11 sm:w-14 sm:h-14 text-white" />
    </a>
  );
}
