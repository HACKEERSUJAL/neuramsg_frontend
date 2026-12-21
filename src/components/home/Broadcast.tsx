"use client";

import { useRef, useState } from "react";
import { useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { FileSpreadsheet } from "lucide-react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { WhatsAppButton } from "@/components/ui/Button";
import { Ticks, VarChip, type TickState } from "@/components/mockups/Chat";
import { cn } from "@/lib/cn";

const rows = [
  { name: "Ananya", phone: "98•••• 4210", city: "Pune", offer: "20% off kurtas" },
  { name: "Rahul", phone: "99•••• 1187", city: "Surat", offer: "20% off kurtas" },
  { name: "Fatima", phone: "97•••• 6602", city: "Hyderabad", offer: "Free delivery" },
  { name: "Harpreet", phone: "98•••• 3349", city: "Ludhiana", offer: "20% off kurtas" },
  { name: "Karthik", phone: "90•••• 7725", city: "Chennai", offer: "Free delivery" },
  { name: "Meera", phone: "93•••• 0918", city: "Jaipur", offer: "20% off kurtas" },
  { name: "Arjun", phone: "88•••• 5531", city: "Indore", offer: "Free delivery" },
  { name: "Sneha", phone: "70•••• 2264", city: "Kochi", offer: "20% off kurtas" },
];
const BUBBLES = 5; // how many land in the phone

const captions = [
  "Upload the Excel sheet you already have.",
  "Match columns to your template: {{name}}, {{offer}}.",
  "NeuraMsg sends to everyone who opted in, at a safe pace.",
  "Delivered. Read. Replied.",
];

/** clamp((p - a) / (b - a), 0, 1) */
const seg = (p: number, a: number, b: number) => Math.min(1, Math.max(0, (p - a) / (b - a)));

export function Broadcast() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [p, setP] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => setP(Math.round(v * 400) / 400));

  return (
    <section id="the-fix" aria-labelledby="broadcast-title" className="relative bg-paper-2">
      {/* Desktop: pinned, scroll-scrubbed stage (M-5) */}
      <div ref={ref} className="hidden lg:block lg:h-[250vh] motion-reduce:lg:hidden">
      <div className="lg:sticky lg:top-0 lg:flex lg:h-svh lg:flex-col lg:justify-center">
        <div className="container-x pt-[calc(var(--header-h)+8px)]">
          <Heading />
          <Stage p={reduce ? 1 : p} />
          <div className="mt-6 flex items-end justify-between gap-8">
            <ol className="relative h-6 flex-1">
              {captions.map((c, i) => {
                const active = Math.min(3, Math.floor((reduce ? 1 : p) * 4 + 0.0001)) === i;
                return (
                  <li
                    key={c}
                    className={cn(
                      "absolute inset-0 font-mono text-sm transition-[opacity,transform] duration-[var(--dur-base)]",
                      active ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0",
                    )}
                    aria-hidden={!active}
                  >
                    <span className="text-vermilion-strong">0{i + 1}</span> {c}
                  </li>
                );
              })}
            </ol>
            <div className="h-1 w-48 overflow-hidden rounded-full bg-line">
              <div className="h-full origin-left bg-vermilion" style={{ transform: `scaleX(${reduce ? 1 : p})` }} />
            </div>
          </div>
        </div>
      </div>
      </div>

      {/* Mobile / tablet / reduced motion: composed final frame + steps */}
      <div className="container-x section-y lg:hidden motion-reduce:lg:block">
        <Heading />
        <div className="mt-8 overflow-x-auto no-scrollbar">
          <div className="min-w-[680px]">
            <Stage p={1} />
          </div>
        </div>
        <ol className="mt-8 grid gap-4 md:grid-cols-2">
          {captions.map((c, i) => (
            <li key={c} className="rounded-[var(--radius-card)] bg-white p-5 shadow-1">
              <span className="font-mono text-sm text-vermilion-strong">0{i + 1}</span>
              <p className="mt-2 text-[17px]">{c}</p>
            </li>
          ))}
        </ol>
      </div>

      <div className="container-x pb-20 text-center lg:pb-28">
        <p className="mb-4 text-lg font-medium">Want to see it with your own list?</p>
        <WhatsAppButton />
      </div>
    </section>
  );
}

function Heading() {
  return (
    <div className="mb-8 flex flex-col gap-2 lg:mb-6">
      <Eyebrow num="03" className="mb-2">
        The fix
      </Eyebrow>
      <h2 id="broadcast-title" className="display display-m max-w-[22ch] lg:text-[clamp(2rem,3.4vw,3.25rem)]">
        One sheet in. Every customer reached.
      </h2>
    </div>
  );
}

