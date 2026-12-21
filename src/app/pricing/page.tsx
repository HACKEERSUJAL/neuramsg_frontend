import type { Metadata } from "next";
import { Check } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/shared/PageHero";
import { Faq } from "@/components/shared/Faq";
import { ClosingCta } from "@/components/shared/ClosingCta";
import { MetaChargesCard } from "@/components/home/PricingTeaser";
import { WhatsAppButton } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

export const metadata: Metadata = pageMetadata({
  title: "NeuraMsg Pricing: WhatsApp API Plans in INR",
  description:
    "Simple monthly plans for WhatsApp and Instagram automation. Meta message charges shown before you send. Ask about early-access pricing on WhatsApp.",
  path: "/pricing",
});

const plans = [
  {
    name: "Starter",
    who: "For a single shop or solo founder",
    features: ["1 WhatsApp number", "2 team members", "Bulk broadcasts from Excel", "Chatbot builder", "Shared inbox"],
  },
  {
    name: "Growth",
    who: "For growing sales and support teams",
    recommended: true,
    features: [
      "Everything in Starter",
      "5 team members",
      "Instagram automation",
      "Advanced flows and conditions",
      "Campaign and agent reports",
    ],
  },
  {
    name: "Agency",
    who: "For agencies and multi-brand businesses",
    features: ["Everything in Growth", "Multiple client workspaces", "More team members", "Priority support"],
  },
];

const pricingFaqs = [
  {
    q: "Why don't you show prices yet?",
    a: "We're onboarding our first customers personally and setting early-access prices with them. Message us on WhatsApp with your business type and we'll share the plan that fits.",
  },
  {
    q: "Are Meta's message charges included?",
    a: "No. WhatsApp template messages are billed by Meta per message, at Meta's published rates. NeuraMsg shows you the estimated charge before every broadcast, so there are no surprises.",
  },
  {
    q: "Are replies to customers free?",
    a: "Replies sent within 24 hours of the customer's last message fall inside WhatsApp's customer service window and are free of Meta charges.",
  },
  {
    q: "Can I change plans later?",
    a: "Yes. You can move up or down as your team and message volume change.",
  },
];

export default function PricingPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Pricing", path: "/pricing" }]}
        eyebrow="Pricing"
        title="Pricing that grows with your chats."
        lead="Early-access pricing for our first customers. Tell us about your business and we'll share the plan that fits."
        center
      />

      <section aria-label="Plans" className="pb-20 md:pb-28">
        <div className="container-x">
          <ul className="grid gap-5 lg:grid-cols-3">
            {plans.map((p) => (
              <li
                key={p.name}
                className={cn(
                  "flex flex-col rounded-[var(--radius-card)] bg-white p-7 md:p-9",
                  p.recommended ? "ring-2 ring-ink shadow-2" : "ring-1 ring-line shadow-1",
                )}
              >
                <div className="flex items-center justify-between gap-4">
                  <h2 className="display text-[2.25rem]">{p.name}</h2>
                  {p.recommended && (
                    <span className="rounded-full bg-ink px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-paper">
                      Recommended
                    </span>
                  )}
                </div>
                <p className="mt-1 text-muted">{p.who}</p>
                <p className="mt-6 border-y border-line py-5">
                  <span className="block text-2xl font-semibold">Early-access price</span>
                  <span className="font-mono text-[12px] text-muted">On request · billed monthly in INR</span>
                </p>
                <ul className="mt-6 flex-1 space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-3 text-[16px]">
                      <Check aria-hidden className="mt-0.5 size-5 shrink-0 text-leaf" strokeWidth={2.5} />
                      {f}
                    </li>
                  ))}
                </ul>
                <WhatsAppButton
                  intent="plan"
                  plan={p.name}
                  variant={p.recommended ? "primary" : "secondary"}
                  className="mt-8 w-full"
                >
                  {`Ask about ${p.name}`}
                </WhatsAppButton>
              </li>
            ))}
          </ul>

          <div className="mx-auto mt-14 max-w-[760px]">
            <MetaChargesCard />
          </div>
        </div>
      </section>

      <Faq items={pricingFaqs} title="Pricing questions." />
      <ClosingCta />
    </>
  );
}
