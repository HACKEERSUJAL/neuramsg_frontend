import type { Metadata } from "next";
import { Bubble, PhoneFrame } from "@/components/mockups/Chat";
import { LinkButton, WhatsAppButton } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section className="section-y">
      <div className="container-x grid items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="mono-label mb-5 text-vermilion-strong">Error 404</p>
          <h1 className="display display-l max-w-[12ch]">This chat went unanswered.</h1>
          <p className="lead mt-6 max-w-[44ch] text-muted">
            The page you&apos;re looking for doesn&apos;t exist or has moved. Let&apos;s get you somewhere useful.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <LinkButton href="/" variant="primary" arrow>
              Go to home
            </LinkButton>
            <WhatsAppButton variant="secondary">Book a demo</WhatsAppButton>
          </div>
        </div>
        <div aria-hidden className="flex justify-center lg:col-span-5">
          <PhoneFrame title="NeuraMsg" subtitle="last seen just now" className="scale-90">
            <Bubble from="business" time="11:58" ticks="sent">
              Hello? Is this page still here?
            </Bubble>
          </PhoneFrame>
        </div>
      </div>
    </section>
  );
}
