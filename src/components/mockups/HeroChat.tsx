"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { Bubble, PhoneFrame, QuickReplies, TypingDots, type TickState } from "./Chat";

/**
 * Phases (M-2): 0 offer sent · 1 delivered · 2 read · 3 customer taps · 4 typing ·
 * 5 bot replies · 6 customer asks · 7 handover. Then hold and loop.
 */
const DELAYS = [700, 600, 800, 900, 1100, 1300, 1100, 3200];
const LAST = DELAYS.length - 1;

const pop = {
  initial: { opacity: 0, y: 8, scale: 0.98 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, transition: { duration: 0.2 } },
  transition: { duration: 0.24, ease: [0.34, 1.56, 0.64, 1] as const },
};

export function HeroChat() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const [phase, setPhase] = useState(0);
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    if (reduce || !inView) return;
    const t = setTimeout(() => {
      if (phase >= LAST) {
        setCycle((c) => c + 1);
        setPhase(0);
      } else setPhase((p) => p + 1);
    }, DELAYS[phase]);
    return () => clearTimeout(t);
  }, [phase, inView, reduce]);

  const p = reduce ? LAST : phase;
  const tick: TickState = p >= 2 ? "read" : p >= 1 ? "delivered" : "sent";

  return (
    <div ref={ref}>
      <PhoneFrame title="Your Business" subtitle="Business account · online">
        <AnimatePresence mode="popLayout">
          <motion.div key={`offer-${cycle}`} {...pop} layout>
            <Bubble from="business" time="10:00" ticks={tick}>
              <p>
                Hi Ananya 👋 Our Diwali sale is live: <strong>20% off</strong> all kurtas till Sunday.
              </p>
              <QuickReplies options={["Check price", "Talk to us"]} />
            </Bubble>
          </motion.div>

          {p >= 3 && (
            <motion.div key={`r1-${cycle}`} {...pop} layout>
              <Bubble from="customer" time="10:02">
                Check price
              </Bubble>
            </motion.div>
          )}

          {p === 4 && (
            <motion.div key={`typing-${cycle}`} {...pop} layout>
              <TypingDots />
            </motion.div>
          )}

          {p >= 5 && (
            <motion.div key={`bot-${cycle}`} {...pop} layout>
              <Bubble from="business" time="10:02" ticks="read">
                <p className="mb-1.5">Here&apos;s the price list 👇</p>
                <div className="space-y-1 rounded-lg bg-white/70 p-2 font-mono text-[11px]">
                  <p className="flex justify-between gap-4">
                    <span>Cotton kurta</span>
                    <span>₹899</span>
                  </p>
                  <p className="flex justify-between gap-4">
                    <span>Silk kurta</span>
                    <span>₹1,799</span>
                  </p>
                </div>
                <QuickReplies options={["Order on WhatsApp"]} />
              </Bubble>
            </motion.div>
          )}

          {p >= 6 && (
            <motion.div key={`r2-${cycle}`} {...pop} layout>
              <Bubble from="customer" time="10:03">
                Is the silk one available in XL?
              </Bubble>
            </motion.div>
          )}

          {p >= 7 && (
            <motion.div key={`handover-${cycle}`} {...pop} layout className="flex justify-center">
              <span className="rounded-full bg-ink px-3 py-1 font-mono text-[10px] text-paper">
                Chat assigned to Priya · Sales
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </PhoneFrame>
    </div>
  );
}
