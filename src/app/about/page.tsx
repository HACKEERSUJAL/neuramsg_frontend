import type { Metadata } from "next";
import Image from "next/image";
import { pageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/shared/PageHero";
import { ClosingCta } from "@/components/shared/ClosingCta";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { WhatsAppButton } from "@/components/ui/Button";

export const metadata: Metadata = pageMetadata({
  title: "About NeuraMsg: Who We Are and Why",
  description:
    "NeuraMsg helps Indian businesses sell and support customers on WhatsApp and Instagram, using the official Meta APIs. Meet the team behind it.",
  path: "/about",
});

const values = [
  {
    title: "Honest pricing",
    body: "We show what Meta charges and what we charge, before you send anything.",
  },
  {
    title: "Official APIs only",
    body: "No grey-market tools that put your number at risk. We build on Meta's official WhatsApp and Instagram APIs.",
  },
  {
    title: "Setup with a human",
    body: "Your first broadcast and chatbot are set up with you on a call, not through a support ticket.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="pb-20 pt-10 md:pb-28 md:pt-14">
        <div className="container-x grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6">
            <Breadcrumbs items={[{ name: "About", path: "/about" }]} />
            <p className="mono-label mb-5 text-vermilion-strong">About us</p>
            <h1 className="display display-l max-w-[13ch]">We build for businesses that run on chat.</h1>
            <div className="mt-8 max-w-[56ch] space-y-5 text-[18px] leading-relaxed text-muted">
              <p>
                In India, business happens on WhatsApp. Shops send price lists, brokers share brochures, tutors post class
                updates, and customers expect a reply in minutes.
              </p>
              <p>
                Most of that work still runs on one phone, a few forwarded messages and a lot of memory. Leads get missed.
                Numbers get blocked. Good staff burn out answering the same question.
              </p>
              <p className="text-ink">
                NeuraMsg exists to fix that: the official WhatsApp and Instagram APIs, a chatbot anyone can build, and an
                inbox the whole team can share.
              </p>
            </div>
            <div className="mt-9">
              <WhatsAppButton>Say hello on WhatsApp</WhatsAppButton>
            </div>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-media)]">
              <Image quality={85}
                src="/images/stock/about-hero-global.webp"
                alt="A smiling customer chatting on her smartphone over coffee in a sunlit café"
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Businesses that run on chat" className="pb-20 md:pb-28">
        <div className="container-x">
          <ul className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
            {[
              { src: "/images/stock/about-retail-global.webp", alt: "A smiling shop owner helping a customer at a bright plant-filled retail counter", cap: "Retail" },
              { src: "/images/stock/about-wholesale-global.webp", alt: "Stacked wholesale shipping boxes on sunlit warehouse racking", cap: "Wholesale" },
              { src: "/images/stock/about-boutiques-global.webp", alt: "Curated shirts and jackets hanging under warm pendant lights in a modern boutique", cap: "Boutiques" },
              { src: "/images/stock/about-clinics-global.webp", alt: "A smiling doctor in a white coat outdoors in warm natural light", cap: "Clinics" },
            ].map((p, i) => (
              <li key={p.src} className={i % 2 ? "md:mt-12" : ""}>
                <figure className="group relative aspect-[3/4] overflow-hidden rounded-[var(--radius-media)]">
                  <Image quality={85} src={p.src} alt={p.alt} fill sizes="(min-width:768px) 25vw, 50vw" className="object-cover transition-transform duration-[900ms] group-hover:scale-[1.04]" />
                  <figcaption className="absolute bottom-3 left-3 rounded-full bg-paper px-3 py-1 text-[13px] font-semibold">{p.cap}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="values-title" className="section-y border-t border-line bg-paper-2">
        <div className="container-x">
          <Eyebrow num="01">What we believe</Eyebrow>
          <h2 id="values-title" className="display display-m mb-12 max-w-[18ch]">
            Three promises we keep.
          </h2>
          <ul className="grid gap-5 md:grid-cols-3">
            {values.map((v, i) => (
              <li key={v.title} className="rounded-[var(--radius-card)] bg-white p-7 shadow-1 ring-1 ring-line md:p-9">
                <span className="font-mono text-sm text-vermilion-strong">0{i + 1}</span>
                <h3 className="mt-4 text-xl font-semibold">{v.title}</h3>
                <p className="mt-2 text-[17px] leading-relaxed text-muted">{v.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ClosingCta title="Let's talk about your business." />
    </>
  );
}
