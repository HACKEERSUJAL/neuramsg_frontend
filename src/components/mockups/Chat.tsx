import { LogoSymbol } from "@/components/ui/Brand";
import { cn } from "@/lib/cn";

export type TickState = "sent" | "delivered" | "read";

/** Sent / delivered / read ticks (12×8 glyph). */
export function Ticks({ state, className }: { state: TickState; className?: string }) {
  const color = state === "read" ? "text-tick-read" : "text-muted/70";
  return (
    <span className={cn("inline-flex items-center", color, className)}>
      <svg viewBox="0 0 18 11" width="16" height="10" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M1 5.8 4.6 9.4 12 1.6" strokeLinecap="round" strokeLinejoin="round" />
        {state !== "sent" && <path d="M7.2 8.2 8.4 9.4 15.8 1.6" strokeLinecap="round" strokeLinejoin="round" />}
      </svg>
      <span className="sr-only">{state}</span>
    </span>
  );
}

export function PhoneFrame({
  children,
  className,
  title = "Your Business",
  subtitle = "Business account",
}: {
  children: React.ReactNode;
  className?: string;
  title?: string;
  subtitle?: string;
}) {
  return (
    <div
      className={cn(
        "relative w-[300px] rounded-[44px] bg-ink p-[10px] shadow-3 md:w-[320px]",
        className,
      )}
    >
      <div className="relative flex h-[580px] flex-col overflow-hidden rounded-[34px] bg-[#F4EFE8] md:h-[620px]">
        {/* notch */}
        <div className="absolute left-1/2 top-2 z-10 h-[22px] w-[90px] -translate-x-1/2 rounded-full bg-ink" />
        <div className="flex items-center gap-2.5 border-b border-line bg-white px-4 pb-3 pt-10">
          <span className="grid size-9 place-items-center rounded-full bg-vermilion text-white">
            <LogoSymbol className="size-5" />
          </span>
          <div className="min-w-0 leading-tight">
            <p className="truncate text-[14px] font-semibold">{title}</p>
            <p className="font-mono text-[10px] text-muted">{subtitle}</p>
          </div>
        </div>
        <div className="flex flex-1 flex-col justify-end gap-2 overflow-hidden px-3 py-3">{children}</div>
        <div className="flex items-center gap-2 border-t border-line bg-white px-3 py-2.5">
          <div className="h-8 flex-1 rounded-full bg-paper-2" />
          <span className="grid size-8 place-items-center rounded-full bg-vermilion-strong">
            <svg viewBox="0 0 24 24" className="size-4 text-white" fill="currentColor" aria-hidden>
              <path d="M3.4 20.4 21 12 3.4 3.6 3.4 10.2 15 12 3.4 13.8z" />
            </svg>
          </span>
        </div>
      </div>
    </div>
  );
}

export function Bubble({
  from,
  children,
  time,
  ticks,
  className,
}: {
  from: "business" | "customer";
  children: React.ReactNode;
  time?: string;
  ticks?: TickState;
  className?: string;
}) {
  const biz = from === "business";
  return (
    <div className={cn("flex", biz ? "justify-end" : "justify-start", className)}>
      <div
        className={cn(
          "max-w-[85%] rounded-[var(--radius-bubble)] px-3 py-2 text-[13px] leading-snug shadow-1",
          biz ? "rounded-tr-[4px] bg-vermilion-tint" : "rounded-tl-[4px] bg-white",
        )}
      >
        {children}
        {(time || ticks) && (
          <span className="mt-1 flex items-center justify-end gap-1 font-mono text-[9.5px] text-muted">
            {time}
            {ticks && <Ticks state={ticks} />}
          </span>
        )}
      </div>
    </div>
  );
}

export function QuickReplies({ options }: { options: string[] }) {
  return (
    <div className="mt-2 -mx-3 -mb-2 divide-y divide-line border-t border-line">
      {options.map((o) => (
        <div key={o} className="py-1.5 text-center text-[12.5px] font-semibold text-vermilion-strong">
          {o}
        </div>
      ))}
    </div>
  );
}

export function VarChip({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-md bg-marigold/25 px-1.5 py-0.5 font-mono text-[11px] text-ink">{`{{${children}}}`}</span>
  );
}

export function TypingDots() {
  return (
    <div className="flex justify-start">
      <div className="flex gap-1 rounded-[var(--radius-bubble)] rounded-tl-[4px] bg-white px-3 py-3 shadow-1">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="size-1.5 rounded-full bg-muted"
            style={{ animation: `typing-dot 1s ${i * 0.15}s infinite` }}
          />
        ))}
      </div>
    </div>
  );
}
