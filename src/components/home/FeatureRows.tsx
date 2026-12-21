import Image from "next/image";
import { featureRows, type FeatureRow as Row } from "@/data/home";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { LinkButton, TextLink, WhatsAppButton } from "@/components/ui/Button";
import { Vignette } from "@/components/mockups/Vignettes";
import { Parallax } from "@/components/motion/Reveal";
import { cn } from "@/lib/cn";

export function FeatureVisual({ row }: { row: Pick<Row, "vignette" | "photo"> }) {
  if (!row.photo) {
    return (
      <div className="grid min-h-[360px] place-items-center rounded-[var(--radius-media)] bg-paper-2 p-6 md:p-10">
        <Parallax distance={24} className="w-full max-w-[460px] [&>div]:mx-auto">
          <Vignette kind={row.vignette} className="flex justify-center" />
        </Parallax>
      </div>
    );
  }
  return (
    <div className="relative pb-16 md:pb-20">
      <Parallax distance={20}>
        <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-media)]">
          <Image quality={85} src={row.photo.src} alt={row.photo.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover saturate-[.9]" />
        </div>
      </Parallax>
      <Parallax distance={40} className="absolute -bottom-2 right-4 left-4 flex justify-end md:left-auto md:right-6">
        <Vignette kind={row.vignette} />
      </Parallax>
    </div>
  );
}

export function FeatureRows() {
  return (
    <section id="features" aria-labelledby="features-title" className="section-y border-t border-line">
      <div className="container-x">
        <Eyebrow num="05">What you get</Eyebrow>
        <h2 id="features-title" className="display display-l max-w-[18ch]">
          Everything your team needs to sell on chat.
        </h2>

        <div className="mt-16 md:mt-24">
          {featureRows.map((row, i) => (
            <article
              key={row.label}
              className="grid items-center gap-10 border-t border-line py-14 md:py-20 lg:grid-cols-12 lg:gap-8"
            >
              <div className={cn("lg:col-span-5", i % 2 === 1 && "lg:order-2 lg:col-start-8")}>
                <p className="flex items-baseline gap-3">
                  <span className="display text-[clamp(2.5rem,4vw,3.5rem)] text-vermilion">0{i + 1}</span>
                  <span className="mono-label text-muted">{row.label}</span>
                </p>
                <h3 className="display display-m mt-4 max-w-[16ch]">{row.title}</h3>
                <p className="mt-5 max-w-[50ch] text-[17px] leading-relaxed text-muted">{row.body}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {row.bullets.map((b) => (
                    <li key={b} className="rounded-full border border-line bg-white px-3 py-1.5 text-[13.5px]">
                      {b}
                    </li>
                  ))}
                </ul>
                <TextLink href={row.href} className="mt-7">
                  Learn more
                </TextLink>
              </div>
              <div className={cn("lg:col-span-6", i % 2 === 1 ? "lg:order-1 lg:col-start-1" : "lg:col-start-7")}>
                <FeatureVisual row={row} />
              </div>
            </article>
          ))}
        </div>

        <div className="flex flex-col items-start justify-between gap-5 rounded-[var(--radius-card)] bg-paper-2 p-7 md:flex-row md:items-center md:p-9">
          <p className="text-xl font-semibold">Broadcasts, chatbot, inbox and reports in one login.</p>
          <div className="flex flex-wrap gap-3">
            <LinkButton href="/features" arrow>
              See all features
            </LinkButton>
            <WhatsAppButton>Book a demo</WhatsAppButton>
          </div>
        </div>
      </div>
    </section>
  );
}
