import type { Metadata } from "next";
import { Suspense } from "react";
import { PageSkeleton } from "@/components/shared/PageSkeleton";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check } from "lucide-react";
import { getIndustry, industryList } from "@/data/industries";
import { pageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/shared/PageHero";
import { Faq } from "@/components/shared/Faq";
import { ClosingCta } from "@/components/shared/ClosingCta";
import { IndustryChat, TemplateCard } from "@/components/industries/IndustryBits";
import { AutoVideo } from "@/components/ui/AutoVideo";
import { WhatsAppButton, LinkButton } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/Brand";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/motion/Reveal";

export function generateStaticParams() {
  return industryList.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: PageProps<"/industries/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const ind = getIndustry(slug);
  if (!ind) return {};
  return pageMetadata({ title: ind.metaTitle, description: ind.metaDescription, path: `/industries/${ind.slug}` });
}

// params are read inside <Suspense> so the App Shell stays shareable across links (instant navigations).
export default function IndustryPage({ params }: PageProps<"/industries/[slug]">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <IndustryPageContent params={params} />
    </Suspense>
  );
}

async function IndustryPageContent({ params }: { params: PageProps<"/industries/[slug]">["params"] }) {
  const { slug } = await params;
  const ind = getIndustry(slug);
  if (!ind) notFound();
  const others = industryList.filter((i) => i.slug !== ind.slug);

  return (
    <>
      {/* Hero: copy + cinematic video card */}
      <section className="relative overflow-hidden pb-16 pt-8 md:pb-24 md:pt-12">
        <div className="container-x grid items-center gap-10 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <Breadcrumbs items={[{ name: "Industries", path: "/industries" }, { name: ind.navLabel, path: `/industries/${ind.slug}` }]} />
            <p className="mono-label mb-5 text-vermilion-strong">{ind.eyebrow}</p>
            <h1 className="display display-l max-w-[14ch]">{ind.h1}</h1>
            <p className="lead mt-6 max-w-[50ch] text-muted">{ind.lead}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <WhatsAppButton className="w-full sm:w-auto">Book a demo on WhatsApp</WhatsAppButton>
              <LinkButton href="/features" arrow className="w-full sm:w-auto">
                See all features
              </LinkButton>
            </div>
          </div>
          <div className="relative lg:col-span-6">
            <div className="glow-drift pointer-events-none absolute -inset-10 -z-10 rounded-full bg-[radial-gradient(closest-side,rgb(239_61_35/0.18),transparent)]" />
            <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] bg-night shadow-3 ring-1 ring-line lg:aspect-[5/6]">
              <AutoVideo name={ind.video} priority />
              <div className="absolute inset-0 bg-gradient-to-t from-night/70 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3 md:bottom-6 md:left-6 md:right-6">
                <div className="max-w-[300px] rounded-2xl bg-white/95 p-3.5 shadow-2 backdrop-blur">
                  <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-muted">
                    <WhatsAppIcon className="size-3.5 text-[#25D366]" /> New message
                  </p>
                  <p className="mt-1 text-[14px] font-medium leading-snug">{ind.chat[0].text}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pains on night */}
      <section aria-labelledby="pain-title" className="grain on-night bg-night text-paper">
        <div className="container-x section-y">
          <Eyebrow num="01" onNight>Sound familiar?</Eyebrow>
          <h2 id="pain-title" className="display display-m max-w-[18ch]">
            What slows {ind.navLabel.toLowerCase()} teams down.
          </h2>
          <ul className="mt-12 grid gap-4 md:grid-cols-3">
            {ind.pains.map((p, i) => (
              <Reveal as="li" key={p.title} delay={i * 0.06} className="rounded-[var(--radius-card)] bg-night-2 p-7 ring-1 ring-paper/10">
                <span className="font-mono text-sm text-vermilion-bright">0{i + 1}</span>
                <h3 className="mt-6 text-[22px] font-semibold leading-tight">{p.title}</h3>
                <p className="mt-3 leading-relaxed text-on-night-muted">{p.body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Chat flow */}
      <section aria-labelledby="flow-title" className="section-y overflow-hidden">
        <div className="container-x grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6 lg:order-2">
            <Eyebrow num="02">How it looks</Eyebrow>
            <h2 id="flow-title" className="display display-m max-w-[16ch]">
              {ind.chatTitle}.
            </h2>
            <p className="mt-6 max-w-[48ch] text-[17px] leading-relaxed text-muted">
              Built in the no-code flow builder. Buttons collect answers, every reply is saved to the contact, and a person
              takes over when the question needs one.
            </p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {ind.features.map((f) => (
                <li key={f.title} className="flex gap-2.5">
                  <Check aria-hidden className="mt-1 size-4 shrink-0 text-leaf" strokeWidth={3} />
                  <span className="font-medium">{f.title}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative flex justify-center lg:col-span-6 lg:order-1">
            <div className="absolute inset-x-6 inset-y-10 -z-10 overflow-hidden rounded-[32px] md:inset-x-0">
              <Image quality={85} src={ind.photo2.src} alt="" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover opacity-90" />
              <div className="absolute inset-0 bg-paper/30" />
            </div>
            <IndustryChat lines={ind.chat} title="Your Business" className="my-4" />
          </div>
        </div>
      </section>

      {/* Features with photo */}
      <section aria-labelledby="feat-title" className="section-y border-t border-line bg-paper-2">
        <div className="container-x">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Eyebrow num="03">What you get</Eyebrow>
              <h2 id="feat-title" className="display display-m max-w-[18ch]">
                Everything your team needs on chat.
              </h2>
            </div>
          </div>
          <div className="mt-12 grid gap-5 lg:grid-cols-12">
            <div className="relative min-h-[320px] overflow-hidden rounded-[var(--radius-media)] lg:col-span-5 lg:row-span-2">
              <Image quality={85} src={ind.photo.src} alt={ind.photo.alt} fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" />
            </div>
            <ul className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
              {ind.features.map((f, i) => (
                <Reveal as="li" key={f.title} delay={i * 0.05} className="rounded-[var(--radius-card)] bg-white p-7 shadow-1 ring-1 ring-line">
                  <span className="grid size-10 place-items-center rounded-xl bg-vermilion-tint font-mono text-sm font-semibold text-vermilion-deep">
                    0{i + 1}
                  </span>
                  <h3 className="mt-5 text-xl font-semibold">{f.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{f.body}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Templates */}
      <section aria-labelledby="tpl-title" className="section-y">
        <div className="container-x">
          <Eyebrow num="04">Ready-made templates</Eyebrow>
          <h2 id="tpl-title" className="display display-m max-w-[20ch]">
            Start with messages that already work.
          </h2>
          <p className="mt-5 max-w-[52ch] text-[17px] leading-relaxed text-muted">
            Edit these examples, submit them to Meta from NeuraMsg, and send them to an Excel list or trigger them from a flow.
          </p>
          <ul className="mt-12 grid gap-5 md:grid-cols-3">
            {ind.templates.map((t, i) => (
              <Reveal as="li" key={t.name} delay={i * 0.06}>
                <TemplateCard t={t} />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <Faq items={ind.faqs} num="05" title="Common questions." />

      <section aria-labelledby="more-ind" className="border-t border-line">
        <div className="container-x py-14">
          <h2 id="more-ind" className="mono-label mb-6 text-muted">
            Other industries
          </h2>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/industries/${o.slug}`} className="group relative block aspect-[4/3] overflow-hidden rounded-[var(--radius-card)]">
                  <Image quality={85} src={o.photo.src} alt="" fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover transition-transform duration-[var(--dur-slow)] group-hover:scale-105" />
                  <span className="absolute inset-0 bg-gradient-to-t from-night/80 to-transparent" />
                  <span className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-lg font-semibold text-white">
                    {o.navLabel}
                    <ArrowUpRight aria-hidden className="size-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ClosingCta />
    </>
  );
}
