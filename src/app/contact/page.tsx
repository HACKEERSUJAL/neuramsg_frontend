import type { Metadata } from "next";
import QRCode from "qrcode";
import { IndianRupee, Mail, MessageCircle } from "lucide-react";
import { site, whatsappLink } from "@/config/site";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/shared/PageHero";
import { AutoVideo } from "@/components/ui/AutoVideo";
import { WhatsAppIcon } from "@/components/ui/Brand";
import { FacebookIcon, InstagramIcon } from "@/components/ui/Brand";

export const metadata: Metadata = pageMetadata({
  title: "Contact NeuraMsg: Book a Demo on WhatsApp",
  description:
    "Talk to the NeuraMsg team on WhatsApp. Book a free demo, ask about pricing or get help connecting your WhatsApp Business number.",
  path: "/contact",
});

export default async function ContactPage() {
  // A-11: QR for desktop visitors who want to continue on their phone (generated at build time)
  const qrSvg = await QRCode.toString(whatsappLink("demo"), {
    type: "svg",
    margin: 0,
    color: { dark: "#1e1a17", light: "#ffffff00" },
  });

  const cards = [
    {
      icon: MessageCircle,
      title: "Book a demo",
      body: "A 20-minute walkthrough with your own use case. We'll also help you connect your number.",
      cta: "Book on WhatsApp",
      href: whatsappLink("demo"),
      primary: true,
    },
    {
      icon: IndianRupee,
      title: "Pricing questions",
      body: "Ask about early-access plans and what Meta charges for your kind of messages.",
      cta: "Ask on WhatsApp",
      href: whatsappLink("pricing"),
    },
    {
      icon: Mail,
      title: "Email us",
      body: "For partnerships, agencies and anything that needs an attachment.",
      cta: site.email,
      href: `mailto:${site.email}`,
    },
  ];

  return (
    <>
      <PageHero
        crumbs={[{ name: "Contact", path: "/contact" }]}
        eyebrow="Contact"
        title="Talk to a person, on WhatsApp."
        lead="The fastest way to reach us is WhatsApp. Tell us your business and what you want to automate, and we'll set up a demo around it."
        visual={
          <div className="relative aspect-[4/5] w-full max-w-[440px] overflow-hidden rounded-[28px] bg-night shadow-3">
            <AutoVideo name="hero-whatsapp-reply" priority />
            <div className="absolute inset-0 bg-gradient-to-t from-night/80 via-transparent to-transparent" />
            <div className="absolute inset-x-5 bottom-5 space-y-2">
              <div className="ml-auto w-fit max-w-[85%] rounded-[16px] rounded-tr-[4px] bg-[#DCF8C6] px-3.5 py-2.5 text-[14px] shadow-2">
                Hi NeuraMsg 👋 I&apos;d like a demo for my business.
              </div>
              <p className="flex items-center justify-end gap-1.5 font-mono text-[11px] text-white/80">
                <WhatsAppIcon className="size-3.5 text-[#25D366]" /> {site.whatsapp.display}
              </p>
            </div>
          </div>
        }
      />

      <section aria-label="Ways to reach us" className="pb-20 md:pb-28">
        <div className="container-x grid gap-5 lg:grid-cols-3">
          {cards.map(({ icon: Icon, title, body, cta, href, primary }) => {
            const external = href.startsWith("http");
            return (
              <a
                key={title}
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                className={
                  primary
                    ? "group flex flex-col rounded-[var(--radius-card)] bg-vermilion-strong p-8 text-white shadow-2 transition-colors hover:bg-vermilion-deep"
                    : "group flex flex-col rounded-[var(--radius-card)] bg-white p-8 shadow-1 ring-1 ring-line transition-shadow hover:shadow-2"
                }
              >
                <Icon aria-hidden className="size-7" />
                <h2 className="mt-6 text-2xl font-semibold">{title}</h2>
                <p className={primary ? "mt-2 flex-1 text-white/90" : "mt-2 flex-1 text-muted"}>{body}</p>
                <span className="mt-8 font-semibold underline decoration-1 underline-offset-4 group-hover:decoration-2">
                  {cta} →
                </span>
              </a>
            );
          })}
        </div>

        <div className="container-x mt-5 grid gap-5 lg:grid-cols-3">
          <div className="hidden items-center gap-6 rounded-[var(--radius-card)] bg-paper-2 p-8 lg:col-span-2 lg:flex">
            <div
              className="size-32 shrink-0 rounded-xl bg-white p-3"
              role="img"
              aria-label="QR code that opens a WhatsApp chat with NeuraMsg"
              dangerouslySetInnerHTML={{ __html: qrSvg }}
            />
            <div>
              <h2 className="text-xl font-semibold">On a laptop? Scan to continue on your phone.</h2>
              <p className="mt-2 text-muted">
                Point your phone camera at the code to open a WhatsApp chat with us: {site.whatsapp.display}
              </p>
            </div>
          </div>
          <div className="rounded-[var(--radius-card)] bg-paper-2 p-8">
            <h2 className="text-xl font-semibold">Follow NeuraMsg</h2>
            <div className="mt-4 flex flex-col gap-3">
              <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-medium hover:text-vermilion-strong">
                <InstagramIcon className="size-5" /> Instagram · @neuramsg
              </a>
              <a href={site.social.facebook} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-medium hover:text-vermilion-strong">
                <FacebookIcon className="size-5" /> Facebook · NeuraMsg
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
