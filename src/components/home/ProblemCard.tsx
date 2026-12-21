"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";

type P = { title: string; body: string; unread: number };

/**
 * M-4 sticky stack (≥1024px): every card is sticky inside the same <ol>, with a staggered
 * top offset, so later cards slide over earlier ones. Earlier cards step back
 * (scale .96, opacity .7) as the list progresses. Mobile: normal flow.
 */
export function ProblemStack({ items }: { items: P[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 160px", "end end"] });
  return (
    <ol ref={ref} className="flex flex-col gap-5 lg:gap-[22vh] lg:pb-[8vh]">
      {items.map((p, i) => (
        <Card key={p.title} {...p} index={i} total={items.length} progress={scrollYProgress} />
      ))}
    </ol>
  );
}

function Card({
  index,
  total,
  title,
  body,
  unread,
  progress,
}: P & { index: number; total: number; progress: MotionValue<number> }) {
  const reduce = useReducedMotion();
  const start = (index + 1) / total - 0.15;
  const end = Math.min((index + 1) / total + 0.1, 1);
  const scale = useTransform(progress, [start, end], [1, 0.96]);
  const opacity = useTransform(progress, [start, end], [1, 0.7]);
  const isLast = index === total - 1;

  return (
    <motion.li
      style={{ top: 140 + index * 18, ...(reduce || isLast ? {} : { scale, opacity }) }}
      className="origin-top rounded-[var(--radius-card)] bg-white p-7 shadow-1 ring-1 ring-line md:p-9 lg:sticky"
    >
      <div className="flex items-start justify-between gap-6">
        <span className="font-mono text-sm text-muted">{String(index + 1).padStart(2, "0")}</span>
        <span className="grid h-7 min-w-7 place-items-center rounded-full bg-vermilion px-2 font-mono text-xs font-medium text-white">
          {unread}
          <span className="sr-only"> unread</span>
        </span>
      </div>
      <h3 className="mt-6 text-[clamp(1.375rem,2vw,1.75rem)] font-semibold leading-tight">{title}</h3>
      <p className="mt-3 max-w-[44ch] text-[17px] leading-relaxed text-muted">{body}</p>
    </motion.li>
  );
}
