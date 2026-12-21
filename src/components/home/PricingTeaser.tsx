import { Eyebrow } from "@/components/ui/Eyebrow";
import { TextLink, WhatsAppButton } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";

export function MetaChargesCard() {
  const rows = [
    { type: "Marketing templates", note: "Offers, announcements, festive sales" },
    { type: "Utility templates", note: "Order updates, reminders, alerts" },
    { type: "Authentication templates", note: "One-time passwords" },
  ];
  return (
    <div className="rounded-[var(--radius-card)] bg-white p-6 shadow-1 ring-1 ring-line md:p-8">
      <p className="mono-label text-muted">WhatsApp charges, explained</p>
      <ul className="mt-4 divide-y divide-line">
        {rows.map((r) => (
          <li key={r.type} className="flex items-start justify-between gap-6 py-3.5">
            <span>
              <span className="block font-semibold">{r.type}</span>
              <span className="block text-sm text-muted">{r.note}</span>
            </span>
            <span className="shrink-0 font-mono text-xs text-muted">Billed by Meta per message</span>
          </li>
        ))}
        <li className="flex items-start justify-between gap-6 py-3.5">
          <span>
            <span className="block font-semibold">Customer service replies</span>
            <span className="block text-sm text-muted">Within 24 hours of the customer&apos;s last message</span>
          </span>
          <span className="shrink-0 rounded-full bg-leaf/12 px-2.5 py-1 font-mono text-xs font-medium text-leaf">Free</span>
        </li>
      </ul>
      <p className="mt-4 text-xs leading-relaxed text-muted">
        Rates are set by Meta and can change. NeuraMsg shows the estimated cost before every broadcast.
      </p>
    </div>
  );
}

export function PricingTeaser() {
  return (
    <section aria-labelledby="pricing-title" className="section-y bg-paper-2">
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-8">
        <Reveal className="lg:col-span-5">
          <Eyebrow num="09">Pricing</Eyebrow>
          <h2 id="pricing-title" className="display display-l max-w-[12ch]">
            Simple plans. No surprises.
          </h2>
          <p className="mt-6 max-w-[44ch] text-[17px] leading-relaxed text-muted">
            Pay a monthly plan for NeuraMsg. WhatsApp template messages are billed at Meta&apos;s rates, and you see the cost
            before you send. Early-access pricing is available for our first customers.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <WhatsAppButton intent="pricing">Ask about early-access pricing</WhatsAppButton>
            <TextLink href="/pricing">See plans</TextLink>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
          <MetaChargesCard />
        </Reveal>
      </div>
    </section>
  );
}
