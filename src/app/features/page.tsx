import type { Metadata } from "next";
import { BarChart3, Bot, Contact, Inbox, Megaphone, Settings2 } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/shared/PageHero";
import { ClosingCta } from "@/components/shared/ClosingCta";
import { FeatureVisual } from "@/components/home/FeatureRows";
import { featureRows } from "@/data/home";
import { WhatsAppButton, TextLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/motion/Reveal";
import { Vignette } from "@/components/mockups/Vignettes";

export const metadata: Metadata = pageMetadata({
  title: "Features: WhatsApp Broadcasts, Chatbot & Inbox | NeuraMsg",
  description:
    "Bulk WhatsApp broadcasts from Excel, a drag-and-drop chatbot builder, Instagram comment-to-DM and a shared team inbox. See every NeuraMsg feature.",
  path: "/features",
});

const groups = [
  {
    icon: Megaphone,
    title: "Messaging",
    items: ["Bulk broadcasts from Excel or CSV", "Personalised template variables", "Scheduled sends", "Pacing inside your daily limit"],
  },
  {
    icon: Bot,
    title: "Automation",
    items: ["Drag-and-drop flow builder", "Keyword triggers", "Instagram comment-to-DM", "Business-hours replies", "Human handover"],
  },
  {
    icon: Inbox,
    title: "Team inbox",
    items: ["WhatsApp, Instagram, SMS and email in one place", "Assignment and round-robin", "Internal notes and labels", "Quick replies"],
  },
  {
    icon: Contact,
    title: "Contacts",
    items: ["Excel and CSV import", "Tags and custom fields", "Opt-in and opt-out tracking", "Full conversation history"],
  },
  {
    icon: BarChart3,
    title: "Reporting",
    items: ["Delivered, read and replied per campaign", "Agent response times", "Cost estimate before every broadcast"],
  },
  {
    icon: Settings2,
    title: "Account",
    items: ["Team roles and permissions", "Template builder with approval status", "Guided Meta onboarding"],
  },
];

export default function FeaturesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Features", path: "/features" }]}
        eyebrow="Features"
        title="Everything you need to sell and support on chat."
        lead="NeuraMsg brings broadcasts, automation and conversations together, so your team stops switching between phones and apps."
        visual={<Vignette kind="inbox" className="w-full max-w-[420px] [&>div]:mx-auto" />}
      >
        <WhatsAppButton />
      </PageHero>

      <section aria-labelledby="groups-title" className="section-y border-t border-line bg-paper-2">
        <div className="container-x">
          <Eyebrow num="01">At a glance</Eyebrow>
          <h2 id="groups-title" className="display display-m mb-12 max-w-[18ch]">
            Six parts. One login.
          </h2>
          <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {groups.map(({ icon: Icon, title, items }, i) => (
              <Reveal as="li" key={title} delay={i * 0.05} className="rounded-[var(--radius-card)] bg-white p-7 shadow-1 ring-1 ring-line">
                <span className="grid size-11 place-items-center rounded-xl bg-vermilion-tint text-vermilion-strong">
                  <Icon aria-hidden className="size-5" />
                </span>
                <h3 className="mt-5 text-xl font-semibold">{title}</h3>
                <ul className="mt-3 space-y-2 text-[16px] text-muted">
                  {items.map((it) => (
                    <li key={it} className="flex gap-2">
                      <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-vermilion" />
                      {it}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section aria-label="Feature details" className="section-y">
        <div className="container-x space-y-24 md:space-y-32">
          {featureRows.map((row, i) => (
            <article key={row.label} className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
              <div className={i % 2 ? "lg:order-2 lg:col-span-5 lg:col-start-8" : "lg:col-span-5"}>
                <p className="mono-label mb-4 text-vermilion-strong">{row.label}</p>
                <h2 className="display display-m max-w-[16ch]">{row.title}</h2>
                <p className="mt-5 max-w-[50ch] text-[17px] leading-relaxed text-muted">{row.body}</p>
                <TextLink href={row.href} className="mt-6">
                  Learn more
                </TextLink>
              </div>
              <div className={i % 2 ? "lg:order-1 lg:col-span-6" : "lg:col-span-6 lg:col-start-7"}>
                <FeatureVisual row={row} />
              </div>
            </article>
          ))}
        </div>
      </section>

      <ClosingCta />
    </>
  );
}
