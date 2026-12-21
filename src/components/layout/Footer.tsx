import Link from "next/link";
import { Mail } from "lucide-react";
import { site, whatsappLink } from "@/config/site";
import { solutions } from "@/data/solutions";
import { industryList } from "@/data/industries";
import { WhatsAppButton } from "@/components/ui/Button";
import { FacebookIcon, InstagramIcon, Logo, WhatsAppIcon } from "@/components/ui/Brand";

const columns = [
  {
    title: "Product",
    links: [
      ...solutions.map((s) => ({ href: `/solutions/${s.slug}`, label: s.navLabel })),
      { href: "/features", label: "All features" },
      { href: "/pricing", label: "Pricing" },
    ],
  },
  {
    title: "Industries",
    links: [
      ...industryList.map((i) => ({ href: `/industries/${i.slug}`, label: i.navLabel })),
      { href: "/industries", label: "All industries" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About" },
      { href: "/contact", label: "Contact" },
      { href: "/blog", label: "Blog" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/privacy", label: "Privacy policy" },
      { href: "/terms", label: "Terms of service" },
      { href: "/refund-policy", label: "Refund policy" },
      { href: "/data-deletion", label: "Data deletion" },
    ],
  },
];

export function Footer() {
  const year = 2026;
  return (
    <footer className="grain on-night overflow-hidden bg-night text-paper">
      <div className="container-x pt-16 md:pt-24">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <p className="display max-w-[16ch] text-[clamp(2.25rem,5vw,4.5rem)] leading-[0.95]">
            {site.tagline}
          </p>
          <div className="flex flex-col gap-3 sm:flex-row md:shrink-0">
            <WhatsAppButton variant="on-night">Book a demo</WhatsAppButton>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-x-6 gap-y-12 border-t border-paper/10 pt-12 md:mt-20 lg:grid-cols-[1.5fr_1fr_1fr_1fr_1fr]">
          <div className="col-span-2 lg:col-span-1">
            <Logo white />
            <p className="mt-5 max-w-[34ch] text-[15px] leading-relaxed text-on-night-muted">
              WhatsApp, Instagram, SMS and email automation for Indian businesses. Built on the official WhatsApp
              Business Platform.
            </p>
            <ul className="mt-6 space-y-2.5 text-[15px]">
              <li>
                <a
                  href={whatsappLink("question")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-vermilion-bright"
                >
                  <WhatsAppIcon className="size-4 text-[#25D366]" /> {site.whatsapp.display}
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 hover:text-vermilion-bright">
                  <Mail className="size-4" aria-hidden /> {site.email}
                </a>
              </li>
            </ul>
            <div className="mt-6 flex gap-2">
              <a
                href={site.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="NeuraMsg on Instagram"
                className="grid size-11 place-items-center rounded-full border border-paper/20 hover:border-paper hover:bg-paper hover:text-ink"
              >
                <InstagramIcon className="size-5" />
              </a>
              <a
                href={site.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="NeuraMsg on Facebook"
                className="grid size-11 place-items-center rounded-full border border-paper/20 hover:border-paper hover:bg-paper hover:text-ink"
              >
                <FacebookIcon className="size-5" />
              </a>
            </div>
          </div>

          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <p className="mono-label mb-4 text-on-night-muted">{col.title}</p>
              <ul className="space-y-2.5 text-[15px]">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="hover:text-vermilion-bright">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <svg aria-hidden viewBox="0 0 1000 205" className="pointer-events-none mt-16 block w-full select-none">
          <defs>
            <linearGradient id="wm-fade" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#FAF8F4" stopOpacity="0.28" />
              <stop offset="1" stopColor="#FAF8F4" stopOpacity="0" />
            </linearGradient>
          </defs>
          <text
            x="0"
            y="190"
            textLength="1000"
            lengthAdjust="spacingAndGlyphs"
            fill="url(#wm-fade)"
            className="display"
            style={{ fontSize: 250 }}
          >
            NEURAMSG
          </text>
        </svg>

        <div className="flex flex-col gap-3 border-t border-paper/10 py-8 text-[13px] text-on-night-muted md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {site.legal.entityName ?? site.name}. All rights reserved.
          </p>
          <p className="max-w-[70ch] md:text-right">
            WhatsApp and Instagram are trademarks of Meta Platforms, Inc. NeuraMsg is an independent product. Photos:{" "}
            <a href="https://unsplash.com" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-paper">
              Unsplash
            </a>
            . Videos:{" "}
            <a href="https://mixkit.co" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-paper">
              Mixkit
            </a>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}
