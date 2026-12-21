"use client";

import { motion, useReducedMotion } from "motion/react";
import { LogoSymbol } from "@/components/ui/Brand";
import { WhatsAppButton } from "@/components/ui/Button";

/** Closing CTA band. M-11: expands from an inset card to full-bleed once in view. */
export function ClosingCta({
  title = "Your next customer is typing.",
  body = "Book a 20-minute demo on WhatsApp. We'll show you NeuraMsg with your own use case, and help you connect your number.",
}: {
  title?: string;
  body?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <section data-cta-band aria-labelledby="cta-title" className="overflow-hidden">
      <motion.div
        initial={reduce ? false : { clipPath: "inset(6% 4% round 24px)" }}
        whileInView={{ clipPath: "inset(0% 0% round 0px)" }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
        className="grain on-night relative bg-vermilion-strong text-white"
      >
        <LogoSymbol className="pointer-events-none absolute -bottom-[18%] -right-[6%] w-[min(560px,70vw)] text-vermilion opacity-60" />
        <div className="container-x flex min-h-[80svh] flex-col justify-center py-24">
          <h2 id="cta-title" className="display display-xl max-w-[11ch]">
            {title}
          </h2>
          <p className="mt-8 max-w-[44ch] text-[clamp(1.125rem,1.6vw,1.375rem)] font-medium leading-relaxed">{body}</p>
          <div className="mt-10">
            <WhatsAppButton variant="on-night" />
          </div>
          <p className="mt-5 font-mono text-[13px]">You&apos;ll chat with a real person on our team, not a bot.</p>
        </div>
      </motion.div>
    </section>
  );
}
