import { Plus } from "lucide-react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { TextLink } from "@/components/ui/Button";
import { whatsappLink } from "@/config/site";
import { JsonLd, faqLd } from "@/lib/seo";

export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="border-t border-line">
      {items.map((f, i) => (
        <details key={f.q} className="faq group border-b border-line" open={i === 0}>
          <summary className="flex cursor-pointer items-start justify-between gap-6 py-6 text-[clamp(1.125rem,1.5vw,1.3rem)] font-semibold leading-snug">
            {f.q}
            <Plus
              aria-hidden
              className="faq-icon mt-0.5 size-6 shrink-0 text-vermilion-strong transition-transform duration-[var(--dur-fast)] ease-[var(--ease-out)]"
            />
          </summary>
          <p className="max-w-[62ch] pb-7 text-[17px] leading-relaxed text-muted">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function Faq({
  items,
  num,
  title = "Questions people ask us first.",
}: {
  items: { q: string; a: string }[];
  num?: string;
  title?: string;
}) {
  return (
    <section aria-labelledby="faq-title" className="section-y">
      <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-[120px]">
            <Eyebrow num={num}>FAQ</Eyebrow>
            <h2 id="faq-title" className="display display-l max-w-[10ch]">
              {title}
            </h2>
            <p className="mt-6 text-[17px] text-muted">Still unsure?</p>
            <TextLink href={whatsappLink("question")} external className="mt-1">
              Ask us on WhatsApp
            </TextLink>
          </div>
        </div>
        <div className="lg:col-span-7 lg:col-start-6">
          <FaqList items={items} />
        </div>
      </div>
      <JsonLd data={faqLd(items)} />
    </section>
  );
}
