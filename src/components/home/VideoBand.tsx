import { AutoVideo } from "@/components/ui/AutoVideo";
import { WhatsAppButton } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";

const facts = [
  { n: "4", label: "channels: WhatsApp, Instagram, SMS, email" },
  { n: "1", label: "shared inbox for your whole team" },
  { n: "0", label: "lines of code to build a chatbot" },
  { n: "24×7", label: "auto-replies, even after you close" },
];

/** Cinematic full-bleed video band. Facts are product capabilities, not invented stats. */
export function VideoBand() {
  return (
    <section aria-labelledby="band-title" className="relative isolate overflow-hidden bg-night text-white">
      <div className="absolute inset-0 -z-10">
        <AutoVideo name="texting-night" />
        <div className="absolute inset-0 bg-gradient-to-r from-night/90 via-night/65 to-night/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-night via-transparent to-transparent" />
      </div>

      <div className="container-x flex min-h-[88svh] flex-col justify-between gap-16 py-20 md:py-28">
        <div>
          <p className="mono-label mb-6 flex items-center gap-2 text-white/70">
            <span className="relative flex size-2">
              <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-70 motion-reduce:hidden" />
              <span className="relative size-2 rounded-full bg-[#25D366]" />
            </span>
            Online while you&apos;re offline
          </p>
          <h2 id="band-title" className="display display-xl max-w-[12ch]">
            Your shop closes at 9. Your WhatsApp doesn&apos;t.
          </h2>
          <p className="mt-7 max-w-[46ch] text-[clamp(1.0625rem,1.5vw,1.3125rem)] leading-relaxed text-white/80">
            The chatbot answers prices, timings and order status at midnight, and leaves the serious leads tagged and
            waiting for your team in the morning.
          </p>
          <div className="mt-9">
            <WhatsAppButton variant="on-night" />
          </div>
        </div>

        <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-[var(--radius-card)] bg-white/15 ring-1 ring-white/15 backdrop-blur-sm md:grid-cols-4">
          {facts.map((f, i) => (
            <Reveal as="li" key={f.n} delay={i * 0.06} className="bg-night/55 p-5 md:p-7">
              <p className="display text-[clamp(2.5rem,5vw,4.5rem)] leading-none text-white">{f.n}</p>
              <p className="mt-3 max-w-[22ch] text-[14px] leading-snug text-white/75 md:text-[15px]">{f.label}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
