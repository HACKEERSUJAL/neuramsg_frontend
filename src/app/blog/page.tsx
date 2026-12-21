import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { posts } from "@/data/blog";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/shared/PageHero";

export const metadata: Metadata = pageMetadata({
  title: "WhatsApp Marketing Guides for India | NeuraMsg Blog",
  description:
    "Practical guides on the WhatsApp Business API, bulk messaging, chatbots, Instagram automation and Meta pricing, written for Indian businesses.",
  path: "/blog",
});

const fmt = (iso: string) =>
  new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

export default function BlogIndex() {
  const [featured, ...rest] = posts;
  return (
    <>
      <PageHero
        crumbs={[{ name: "Blog", path: "/blog" }]}
        eyebrow="Blog"
        title="Guides for selling on WhatsApp."
        lead="Plain-language guides on the WhatsApp Business API, broadcasts, chatbots and what Meta charges."
      />
      <section aria-label="Articles" className="pb-24 md:pb-32">
        <div className="container-x">
          <Link
            href={`/blog/${featured.slug}`}
            className="group grid items-center gap-8 rounded-[var(--radius-media)] bg-white p-4 shadow-1 ring-1 ring-line md:p-6 lg:grid-cols-2"
          >
            <div className="relative aspect-[16/10] overflow-hidden rounded-[18px]">
              <Image quality={85}
                src={featured.cover.src}
                alt={featured.cover.alt}
                fill
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover transition-transform duration-[var(--dur-slow)] group-hover:scale-[1.03]"
              />
            </div>
            <div className="p-2 md:p-4">
              <p className="font-mono text-[12px] text-muted">
                {fmt(featured.date)} · {featured.readMins} min read
              </p>
              <h2 className="mt-3 text-[clamp(1.5rem,2.6vw,2.25rem)] font-semibold leading-tight group-hover:underline group-hover:decoration-2 group-hover:underline-offset-4">
                {featured.title}
              </h2>
              <p className="mt-3 text-[17px] leading-relaxed text-muted">{featured.description}</p>
            </div>
          </Link>

          <ul className="mt-6 grid gap-6 md:grid-cols-2">
            {rest.map((p) => (
              <li key={p.slug}>
                <Link href={`/blog/${p.slug}`} className="group block rounded-[var(--radius-media)] bg-white p-4 shadow-1 ring-1 ring-line">
                  <div className="relative aspect-[16/9] overflow-hidden rounded-[18px]">
                    <Image quality={85}
                      src={p.cover.src}
                      alt={p.cover.alt}
                      fill
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="object-cover transition-transform duration-[var(--dur-slow)] group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-2 pt-5">
                    <p className="font-mono text-[12px] text-muted">
                      {fmt(p.date)} · {p.readMins} min read
                    </p>
                    <h2 className="mt-2 text-xl font-semibold leading-snug group-hover:underline group-hover:underline-offset-4">
                      {p.title}
                    </h2>
                    <p className="mt-2 text-muted">{p.description}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
