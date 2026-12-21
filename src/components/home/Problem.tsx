import Image from "next/image";
import { problems } from "@/data/home";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ProblemStack } from "./ProblemCard";

export function Problem() {
  return (
    <section aria-labelledby="problem-title" className="section-y">
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-[120px]">
            <Eyebrow num="02">The problem</Eyebrow>
            <h2 id="problem-title" className="display display-l max-w-[13ch]">
              One phone. Hundreds of chats. Leads slipping through.
            </h2>
            <div className="relative mt-10 hidden aspect-[4/3] max-w-[400px] overflow-hidden rounded-[var(--radius-media)] lg:block">
              <Image quality={85}
                src="/images/stock/woman-glasses-phone.jpg"
                alt="A woman reading messages on her phone"
                fill
                sizes="400px"
                className="object-cover object-[center_30%] saturate-[.9]"
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <ProblemStack items={problems} />
        </div>
      </div>
    </section>
  );
}
