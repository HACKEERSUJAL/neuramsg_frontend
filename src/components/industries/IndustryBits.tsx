import { Bubble, PhoneFrame } from "@/components/mockups/Chat";
import { WhatsAppIcon } from "@/components/ui/Brand";
import type { ChatLine, Industry } from "@/data/industries";
import { cn } from "@/lib/cn";

/** Static, readable chat transcript inside the phone frame. */
export function IndustryChat({ lines, title, className }: { lines: ChatLine[]; title: string; className?: string }) {
  return (
    <PhoneFrame title={title} subtitle="Official business account" className={className}>
      {lines.map((l, i) => (
        <Bubble key={i} from={l.from} ticks={l.from === "business" ? "read" : undefined} time={`10:${String(12 + i).padStart(2, "0")}`}>
          <span>{l.text}</span>
          {l.buttons && (
            <span className="-mx-3 -mb-2 mt-2 block divide-y divide-line border-t border-line">
              {l.buttons.map((b) => (
                <span key={b} className="block py-1.5 text-center text-[12.5px] font-semibold text-tick-read">
                  {b}
                </span>
              ))}
            </span>
          )}
        </Bubble>
      ))}
    </PhoneFrame>
  );
}

/** Template preview styled like an approved WhatsApp template. */
export function TemplateCard({ t, className }: { t: Industry["templates"][number]; className?: string }) {
  const parts = t.body.split(/(\{\{\d\}\})/g);
  return (
    <article className={cn("flex h-full flex-col rounded-[var(--radius-card)] bg-white p-5 shadow-1 ring-1 ring-line", className)}>
      <header className="mb-4 flex items-center justify-between gap-3">
        <code className="truncate font-mono text-[12px] text-muted">{t.name}</code>
        <span
          className={cn(
            "shrink-0 rounded-full px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-wider",
            t.category === "Utility" ? "bg-leaf/10 text-leaf" : "bg-vermilion-tint text-vermilion-deep",
          )}
        >
          {t.category}
        </span>
      </header>
      <div className="flex-1 rounded-2xl bg-[#EFE7DD] p-3">
        <div className="rounded-[14px] rounded-tl-[4px] bg-white px-3 py-2.5 text-[14px] leading-relaxed shadow-1">
          {parts.map((p, i) =>
            /\{\{\d\}\}/.test(p) ? (
              <span key={i} className="mx-0.5 rounded bg-marigold/25 px-1 font-mono text-[12px]">
                {p}
              </span>
            ) : (
              <span key={i}>{p}</span>
            ),
          )}
          {t.button && (
            <span className="-mx-3 -mb-2.5 mt-2.5 block border-t border-line py-2 text-center text-[13px] font-semibold text-tick-read">
              {t.button}
            </span>
          )}
        </div>
      </div>
      <p className="mt-3 flex items-center gap-1.5 font-mono text-[11px] text-muted">
        <WhatsAppIcon className="size-3.5 text-[#25D366]" /> Example template, submitted to Meta for approval
      </p>
    </article>
  );
}
