import { Bot, Clock, MessageCircle, MousePointerClick, UserRound } from "lucide-react";
import type { VignetteKey } from "@/data/solutions";
import { InstagramIcon } from "@/components/ui/Brand";
import { cn } from "@/lib/cn";
import { Bubble, Ticks, VarChip } from "./Chat";

/** Code-built product vignettes (A-4). Illustrative UI with mock data. */
export function Vignette({ kind, className }: { kind: VignetteKey; className?: string }) {
  const map = {
    broadcast: <BroadcastCard />,
    flow: <FlowCanvas />,
    instagram: <InstagramPair />,
    inbox: <InboxList />,
    analytics: <TemplateCost />,
  } as const;
  return (
    <div className={cn("pointer-events-none select-none", className)} aria-hidden>
      {map[kind]}
    </div>
  );
}

function Card({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("rounded-[var(--radius-card)] bg-white p-5 shadow-2", className)}>{children}</div>;
}

function BroadcastCard() {
  const stats = [
    { label: "Sent", value: "2,480", w: "100%" },
    { label: "Delivered", value: "2,431", w: "98%" },
    { label: "Read", value: "1,906", w: "77%" },
    { label: "Replied", value: "412", w: "17%" },
  ];
  return (
    <Card className="w-[min(340px,100%)]">
      <div className="flex items-center justify-between">
        <p className="mono-label text-muted">Campaign</p>
        <span className="rounded-full bg-leaf/12 px-2 py-0.5 font-mono text-[10px] text-leaf">Completed</span>
      </div>
      <p className="mt-1.5 text-[17px] font-semibold">Diwali offer · Kurtas</p>
      <p className="font-mono text-[11px] text-muted">From diwali-customers.xlsx · Preview data</p>
      <div className="mt-4 space-y-2.5">
        {stats.map((s) => (
          <div key={s.label}>
            <div className="flex justify-between text-[12.5px]">
              <span>{s.label}</span>
              <span className="font-mono">{s.value}</span>
            </div>
            <div className="mt-1 h-1.5 rounded-full bg-paper-2">
              <div className="h-full rounded-full bg-vermilion" style={{ width: s.w }} />
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

function Node({
  icon,
  title,
  body,
  className,
  accent,
}: {
  icon: React.ReactNode;
  title: string;
  body: React.ReactNode;
  className?: string;
  accent?: boolean;
}) {
  return (
    <div
      className={cn(
        "absolute w-[190px] rounded-2xl bg-white p-3 shadow-2",
        accent && "ring-2 ring-vermilion",
        className,
      )}
    >
      <p className="mb-1.5 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-muted">
        {icon}
        {title}
      </p>
      <div className="text-[12.5px] leading-snug">{body}</div>
    </div>
  );
}

function FlowCanvas() {
  return (
    <div
      className="relative h-[340px] w-full overflow-hidden rounded-[var(--radius-media)] bg-paper-2"
      style={{
        backgroundImage: "radial-gradient(rgb(30 26 23 / .16) 1px, transparent 1px)",
        backgroundSize: "18px 18px",
      }}
    >
      <svg className="absolute inset-0 size-full" aria-hidden>
        <path d="M 150 92 C 150 140, 110 150, 110 190" stroke="#1e1a17" strokeOpacity=".35" strokeWidth="1.5" fill="none" strokeDasharray="4 4" />
        <path d="M 210 92 C 260 150, 330 140, 340 190" stroke="#1e1a17" strokeOpacity=".35" strokeWidth="1.5" fill="none" strokeDasharray="4 4" />
      </svg>
      <Node
        className="left-[8%] top-[6%]"
        accent
        icon={<MessageCircle className="size-3" />}
        title="Trigger"
        body={
          <>
            Keyword is <span className="rounded bg-marigold/25 px-1 font-mono text-[11px]">price</span>
          </>
        }
      />
      <Node
        className="left-[4%] top-[56%]"
        icon={<MousePointerClick className="size-3" />}
        title="Buttons"
        body={
          <div className="flex flex-wrap gap-1">
            {["Kurtas", "Sarees", "Talk to us"].map((b) => (
              <span key={b} className="rounded-full border border-line px-2 py-0.5 text-[11px]">
                {b}
              </span>
            ))}
          </div>
        }
      />
      <Node
        className="left-[52%] top-[56%]"
        icon={<UserRound className="size-3" />}
        title="Handover"
        body="Assign to Sales team if the customer asks for a call"
      />
    </div>
  );
}

function InstagramPair() {
  return (
    <div className="flex w-[min(360px,100%)] flex-col gap-3">
      <Card className="p-4">
        <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-muted">
          <InstagramIcon className="size-3.5" /> Reel comment
        </p>
        <div className="mt-2 flex items-start gap-2.5">
          <span className="grid size-8 shrink-0 place-items-center rounded-full bg-paper-2 font-mono text-[11px]">RK</span>
          <p className="text-[13px]">
            <strong className="font-semibold">riya.k</strong> PRICE
          </p>
        </div>
        <p className="mt-2 pl-10 text-[12px] text-muted">↳ Sent you a DM with the details!</p>
      </Card>
      <Card className="bg-[#F4EFE8] p-3">
        <p className="mb-2 flex items-center gap-1.5 px-1 font-mono text-[10px] uppercase tracking-wider text-muted">
          <Bot className="size-3.5" /> Automatic DM · 2s later
        </p>
        <Bubble from="business" time="now">
          Hi Riya! Here&apos;s the price list for the festive collection 👉 neuramsg.link/festive
        </Bubble>
      </Card>
    </div>
  );
}

function InboxList() {
  const rows = [
    { n: "Ananya S.", m: "Is the silk one available in XL?", ch: "WA", who: "PR", unread: 2, active: true },
    { n: "Rahul M.", m: "Site visit on Saturday works", ch: "WA", who: "AK", unread: 0 },
    { n: "riya.k", m: "Do you ship to Pune?", ch: "IG", who: "PR", unread: 1 },
    { n: "Dr. Mehta Clinic", m: "Report ready, thank you", ch: "WA", who: "SV", unread: 0 },
  ];
  return (
    <Card className="w-[min(380px,100%)] p-0">
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <p className="text-[14px] font-semibold">Team inbox</p>
        <p className="font-mono text-[10px] text-muted">3 open · 1 mine</p>
      </div>
      <ul>
        {rows.map((r) => (
          <li
            key={r.n}
            className={cn("flex items-center gap-3 border-b border-line px-4 py-3 last:border-0", r.active && "bg-vermilion-tint/60")}
          >
            <span className="relative grid size-9 shrink-0 place-items-center rounded-full bg-paper-2 font-mono text-[11px]">
              {r.n.slice(0, 2).toUpperCase()}
              <span
                className={cn(
                  "absolute -bottom-0.5 -right-0.5 rounded-full px-1 font-mono text-[8px] text-white",
                  r.ch === "WA" ? "bg-leaf" : "bg-vermilion",
                )}
              >
                {r.ch}
              </span>
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[13px] font-semibold">{r.n}</span>
              <span className="block truncate text-[12px] text-muted">{r.m}</span>
            </span>
            <span className="flex flex-col items-end gap-1">
              <span className="grid size-6 place-items-center rounded-full bg-ink font-mono text-[9px] text-paper">{r.who}</span>
              {r.unread > 0 && (
                <span className="grid size-4 place-items-center rounded-full bg-vermilion font-mono text-[9px] text-white">
                  {r.unread}
                </span>
              )}
            </span>
          </li>
        ))}
      </ul>
    </Card>
  );
}

function TemplateCost() {
  return (
    <div className="flex w-[min(380px,100%)] flex-col gap-3">
      <Card className="p-4">
        <div className="flex items-center justify-between">
          <p className="mono-label text-muted">Template · Marketing</p>
          <span className="flex items-center gap-1 rounded-full bg-leaf/12 px-2 py-0.5 font-mono text-[10px] text-leaf">
            <Ticks state="read" className="text-leaf" /> Approved
          </span>
        </div>
        <p className="mt-3 text-[13.5px] leading-relaxed">
          Hi <VarChip>name</VarChip>, your order <VarChip>order_id</VarChip> is ready. Use code <VarChip>code</VarChip> for 10%
          off your next one.
        </p>
      </Card>
      <Card className="p-4">
        <p className="flex items-center gap-1.5 mono-label text-muted">
          <Clock className="size-3.5" /> Before you send
        </p>
        <div className="mt-2 space-y-1.5 text-[13px]">
          <p className="flex justify-between">
            <span>Recipients</span>
            <span className="font-mono">1,200</span>
          </p>
          <p className="flex justify-between">
            <span>Message type</span>
            <span className="font-mono">Marketing</span>
          </p>
          <p className="flex justify-between border-t border-line pt-1.5 font-semibold">
            <span>Estimated Meta charges</span>
            <span className="font-mono">Shown here</span>
          </p>
        </div>
      </Card>
    </div>
  );
}
