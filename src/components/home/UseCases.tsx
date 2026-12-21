"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useCases } from "@/data/home";
import { Eyebrow } from "@/components/ui/Eyebrow";

/**
 * (07) Who it's for. Desktop ≥1280: pinned horizontal pan (M-10).
 * Below that, or with reduced motion: native scroll-snap carousel.
 */
export function UseCases() {
  const reduce = useReducedMotion();
  return (
    <section id="use-cases" aria-labelledby="use-title use-title-m" className="border-t border-line">
      <div className={reduce ? "hidden" : "hidden xl:block"}>
        <PinnedPan />
      </div>
      <div className={reduce ? "block" : "xl:hidden"}>
        <div className="container-x section-y">
          <Intro id="use-title-m" />
          <ul className="no-scrollbar -mx-[var(--pad)] mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-[var(--pad)] pb-2">
            {useCases.map((u) => (
              <li key={u.title} className="w-[82%] max-w-[380px] shrink-0 snap-start">
                <UseCard {...u} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Intro({ id = "use-title" }: { id?: string }) {
  return (
    <>
      <Eyebrow num="08">Who it&apos;s for</Eyebrow>
      <h2 id={id} className="display display-l max-w-[10ch]">
        Made for businesses that sell on chat.
      </h2>
      <p className="mt-6 max-w-[36ch] text-[17px] leading-relaxed text-muted">
        Shops, brokers, tutors, clinics and the agencies that run their marketing.
      </p>
      <Link href="/industries" className="mt-6 inline-flex items-center gap-1.5 font-semibold text-vermilion-strong underline decoration-1 underline-offset-4 hover:decoration-2">
        Explore industries <ArrowUpRight aria-hidden className="size-4" />
      </Link>
    </>
  );
}

function UseCard({ title, body, src, alt, href }: (typeof useCases)[number]) {
  return (
    <Link href={href} className="group block">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-media)]">
        <Image quality={85}
          src={src}
          alt={alt}
          fill
          sizes="(min-width: 1280px) 420px, 82vw"
          className="object-cover saturate-[.9] transition-transform duration-[var(--dur-slow)] ease-[var(--ease-out)] group-hover:scale-[1.03]"
        />
        <span className="absolute inset-0 bg-vermilion opacity-0 mix-blend-multiply transition-opacity duration-[var(--dur-base)] group-hover:opacity-[.14]" />
        <span className="absolute left-4 top-4 rounded-full bg-paper px-3 py-1.5 text-[13px] font-semibold">{title}</span>
        <span className="absolute bottom-4 right-4 grid size-11 place-items-center rounded-full bg-white text-ink shadow-2 transition-transform duration-[var(--dur-base)] ease-[var(--ease-pop)] group-hover:rotate-45">
          <ArrowUpRight aria-hidden className="size-5" />
        </span>
      </div>
      <p className="mt-4 max-w-[34ch] text-[16px] leading-relaxed text-muted">{body}</p>
    </Link>
  );
}

function PinnedPan() {
  const ref = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const [distance, setDistance] = useState(0);

  useEffect(() => {
    const measure = () => {
      const track = trackRef.current;
      if (!track) return;
      const visible = track.parentElement?.clientWidth ?? window.innerWidth;
      setDistance(Math.max(0, track.scrollWidth - visible));
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (trackRef.current) ro.observe(trackRef.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0.05, 0.95], [0, -distance]);

  return (
    <div ref={ref} className="relative h-[200vh]">
      <div className="sticky top-0 flex h-svh items-center overflow-hidden">
        <div className="container-x grid grid-cols-12 items-center gap-8">
          <div className="col-span-4">
            <Intro />
          </div>
          <div className="col-span-8 -mr-[var(--pad)] overflow-hidden">
            <motion.ul ref={trackRef} style={{ x }} className="flex w-max gap-6 pr-[var(--pad)]">
              {useCases.map((u) => (
                <li key={u.title} className="w-[380px] shrink-0 2xl:w-[420px]">
                  <UseCard {...u} />
                </li>
              ))}
            </motion.ul>
          </div>
        </div>
      </div>
    </div>
  );
}
