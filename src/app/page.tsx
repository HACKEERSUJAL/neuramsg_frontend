import type { Metadata } from "next";
import { site } from "@/config/site";
import { homeFaqs } from "@/data/home";
import { JsonLd, pageMetadata, softwareLd } from "@/lib/seo";
import { Hero } from "@/components/home/Hero";
import { IndustryStrip } from "@/components/home/IndustryStrip";
import { Problem } from "@/components/home/Problem";
import { Broadcast } from "@/components/home/Broadcast";
import { HowItWorks } from "@/components/home/HowItWorks";
import { FeatureRows } from "@/components/home/FeatureRows";
import { ProductTour } from "@/components/home/ProductTour";
import { UseCases } from "@/components/home/UseCases";
import { PricingTeaser } from "@/components/home/PricingTeaser";
import { VideoBand } from "@/components/home/VideoBand";
import { Bento } from "@/components/home/Bento";
import { Faq } from "@/components/shared/Faq";
import { ClosingCta } from "@/components/shared/ClosingCta";

export const metadata: Metadata = pageMetadata({
  title: "NeuraMsg: WhatsApp & Instagram Automation for India",
  description: site.description,
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <IndustryStrip />
      <Problem />
      <VideoBand />
      <Broadcast />
      <HowItWorks />
      <FeatureRows />
      <Bento />
      <ProductTour />
      <UseCases />
      <PricingTeaser />
      <Faq items={homeFaqs} num="10" />
      <ClosingCta />
      <JsonLd data={softwareLd} />
    </>
  );
}
