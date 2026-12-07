"use client";

import { useEffect, useState } from "react";
import { ArrowUp, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons";
import { site, defaultWhatsAppMessage, whatsappLink } from "@/data/site";
import { cn } from "@/lib/utils";

export function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed bottom-5 right-4 z-40 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
        className={cn(
          "flex h-10 w-10 items-center justify-center rounded-full border border-forest-900/15 bg-cream text-forest-900 shadow-lg transition-all duration-300 hover:bg-white",
          showTop ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-2 opacity-0",
        )}
      >
        <ArrowUp className="h-4 w-4" />
      </button>

      <a
        href={site.phoneHref}
        aria-label={`Call Al Tamimi Travels on ${site.phone}`}
        className="group flex h-11 w-11 items-center justify-center rounded-full bg-forest-800 text-white shadow-[0_16px_40px_-16px_rgba(5,26,20,0.8)] transition-all hover:-translate-y-0.5 hover:bg-forest-700 sm:h-12 sm:w-12"
      >
        <Phone className="h-5 w-5" />
      </a>

      <a
        href={whatsappLink(defaultWhatsAppMessage)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Al Tamimi Travels on WhatsApp"
        className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_18px_45px_-14px_rgba(37,211,102,0.8)] transition-transform hover:scale-105 animate-pulse-ring sm:h-16 sm:w-16"
      >
        <WhatsAppIcon className="h-7 w-7" />
        <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-full bg-forest-950 px-3.5 py-2 text-[0.72rem] font-semibold text-white opacity-0 shadow-xl transition-opacity group-hover:opacity-100 lg:block">
          Chat with a Kerala expert
        </span>
        <span className="absolute -right-0.5 -top-0.5 h-3.5 w-3.5 rounded-full border-2 border-cream bg-gold" />
      </a>
    </div>
  );
}
