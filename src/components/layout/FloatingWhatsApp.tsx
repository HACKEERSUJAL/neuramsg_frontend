"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { whatsappLink } from "@/config/site";
import { WhatsAppIcon } from "@/components/ui/Brand";
import { cn } from "@/lib/cn";

/** M-15: WhatsApp-green chat button. Appears after 320px; hides while a [data-cta-band] or the footer is in view. */
export function FloatingWhatsApp() {
  const [past, setPast] = useState(false);
  const pathname = usePathname();
  const [blockers, setBlockers] = useState(0);

  useEffect(() => {
    const onScroll = () => setPast(window.scrollY > 320);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // Re-armed per route: the observer's first callback reports every target, so the count resets itself.
    const inView = new Set<Element>();
    const bands = document.querySelectorAll("[data-cta-band], footer");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? inView.add(e.target) : inView.delete(e.target)));
        setBlockers(inView.size);
      },
      { threshold: 0.05 },
    );
    bands.forEach((b) => io.observe(b));
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, [pathname]);

  const show = past && blockers === 0;

  return (
    <a
      href={whatsappLink("demo")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with NeuraMsg on WhatsApp (opens WhatsApp)"
      tabIndex={show ? 0 : -1}
      aria-hidden={!show}
      className={cn(
        "group fixed z-40 flex items-center gap-3",
        "bottom-[max(16px,env(safe-area-inset-bottom))] right-4 md:bottom-6 md:right-6",
        "transition-[opacity,transform] duration-[var(--dur-slow)] ease-[var(--ease-pop)]",
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0",
      )}
    >
      {/* Desktop label */}
      <span className="hidden translate-x-2 items-center gap-2 rounded-full bg-white py-2.5 pl-4 pr-5 text-[14px] font-semibold text-ink opacity-0 shadow-2 ring-1 ring-line transition-[opacity,transform] duration-[var(--dur-base)] group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 md:flex">
        <span className="relative flex size-2">
          <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-70 motion-reduce:hidden" />
          <span className="relative size-2 rounded-full bg-[#25D366]" />
        </span>
        Book a demo on WhatsApp
      </span>

      <span className="relative grid size-[60px] place-items-center rounded-full bg-gradient-to-br from-[#2BE06F] to-[#14A44D] text-white shadow-[0_12px_30px_-8px_rgb(20_164_77/0.65)] ring-4 ring-white/70 transition-transform duration-[var(--dur-base)] ease-[var(--ease-pop)] group-hover:scale-105 group-active:scale-95">
        <span className="absolute inset-0 rounded-full bg-[#25D366] [animation:wa-pulse_2.4s_ease-out_infinite] motion-reduce:hidden" />
        <WhatsAppIcon className="relative size-[30px]" />
        <span className="absolute -right-0.5 -top-0.5 grid size-5 place-items-center rounded-full bg-vermilion-strong font-mono text-[10px] font-bold ring-2 ring-white">
          1
        </span>
      </span>
    </a>
  );
}
