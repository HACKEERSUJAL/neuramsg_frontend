import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, FileSpreadsheet } from "lucide-react";
import { InstagramIcon, WhatsAppIcon } from "@/components/ui/Brand";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/cn";

function Tile({ className, children, delay = 0 }: { className?: string; children: React.ReactNode; delay?: number }) {
  return (
    <Reveal
      delay={delay}
      className={cn(
        "group relative overflow-hidden rounded-[28px] shadow-1 ring-1 ring-black/5",
        "transition-[transform,box-shadow] duration-[var(--dur-slow)] ease-[var(--ease-out)] hover:-translate-y-1 hover:shadow-3",
        className,
      )}
    >
      {children}
    </Reveal>
  );
}

function Photo({ src, alt, sizes, className }: { src: string; alt: string; sizes: string; className?: string }) {
  return (
    <Image
      src={src}
      alt={alt}
      fill
      quality={85}
      sizes={sizes}
      className={cn("object-cover transition-transform duration-[1200ms] ease-[var(--ease-out)] group-hover:scale-[1.05]", className)}
    />
  );
}

function Glass({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div className={cn("rounded-2xl bg-white/85 shadow-2 ring-1 ring-white/60 backdrop-blur-xl", className)}>{children}</div>
  );
}

function Caption({ label, title, dark = true }: { label: string; title: string; dark?: boolean }) {
  return (
    <div>
      <p className={cn("mono-label", dark ? "text-white/70" : "text-muted")}>{label}</p>
      <p className={cn("mt-1.5 text-[clamp(1.25rem,1.7vw,1.5rem)] font-semibold leading-[1.15]", dark ? "text-white" : "text-ink")}>
        {title}
      </p>
    </div>
  );
}

