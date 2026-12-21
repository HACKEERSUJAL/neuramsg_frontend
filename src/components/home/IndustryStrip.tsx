import { industries } from "@/data/home";
import { LogoSymbol } from "@/components/ui/Brand";

/** M-3: CSS marquee, pauses on hover/focus; static under reduced motion. */
export function IndustryStrip() {
  const items = [...industries, ...industries];
  return (
    <section aria-label="Industries we serve" className="border-y border-line bg-paper">
      <div className="container-x flex flex-col gap-3 py-5 md:flex-row md:items-center md:gap-8">
        <p className="mono-label shrink-0 text-muted">Built for businesses that sell on chat</p>
        <div className="marquee relative flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
          <ul className="marquee-track flex w-max items-center gap-3 motion-reduce:w-auto motion-reduce:flex-wrap">
            {items.map((name, i) => (
              <li
                key={`${name}-${i}`}
                aria-hidden={i >= industries.length}
                className="flex items-center gap-3 motion-reduce:[&:nth-child(n+9)]:hidden"
              >
                <span className="whitespace-nowrap rounded-full border border-line bg-white px-4 py-2 text-[15px] font-medium">
                  {name}
                </span>
                <LogoSymbol className="size-3.5 text-vermilion" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