function Stage({ p }: { p: number }) {
  const fill = seg(p, 0, 0.18); // rows fill in
  const map = seg(p, 0.2, 0.38); // column → variable lines draw
  const sendStart = 0.4;
  const sendEnd = 0.74;
  const tickPhase = seg(p, 0.76, 0.98);

  const rowsVisible = Math.ceil(fill * rows.length);
  const sentCount = Math.floor(seg(p, sendStart, sendEnd) * (rows.length + 0.999));
  const readCount = Math.round(tickPhase * 6);

  return (
    <div className="relative grid grid-cols-12 items-center gap-6" aria-hidden>
      {/* Excel grid */}
      <div className="col-span-5 overflow-hidden rounded-[var(--radius-card)] bg-white shadow-2 ring-1 ring-line">
        <div className="flex items-center gap-2 border-b border-line px-4 py-2.5">
          <FileSpreadsheet className="size-4 text-leaf" />
          <span className="font-mono text-[11px]">diwali-customers.xlsx</span>
        </div>
        <table className="w-full table-fixed border-collapse text-[12.5px]">
          <thead>
            <tr className="bg-paper-2 font-mono text-[10px] uppercase tracking-wider text-muted">
              <th className="w-7 border-r border-line py-1.5 font-normal" />
              {["Name", "Phone", "City", "Offer"].map((h) => {
                const mapped = h === "Name" || h === "Offer";
                return (
                  <th
                    key={h}
                    className={cn(
                      "border-r border-line px-2 py-1.5 text-left font-normal transition-colors last:border-r-0",
                      mapped && map > 0 && "bg-marigold/30 text-ink",
                    )}
                  >
                    {h}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => {
              const shown = i < rowsVisible;
              const sent = i < sentCount;
              return (
                <tr
                  key={r.name}
                  className="border-t border-line transition-[opacity,transform] duration-[var(--dur-base)] ease-[var(--ease-out)]"
                  style={{
                    opacity: !shown ? 0 : sent ? 0.35 : 1,
                    transform: !shown ? "translateY(6px)" : sent ? "translateX(10px)" : "none",
                  }}
                >
                  <td className="border-r border-line text-center font-mono text-[10px] text-muted">{i + 2}</td>
                  <td className="truncate border-r border-line px-2 py-1.5 font-medium">{r.name}</td>
                  <td className="truncate border-r border-line px-2 py-1.5 font-mono text-[11px]">{r.phone}</td>
                  <td className="truncate border-r border-line px-2 py-1.5">{r.city}</td>
                  <td className="truncate px-2 py-1.5">{r.offer}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Template card + mapping lines */}
      <div className="relative col-span-3">
        <svg className="absolute -left-6 top-1/2 h-24 w-10 -translate-y-1/2 overflow-visible" viewBox="0 0 40 96" fill="none">
          <path
            d="M0 10 C 24 10, 20 40, 40 40"
            stroke="#d4321a"
            strokeWidth="1.5"
            pathLength={1}
            strokeDasharray="1"
            strokeDashoffset={1 - map}
          />
          <path
            d="M0 86 C 24 86, 20 58, 40 58"
            stroke="#d4321a"
            strokeWidth="1.5"
            pathLength={1}
            strokeDasharray="1"
            strokeDashoffset={1 - map}
          />
        </svg>
        <div
          className="rounded-[var(--radius-card)] bg-white p-4 shadow-2 ring-1 ring-line transition-[opacity,transform] duration-[var(--dur-base)]"
          style={{ opacity: 0.4 + fill * 0.6, transform: `translateY(${(1 - fill) * 8}px)` }}
        >
          <p className="mono-label text-muted">Template</p>
          <p className="mt-2 text-[13px] leading-relaxed">
            Hi <VarChip>name</VarChip> 👋 Our Diwali sale is live: <VarChip>offer</VarChip> till Sunday.
          </p>
          <div className="mt-3 border-t border-line pt-2 font-mono text-[11px] text-muted">
            {sentCount > 0 ? (
              <>
                Sent {Math.min(sentCount, rows.length)} of {rows.length}
                {readCount > 0 && <span className="text-tick-read"> · Read {readCount}</span>}
                <span className="block text-[9.5px]">Preview data</span>
              </>
            ) : (
              "Ready to send"
            )}
          </div>
        </div>
      </div>

      {/* Phone chat list */}
      <div className="col-span-4 justify-self-end">
        <div className="w-[300px] rounded-[36px] bg-ink p-2 shadow-3">
          <div className="flex h-[min(54vh,440px)] flex-col overflow-hidden rounded-[28px] bg-[#F4EFE8]">
            <div className="border-b border-line bg-white px-4 py-3">
              <p className="text-[13px] font-semibold">Chats</p>
              <p className="font-mono text-[9.5px] text-muted">Customer view · preview</p>
            </div>
            <ul className="flex flex-1 flex-col gap-2 overflow-hidden p-2.5">
              {rows.slice(0, BUBBLES).map((r, i) => {
                const landed = i < sentCount;
                const tick: TickState =
                  tickPhase > (i + 1) / (BUBBLES + 1) ? "read" : tickPhase > 0 || sentCount > i + 1 ? "delivered" : "sent";
                const replied = tickPhase > 0.85 && (i === 0 || i === 3);
                return (
                  <li
                    key={r.name}
                    className="rounded-2xl bg-white px-3 py-2 shadow-1 transition-[opacity,transform] duration-[var(--dur-base)] ease-[var(--ease-pop)]"
                    style={{
                      opacity: landed ? 1 : 0,
                      transform: landed ? "none" : "translateY(10px) scale(.98)",
                    }}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[12.5px] font-semibold">{r.name}</span>
                      <Ticks state={tick} />
                    </div>
                    <p className="truncate text-[11.5px] text-muted">
                      Hi {r.name} 👋 Our Diwali sale is live: {r.offer}…
                    </p>
                    {replied && (
                      <span className="mt-1 inline-block rounded-full bg-vermilion-tint px-2 py-0.5 text-[10.5px] font-medium text-vermilion-strong">
                        Replied: “Interested 👋”
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