/** "Everything in one login": photo-led bento of the product's surfaces. */
export function Bento() {
  return (
    <section aria-labelledby="bento-title" className="section-y relative overflow-hidden">
      <div className="pointer-events-none absolute left-1/2 top-24 -z-10 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(239_61_35/0.08),transparent)]" />
      <div className="container-x">
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <Eyebrow num="06">One login</Eyebrow>
            <h2 id="bento-title" className="display display-l max-w-[13ch]">
              Everything your chat team needs.
            </h2>
          </div>
          <Link
            href="/features"
            className="group inline-flex h-12 items-center gap-2 self-start rounded-full bg-ink px-5 font-semibold text-paper transition-colors hover:bg-vermilion-strong md:self-auto"
          >
            See all features
            <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="grid auto-rows-[250px] grid-cols-1 gap-3 md:grid-cols-2 md:auto-rows-[270px] md:gap-4 lg:grid-cols-4">
          {/* A: shared inbox */}
          <Tile className="row-span-2 bg-paper-2 md:col-span-2">
            <Photo
              src="/images/stock/d2c-owner-packages.jpg"
              alt="A smiling business owner replying to a customer on her phone, surrounded by parcels"
              sizes="(min-width:1024px) 50vw, 100vw"
              className="object-[35%_center]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-night/85 via-night/5 to-transparent" />

            <Glass className="absolute right-4 top-4 w-[min(300px,calc(100%-2rem))] p-3 md:right-6 md:top-6">
              <div className="mb-2 flex items-center justify-between px-1">
                <p className="text-[13px] font-semibold">Team inbox</p>
                <p className="font-mono text-[10px] text-muted">3 open</p>
              </div>
              {[
                { name: "Ananya", msg: "Is the blue one in stock?", ch: "wa", who: "P", tone: "bg-vermilion-strong" },
                { name: "@riya.k", msg: "PRICE 🔥", ch: "ig", who: "R", tone: "bg-ink" },
                { name: "Karan", msg: "Order #4821 delivered ✅", ch: "wa", who: "A", tone: "bg-leaf" },
              ].map((c, i) => (
                <div key={c.name} className={cn("flex items-center gap-2.5 rounded-xl px-2 py-2", i === 0 && "bg-white shadow-1")}>
                  <span
                    className={cn(
                      "grid size-7 shrink-0 place-items-center rounded-full text-white",
                      c.ch === "wa" ? "bg-[#25D366]" : "bg-gradient-to-tr from-[#F9A825] via-[#E1306C] to-[#833AB4]",
                    )}
                  >
                    {c.ch === "wa" ? <WhatsAppIcon className="size-3.5" /> : <InstagramIcon className="size-3.5" />}
                  </span>
                  <span className="min-w-0 flex-1 leading-tight">
                    <span className="block text-[12.5px] font-semibold">{c.name}</span>
                    <span className="block truncate text-[12px] text-muted">{c.msg}</span>
                  </span>
                  <span className={cn("grid size-6 shrink-0 place-items-center rounded-full font-mono text-[10px] text-white", c.tone)}>{c.who}</span>
                </div>
              ))}
            </Glass>

            <div className="absolute inset-x-5 bottom-5 md:inset-x-7 md:bottom-7">
              <Caption label="Shared team inbox" title="Every chat has an owner. None get lost." />
            </div>
          </Tile>

          {/* B: broadcast */}
          <Tile delay={0.05} className="grain flex flex-col justify-between bg-night p-6 text-white">
            <div aria-hidden className="flex items-center gap-3">
              <div className="w-[46%] space-y-1.5 rounded-xl bg-white/[0.06] p-2.5 ring-1 ring-white/10">
                <FileSpreadsheet className="mb-1 size-4 text-[#34C77B]" />
                {[80, 64, 72].map((w) => (
                  <div key={w} className="h-1.5 rounded-full bg-white/20" style={{ width: `${w}%` }} />
                ))}
              </div>
              <div className="h-px flex-1 bg-gradient-to-r from-white/10 via-[#25D366] to-white/10" />
              <div className="space-y-1.5">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="flex items-center gap-1 rounded-full bg-[#25D366]/15 px-2 py-1">
                    <WhatsAppIcon className="size-3 text-[#25D366]" />
                    <Check className="size-3 text-tick-read" strokeWidth={3} />
                  </div>
                ))}
              </div>
            </div>
            <Caption label="Bulk broadcasts" title="Excel in. Personal messages out." />
          </Tile>

          {/* C: instagram */}
          <Tile delay={0.1} className="row-span-2 bg-night">
            <Photo src="/images/stock/kurti-red.jpg" alt="A red embroidered kurti displayed in a boutique" sizes="(min-width:1024px) 25vw, 50vw" />
            <div className="absolute inset-0 bg-gradient-to-t from-night/90 via-night/10 to-transparent" />
            <Glass className="absolute inset-x-4 top-4 p-3">
              <p className="flex items-center gap-1.5 text-[12px] font-semibold">
                <span className="grid size-5 place-items-center rounded-full bg-gradient-to-tr from-[#F9A825] via-[#E1306C] to-[#833AB4] text-white">
                  <InstagramIcon className="size-3" />
                </span>
                @riya.k commented
              </p>
              <p className="mt-1.5 font-mono text-[13px]">PRICE</p>
              <p className="mt-2 flex items-center gap-1.5 rounded-xl bg-leaf/10 px-2.5 py-1.5 text-[12px] font-medium text-leaf">
                <Check className="size-3.5" strokeWidth={3} /> DM sent with price list
              </p>
            </Glass>
            <div className="absolute inset-x-5 bottom-5">
              <Caption label="Instagram" title="Comments become conversations." />
            </div>
          </Tile>

          {/* D: chatbot */}
          <Tile delay={0.05} className="grain flex flex-col justify-between bg-gradient-to-br from-vermilion to-vermilion-deep p-6 text-white">
            <div aria-hidden className="relative flex items-start gap-2">
              <span className="rounded-lg bg-white px-2.5 py-1 text-[11px] font-semibold text-ink shadow-1">“price”</span>
              <svg viewBox="0 0 60 40" className="mt-2 h-8 w-12 text-white/60" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M2 6 C 30 6, 30 34, 58 34" />
                <path d="M2 6 H 58" />
              </svg>
              <div className="space-y-1.5">
                <span className="block rounded-lg bg-white/20 px-2.5 py-1 text-[11px] font-medium ring-1 ring-white/30">Send price list</span>
                <span className="block rounded-lg bg-white/20 px-2.5 py-1 text-[11px] font-medium ring-1 ring-white/30">Hand to Priya</span>
              </div>
            </div>
            <Caption label="No-code chatbot" title="Drag, drop, done. Replies 24×7." />
          </Tile>

          {/* E: festive offer */}
          <Tile delay={0.05} className="bg-night md:col-span-2">
            <Photo src="/images/stock/bangles-shop.jpg" alt="Colourful bangles on display in a shop" sizes="(min-width:1024px) 50vw, 100vw" />
            <div className="absolute inset-0 bg-gradient-to-r from-night/90 via-night/45 to-transparent" />
            <div className="absolute inset-y-0 left-0 flex max-w-[360px] flex-col justify-center gap-4 p-6 md:p-7">
              <Caption label="Templates" title="Festive offers, approved by Meta, sent on time." />
              <p className="flex w-fit items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 font-mono text-[11px] text-white ring-1 ring-white/25 backdrop-blur">
                <span className="size-1.5 rounded-full bg-[#25D366]" /> Approved · Marketing
              </p>
            </div>
          </Tile>

          {/* F: analytics */}
          <Tile delay={0.1} className="flex flex-col justify-between gap-4 bg-white p-6">
            <div aria-hidden>
              <p className="mb-2.5 flex items-center justify-between font-mono text-[10.5px] text-muted">
                <span>diwali_offer</span>
                <span>Preview</span>
              </p>
              <div className="space-y-2">
                {[
                  ["Delivered", "w-[92%]", "bg-ink"],
                  ["Read", "w-[74%]", "bg-tick-read"],
                  ["Replied", "w-[38%]", "bg-vermilion"],
                ].map(([l, w, c]) => (
                  <div key={l}>
                    <p className="mb-1 text-[11.5px] font-medium">{l}</p>
                    <div className="h-2 rounded-full bg-paper-2">
                      <div className={cn("h-2 rounded-full transition-[width] duration-700", w, c)} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <Caption label="Reports" title="See what every campaign did." dark={false} />
          </Tile>

          {/* G: order updates */}
          <Tile delay={0.15} className="bg-night">
            <Photo src="/images/stock/delivery-bike.jpg" alt="A delivery rider on a motorbike in city traffic" sizes="(min-width:1024px) 25vw, 50vw" />
            <div className="absolute inset-0 bg-gradient-to-t from-night/90 via-night/20 to-transparent" />
            <Glass className="absolute left-4 top-4 flex items-center gap-2 py-1.5 pl-1.5 pr-3">
              <span className="grid size-6 place-items-center rounded-full bg-[#25D366] text-white">
                <WhatsAppIcon className="size-3.5" />
              </span>
              <span className="text-[12px] font-semibold">Out for delivery 🛵</span>
            </Glass>
            <div className="absolute inset-x-5 bottom-5">
              <Caption label="Order updates" title="Updates they actually read." />
            </div>
          </Tile>
        </div>
      </div>
    </section>
  );
}
