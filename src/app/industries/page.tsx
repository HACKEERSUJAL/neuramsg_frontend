import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { industryList } from "@/data/industries";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/shared/PageHero";
import { ClosingCta } from "@/components/shared/ClosingCta";
import { WhatsAppButton } from "@/components/ui/Button";
import { AutoVideo } from "@/components/ui/AutoVideo";
import { Reveal } from "@/components/motion/Reveal";
import { PhotoCollage } from "@/components/shared/PhotoCollage";
import { WhatsAppIcon } from "@/components/ui/Brand";

export const metadata: Metadata = pageMetadata({
  title: "WhatsApp Automation by Industry | NeuraMsg",
  description:
    "See how D2C brands, real estate teams, coaching institutes, clinics and agencies use NeuraMsg for WhatsApp broadcasts, chatbots and Instagram DMs.",
  path: "/industries",
});

export default function IndustriesPage() {
  const [first, ...rest] = industryList;
  return (
    <>
      <PageHero
        crumbs={[{ name: "Industries", path: "/industries" }]}
        eyebrow="Industries"
        title="Made for businesses that sell on chat."
        lead="Every industry asks different questions on WhatsApp. Pick yours to see the flows, templates and features that fit."
        visual={
          <PhotoCollage
            photos={[
              { src: "/images/stock/fabric-market.jpg", alt: "A woman examining fabric at a market stall" },
              { src: "/images/stock/doctor-red-coat.jpg", alt: "A smiling doctor in a white coat with a stethoscope" },
              { src: "/images/stock/shop-owner-standing.jpg", alt: "A shop owner standing at the entrance of his store" },
            ]}
          >
            <div className="absolute -left-2 bottom-[30%] flex items-center gap-2 rounded-full bg-white py-2 pl-2 pr-4 text-[13px] font-semibold shadow-2 ring-1 ring-line md:-left-6">
              <span className="grid size-7 place-items-center rounded-full bg-[#25D366] text-white">
                <WhatsAppIcon className="size-4" />
              </span>
              One number. Every customer.
            </div>
          </PhotoCollage>
        }
      >
        <WhatsAppButton />
      </PageHero>

      <section aria-label="Industries" className="pb-24">
        <div className="container-x grid gap-5 lg:grid-cols-2">
          <Reveal className="lg:col-span-2">
            <IndustryCard ind={first} big />
          </Reveal>
          {rest.map((ind, i) => (
            <Reveal key={ind.slug} delay={(i % 2) * 0.06}>
              <IndustryCard ind={ind} />
            </Reveal>
          ))}
        </div>
      </section>

      <ClosingCta />
    </>
  );
}

function IndustryCard({ ind, big = false }: { ind: (typeof industryList)[number]; big?: boolean }) {
  return (
    <Link
      href={`/industries/${ind.slug}`}
      className={`group relative block overflow-hidden rounded-[var(--radius-media)] bg-night text-white ${big ? "aspect-[4/5] sm:aspect-[16/9] lg:aspect-[21/9]" : "aspect-[4/5] sm:aspect-[4/3]"}`}
    >
      {big ? (
        <AutoVideo name={ind.video} />
      ) : (
        <Image quality={85}
          src={ind.photo.src}
          alt=""
          fill
          sizes="(min-width:1024px) 50vw, 100vw"
          className="object-cover transition-transform duration-[var(--dur-slow)] ease-[var(--ease-out)] group-hover:scale-[1.04]"
        />
      )}
      <span className="absolute inset-0 bg-gradient-to-t from-night/90 via-night/30 to-transparent" />
      <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 p-6 md:p-9">
        <span>
          <span className="mono-label block text-white/70">{ind.navBlurb}</span>
          <span className={`display mt-2 block ${big ? "text-[clamp(2.25rem,5vw,4.5rem)]" : "text-[clamp(1.875rem,3.2vw,2.75rem)]"}`}>
            {ind.navLabel}
          </span>
        </span>
        <span className="grid size-12 shrink-0 place-items-center rounded-full bg-white text-ink transition-transform duration-[var(--dur-base)] ease-[var(--ease-pop)] group-hover:rotate-45">
          <ArrowUpRight aria-hidden className="size-5" />
        </span>
      </span>
    </Link>
  );
}
