import { steps } from "@/data/home";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { WhatsAppButton } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";

export function StepsList({ items }: { items: { title: string; body: string }[] }) {
  const cols = items.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4";
  return (
    <ol className={`relative grid gap-10 md:grid-cols-2 md:gap-x-8 ${cols}`}>
      {/* dashed connector (desktop) */}
      <span
        aria-hidden
        className="absolute left-6 right-[12%] top-6 hidden border-t-[1.5px] border-dashed border-ink/25 lg:block"
      />
      {/* dashed connector (mobile) */}
      <span aria-hidden className="absolute bottom-6 left-6 top-6 border-l-[1.5px] border-dashed border-ink/25 md:hidden" />
      {items.map((s, i) => (
        <Reveal as="li" key={s.title} delay={i * 0.12} className="relative pl-16 md:pl-0">
          <span className="absolute left-0 top-0 grid size-12 place-items-center rounded-full border-[1.5px] border-vermilion bg-paper font-mono text-sm font-medium text-vermilion-strong md:relative">
            0{i + 1}
          </span>
          <h3 className="mt-0 text-xl font-semibold md:mt-6">{s.title}</h3>
          <p className="mt-2 max-w-[34ch] text-[16px] leading-relaxed text-muted">{s.body}</p>
        </Reveal>
      ))}
    </ol>
  );
}

export function HowItWorks() {
  return (
    <section id="how-it-works" aria-labelledby="how-title" className="section-y">
      <div className="container-x">
        <Eyebrow num="04">How it works</Eyebrow>
        <h2 id="how-title" className="display display-l mb-14 max-w-[16ch] md:mb-20">
          Live on the official WhatsApp API in four steps.
        </h2>
        <StepsList items={steps} />
        <div className="mt-14">
          <WhatsAppButton />
        </div>
      </div>
    </section>
  );
}
