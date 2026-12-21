import type { Metadata } from "next";
import { Suspense } from "react";
import { PageSkeleton } from "@/components/shared/PageSkeleton";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { getSolution, solutions } from "@/data/solutions";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/shared/PageHero";
import { Faq } from "@/components/shared/Faq";
import { ClosingCta } from "@/components/shared/ClosingCta";
import { StepsList } from "@/components/home/HowItWorks";
import { Vignette } from "@/components/mockups/Vignettes";
import { WhatsAppButton } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/motion/Reveal";


export function generateStaticParams() {
  return solutions.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/solutions/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = getSolution(slug);
  if (!s) return {};
  return pageMetadata({ title: s.metaTitle, description: s.metaDescription, path: `/solutions/${s.slug}` });
}

// params are read inside <Suspense> so the App Shell stays shareable across links (instant navigations).
export default function SolutionPage({ params }: PageProps<"/solutions/[slug]">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <SolutionPageContent params={params} />
    </Suspense>
  );
}

async function SolutionPageContent({ params }: { params: PageProps<"/solutions/[slug]">["params"] }) {
  const { slug } = await params;
  const s = getSolution(slug);
  if (!s) notFound();
  const related = solutions.filter((x) => x.slug !== s.slug);

  return (
    <>
      <PageHero
        crumbs={[{ name: s.navLabel, path: `/solutions/${s.slug}` }]}
        eyebrow={s.eyebrow}
        title={s.h1}
        lead={s.lead}
        visual={<Vignette kind={s.vignette} className="w-full max-w-[460px] [&>div]:mx-auto" />}
      >
        <WhatsAppButton />
      </PageHero>

      <section aria-labelledby="what-title" className="section-y border-t border-line bg-paper-2">
        <div className="container-x">
          <Eyebrow num="01">What you can do</Eyebrow>
          <h2 id="what-title" className="display display-m mb-12 max-w-[20ch]">
            Built for how Indian businesses use {s.navLabel.toLowerCase().includes("instagram") ? "Instagram" : "WhatsApp"}.
          </h2>
          <ul className="grid gap-5 md:grid-cols-2">
            {s.cards.map((c, i) => (
              <Reveal as="li" key={c.title} delay={i * 0.06} className="rounded-[var(--radius-card)] bg-white p-7 shadow-1 ring-1 ring-line md:p-9">
                <span className="font-mono text-sm text-muted">0{i + 1}</span>
                <h3 className="mt-4 text-xl font-semibold">{c.title}</h3>
                <p className="mt-2 text-[17px] leading-relaxed text-muted">{c.body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="steps-title" className="section-y">
        <div className="container-x">
          <Eyebrow num="02">How it works</Eyebrow>
          <h2 id="steps-title" className="display display-m mb-14 max-w-[20ch]">
            Three steps from sign-up to your first reply.
          </h2>
          <StepsList items={s.steps} />
          <div className="mt-14">
            <WhatsAppButton />
          </div>
        </div>
      </section>

      <Faq items={s.faqs} num="03" title="Common questions." />

      <section aria-label="Related features" className="border-t border-line">
        <div className="container-x py-12">
          <p className="mono-label mb-4 text-muted">Also see</p>
          <ul className="flex flex-wrap gap-3">
            {related.map((r) => (
              <li key={r.slug}>
                <Link
                  href={`/solutions/${r.slug}`}
                  className="group inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-4 py-2.5 font-medium hover:border-ink"
                >
                  {r.navLabel}
                  <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              </li>
            ))}
            <li>
              <Link href="/features" className="inline-flex items-center rounded-full border border-line bg-white px-4 py-2.5 font-medium hover:border-ink">
                All features
              </Link>
            </li>
          </ul>
        </div>
      </section>

      <ClosingCta />
    </>
  );
}
