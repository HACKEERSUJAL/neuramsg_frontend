"use client";

import { useState, useSyncExternalStore } from "react";
import { X } from "lucide-react";
import { whatsappLink } from "@/config/site";

const KEY = "nm-annc-dismissed-v1";

const subscribe = (cb: () => void) => {
  window.addEventListener("storage", cb);
  return () => window.removeEventListener("storage", cb);
};

export function AnnouncementBar() {
  // Server render shows the bar; the client hides it if it was dismissed before.
  const dismissed = useSyncExternalStore(
    subscribe,
    () => localStorage.getItem(KEY) === "1",
    () => false,
  );
  const [closed, setClosed] = useState(false);
  if (dismissed || closed) return null;

  return (
    <div className="bg-ink text-paper on-night">
      <div className="container-x flex min-h-8 items-center justify-center gap-3 py-1.5">
        <p className="mono-label text-center text-[11px] md:text-xs">
          Early access is open · Free onboarding call ·{" "}
          <a
            href={whatsappLink("demo")}
            target="_blank"
            rel="noopener noreferrer"
            className="text-vermilion-bright underline underline-offset-4"
          >
            Book a demo →
          </a>
        </p>
        <button
          type="button"
          aria-label="Dismiss announcement"
          onClick={() => {
            localStorage.setItem(KEY, "1");
            setClosed(true);
          }}
          className="grid size-6 shrink-0 place-items-center rounded-full text-on-night-muted hover:text-paper"
        >
          <X className="size-3.5" aria-hidden />
        </button>
      </div>
    </div>
  );
}
