"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { BarChart3, Bot, Inbox, Megaphone, Search, Users } from "lucide-react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { InstagramIcon } from "@/components/ui/Brand";
import { Vignette } from "@/components/mockups/Vignettes";
import type { VignetteKey } from "@/data/solutions";
import { cn } from "@/lib/cn";

type Tab = { id: string; label: string; title: string; vignette: VignetteKey | "contacts" };

const tabs: Tab[] = [
  { id: "broadcasts", label: "Broadcasts", title: "Campaigns", vignette: "broadcast" },
  { id: "chatbot", label: "Chatbot", title: "Flow builder", vignette: "flow" },
  { id: "inbox", label: "Inbox", title: "Team inbox", vignette: "inbox" },
  { id: "instagram", label: "Instagram", title: "Instagram automation", vignette: "instagram" },
  { id: "contacts", label: "Contacts", title: "Contacts", vignette: "contacts" },
];

const AUTO_MS = 6000;

/** (06) Product tour: WAI-ARIA tabs, auto-advance while in view until the user interacts (M-9). */
export function ProductTour() {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const [hover, setHover] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const reduce = useReducedMotion();
  const baseId = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const running = auto && inView && !hover && !reduce;

  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % tabs.length), AUTO_MS);
    return () => clearTimeout(t);
  }, [running, active]);

  const select = (i: number) => {
    setAuto(false);
    setActive(i);
  };

  const onKey = (e: React.KeyboardEvent) => {
    const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const next = (active + dir + tabs.length) % tabs.length;
    select(next);
    tabRefs.current[next]?.focus();
  };

  const tab = tabs[active];

  return (
    <section aria-labelledby="tour-title" className="grain on-night section-y bg-night text-paper">
      <div className="container-x" ref={ref}>
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <Eyebrow num="07" onNight>
              Product tour
            </Eyebrow>
            <h2 id="tour-title" className="display display-l max-w-[14ch]">
              See NeuraMsg before you talk to us.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Product areas"
            onKeyDown={onKey}
            className="no-scrollbar -mx-[var(--pad)] flex gap-1 overflow-x-auto px-[var(--pad)] lg:mx-0 lg:rounded-full lg:bg-night-2 lg:p-1.5 lg:px-1.5"
          >
            {tabs.map((t, i) => {
              const selected = i === active;
              return (
                <button
                  key={t.id}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  role="tab"
                  id={`${baseId}-tab-${t.id}`}
                  aria-selected={selected}
                  aria-controls={`${baseId}-panel`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => select(i)}
                  className={cn(
                    "relative shrink-0 overflow-hidden rounded-full px-5 py-2.5 text-[15px] font-medium transition-colors",
                    selected ? "text-ink" : "bg-night-2 text-on-night-muted hover:text-paper lg:bg-transparent",
                  )}
                >
                  {selected && (
                    <motion.span
                      layoutId={`${baseId}-pill`}
                      className="absolute inset-0 rounded-full bg-paper"
                      transition={{ duration: 0.24, ease: [0.65, 0, 0.35, 1] }}
                    />
                  )}
                  <span className="relative">{t.label}</span>
                  {selected && running && (
                    <span
                      key={`bar-${active}`}
                      className="absolute bottom-0 left-0 h-0.5 w-full origin-left bg-vermilion"
                      style={{ animation: `tour-progress ${AUTO_MS}ms linear forwards` }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div
          role="tabpanel"
          id={`${baseId}-panel`}
          aria-labelledby={`${baseId}-tab-${tab.id}`}
          className="mt-12"
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
        >
          <p className="sr-only">Illustrative preview of the {tab.title} screen.</p>
          <AppWindow active={tab} />
          <p className="mono-label mt-5 text-on-night-muted">Product preview. Screens may change before launch.</p>
        </div>
      </div>
    </section>
  );
}

const sideNav = [
  { icon: Inbox, id: "inbox" },
  { icon: Megaphone, id: "broadcasts" },
  { icon: Bot, id: "chatbot" },
  { icon: InstagramIcon, id: "instagram" },
  { icon: Users, id: "contacts" },
  { icon: BarChart3, id: "reports" },
];

function AppWindow({ active }: { active: Tab }) {
  return (
    <div aria-hidden className="overflow-hidden rounded-[var(--radius-media)] bg-paper text-ink shadow-3 ring-1 ring-paper/10">
      {/* window chrome */}
      <div className="flex items-center gap-2 border-b border-line bg-white px-4 py-3">
        <span className="size-2.5 rounded-full bg-ink/15" />
        <span className="size-2.5 rounded-full bg-ink/15" />
        <span className="size-2.5 rounded-full bg-ink/15" />
        <span className="ml-4 hidden flex-1 items-center gap-2 rounded-full bg-paper-2 px-3 py-1 font-mono text-[11px] text-muted sm:flex">
          <Search className="size-3" /> app.neuramsg.com/{active.id}
        </span>
      </div>
      <div className="flex min-h-[420px] md:aspect-[16/8.5] md:min-h-0">
        <nav className="hidden w-16 shrink-0 flex-col items-center gap-2 border-r border-line bg-white py-4 md:flex">
          {sideNav.map(({ icon: Icon, id }) => (
            <span
              key={id}
              className={cn(
                "grid size-10 place-items-center rounded-xl",
                id === active.id ? "bg-vermilion-tint text-vermilion-strong" : "text-muted",
              )}
            >
              <Icon className="size-[18px]" />
            </span>
          ))}
        </nav>
        <div className="flex-1 overflow-hidden p-5 md:p-8">
          <p className="mb-5 text-lg font-semibold">{active.title}</p>
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0, transition: { duration: 0.24, ease: [0.22, 1, 0.36, 1] } }}
              exit={{ opacity: 0, x: -12, transition: { duration: 0.16, ease: [0.64, 0, 0.78, 0] } }}
              className="flex flex-wrap items-start gap-5"
            >
              {active.vignette === "contacts" ? <ContactsTable /> : <Vignette kind={active.vignette} className="w-full max-w-[560px]" />}
              {active.vignette === "broadcast" && <Vignette kind="analytics" className="hidden xl:block" />}
              {active.vignette === "inbox" && <Vignette kind="instagram" className="hidden xl:block" />}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

function ContactsTable() {
  const rows = [
    ["Ananya S.", "+91 98•••• 4210", "Diwali buyers", "Opted in"],
    ["Rahul M.", "+91 99•••• 1187", "Site visit done", "Opted in"],
    ["Fatima K.", "+91 97•••• 6602", "COD orders", "Opted in"],
    ["Harpreet S.", "+91 98•••• 3349", "New lead", "Opted out"],
    ["Karthik R.", "+91 90•••• 7725", "Diwali buyers", "Opted in"],
  ];
  return (
    <div className="w-full max-w-[720px] overflow-hidden rounded-[var(--radius-card)] bg-white shadow-1 ring-1 ring-line">
      <table className="w-full text-left text-[13px]">
        <thead className="bg-paper-2 font-mono text-[10px] uppercase tracking-wider text-muted">
          <tr>
            <th className="px-4 py-2.5 font-normal">Name</th>
            <th className="hidden px-4 py-2.5 font-normal sm:table-cell">Phone</th>
            <th className="px-4 py-2.5 font-normal">Tag</th>
            <th className="px-4 py-2.5 font-normal">Consent</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([n, ph, tag, c]) => (
            <tr key={n} className="border-t border-line">
              <td className="px-4 py-3 font-medium">{n}</td>
              <td className="hidden px-4 py-3 font-mono text-[12px] sm:table-cell">{ph}</td>
              <td className="px-4 py-3">
                <span className="rounded-full bg-paper-2 px-2 py-0.5 text-[12px]">{tag}</span>
              </td>
              <td className={cn("px-4 py-3 text-[12px]", c === "Opted in" ? "text-leaf" : "text-muted")}>{c}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
