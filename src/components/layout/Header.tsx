"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Camera, ChevronDown, LayoutGrid, Megaphone, Menu, ShieldCheck, Workflow, X } from "lucide-react";
import { site } from "@/config/site";
import { solutions } from "@/data/solutions";
import { industryList } from "@/data/industries";
import { FacebookIcon, InstagramIcon, Logo } from "@/components/ui/Brand";
import { WhatsAppButton } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

const icons = { Megaphone, Workflow, Camera, ShieldCheck } as const;

const productItems = [
  ...solutions.map((s) => ({ href: `/solutions/${s.slug}`, label: s.navLabel, blurb: s.navBlurb, Icon: icons[s.icon] })),
  { href: "/features", label: "All features", blurb: "Everything in one login", Icon: LayoutGrid },
];

const industryItems = industryList.map((i) => ({
  href: `/industries/${i.slug}`,
  label: i.navLabel,
  blurb: i.navBlurb,
  img: i.photo.src,
}));

const links = [
  { href: "/pricing", label: "Pricing" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

type MenuKey = "product" | "industries" | null;

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [open, setOpen] = useState<MenuKey>(null);
  const navRef = useRef<HTMLUListElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const [drawerTop, setDrawerTop] = useState(68);
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on route change (state-from-props pattern, no effect)
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMenuOpen(false);
    setOpen(null);
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(null);
        setMenuOpen(false);
      }
    };
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpen(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const hoverOpen = (k: MenuKey) => {
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
    hoverTimer.current = setTimeout(() => setOpen(k), 120);
  };
  const hoverClose = () => {
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
    hoverTimer.current = setTimeout(() => setOpen(null), 160);
  };

  return (
    <header className="sticky top-0 z-50">
      <div
        ref={barRef}
        className={cn(
          "relative transition-colors duration-[var(--dur-fast)]",
          scrolled || menuOpen ? "bg-paper/85 backdrop-blur-xl backdrop-saturate-150" : "bg-paper",
        )}
      >
        <div
          className={cn(
            "pointer-events-none absolute inset-x-0 bottom-0 h-px bg-line transition-opacity duration-[var(--dur-fast)]",
            scrolled ? "opacity-100" : "opacity-0",
          )}
        />
        <nav aria-label="Main" className="container-x flex h-[var(--header-h)] items-center justify-between gap-6">
          <Link href="/" aria-label="NeuraMsg home" className="shrink-0">
            <Logo />
          </Link>

          <ul ref={navRef} className="hidden items-center gap-1 text-[15px] font-medium lg:flex">
            {/* Product */}
            <li className="relative" onMouseEnter={() => hoverOpen("product")} onMouseLeave={hoverClose}>
              <MenuButton label="Product" active={open === "product"} onClick={() => setOpen(open === "product" ? null : "product")} controls="menu-product" />
              <div id="menu-product" hidden={open !== "product"} className="absolute left-1/2 top-full w-[580px] -translate-x-1/2 pt-3">
                <ul className="grid grid-cols-2 gap-1 rounded-[var(--radius-card)] bg-white p-3 shadow-3 ring-1 ring-line">
                  {productItems.map(({ href, label, blurb, Icon }) => (
                    <li key={href}>
                      <Link href={href} className="flex gap-3 rounded-2xl p-3 transition-colors hover:bg-paper">
                        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-vermilion-tint text-vermilion-strong">
                          <Icon className="size-[18px]" aria-hidden />
                        </span>
                        <span>
                          <span className="block text-[14.5px] font-semibold">{label}</span>
                          <span className="block text-[13px] text-muted">{blurb}</span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </li>

            {/* Industries */}
            <li className="relative" onMouseEnter={() => hoverOpen("industries")} onMouseLeave={hoverClose}>
              <MenuButton label="Industries" active={open === "industries"} onClick={() => setOpen(open === "industries" ? null : "industries")} controls="menu-industries" />
              <div id="menu-industries" hidden={open !== "industries"} className="absolute left-1/2 top-full w-[720px] -translate-x-1/2 pt-3">
                <div className="grid grid-cols-[1fr_220px] gap-3 rounded-[var(--radius-card)] bg-white p-3 shadow-3 ring-1 ring-line">
                  <ul className="grid gap-1">
                    {industryItems.map(({ href, label, blurb, img }) => (
                      <li key={href}>
                        <Link href={href} className="flex items-center gap-3 rounded-2xl p-2.5 transition-colors hover:bg-paper">
                          <span className="relative size-12 shrink-0 overflow-hidden rounded-xl">
                            <Image quality={85} src={img} alt="" fill sizes="48px" className="object-cover" />
                          </span>
                          <span>
                            <span className="block text-[14.5px] font-semibold">{label}</span>
                            <span className="block text-[13px] text-muted">{blurb}</span>
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Link href="/industries" className="group relative flex flex-col justify-end overflow-hidden rounded-2xl bg-night p-5 text-white">
                    <Image src="/images/stock/nav-industries-featured.webp" alt="" fill sizes="240px" quality={85} className="object-cover object-top opacity-85 transition-transform duration-[var(--dur-slow)] group-hover:scale-105" />
                    <span className="absolute inset-0 bg-gradient-to-t from-night via-night/40 to-transparent" />
                    <span className="relative mono-label text-white/70">All industries</span>
                    <span className="relative mt-1 flex items-center gap-1 text-lg font-semibold leading-tight">
                      Find your use case <ArrowUpRight aria-hidden className="size-4" />
                    </span>
                  </Link>
                </div>
              </div>
            </li>

            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={pathname === l.href ? "page" : undefined}
                  className="rounded-full px-3.5 py-2 transition-colors hover:bg-paper-2 aria-[current=page]:text-vermilion-strong"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <WhatsAppButton size="sm" className="hidden sm:inline-flex">
              Book a demo
            </WhatsAppButton>
            <button
              type="button"
              onClick={() => {
                // Drawer starts right under the bar, wherever it sits (the announcement bar can push it down).
                if (barRef.current) setDrawerTop(Math.round(barRef.current.getBoundingClientRect().bottom));
                setMenuOpen((o) => !o);
              }}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="grid size-11 place-items-center rounded-full bg-ink text-paper transition-transform active:scale-95 lg:hidden"
            >
              {menuOpen ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile drawer */}
      <div
        id="mobile-menu"
        hidden={!menuOpen}
        style={{ top: drawerTop }}
        className="fixed inset-x-0 bottom-0 overflow-y-auto overscroll-contain bg-paper lg:hidden"
      >
        <div className="container-x pb-32 pt-6">
          <p className="mono-label mb-3 text-muted">Industries</p>
          <ul className="no-scrollbar -mx-[var(--pad)] flex snap-x gap-3 overflow-x-auto px-[var(--pad)] pb-1">
            {industryItems.map(({ href, label, img }) => (
              <li key={href} className="w-[150px] shrink-0 snap-start">
                <Link href={href} className="group relative block aspect-[3/4] overflow-hidden rounded-2xl bg-night">
                  <Image quality={85} src={img} alt="" fill sizes="150px" className="object-cover opacity-80" />
                  <span className="absolute inset-0 bg-gradient-to-t from-night/90 to-transparent" />
                  <span className="absolute inset-x-3 bottom-3 text-[14px] font-semibold leading-tight text-white">{label}</span>
                </Link>
              </li>
            ))}
          </ul>

          <p className="mono-label mb-2 mt-8 text-muted">Product</p>
          <ul className="grid grid-cols-2 gap-2">
            {productItems.map(({ href, label, Icon }) => (
              <li key={href}>
                <Link href={href} className="flex h-full flex-col gap-3 rounded-2xl bg-white p-4 ring-1 ring-line">
                  <span className="grid size-9 place-items-center rounded-xl bg-vermilion-tint text-vermilion-strong">
                    <Icon className="size-[18px]" aria-hidden />
                  </span>
                  <span className="text-[14.5px] font-semibold leading-tight">{label}</span>
                </Link>
              </li>
            ))}
          </ul>

          <ul className="mt-8 divide-y divide-line border-y border-line">
            {links.map((l, i) => (
              <li key={l.href}>
                <Link href={l.href} className="flex items-center justify-between py-4">
                  <span className="display text-[2rem]">{l.label}</span>
                  <span className="font-mono text-[12px] text-muted">0{i + 1}</span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex items-center justify-between">
            <a href={`mailto:${site.email}`} className="text-[15px] font-medium underline underline-offset-4">
              {site.email}
            </a>
            <div className="flex gap-2">
              <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="NeuraMsg on Instagram" className="grid size-11 place-items-center rounded-full ring-1 ring-line">
                <InstagramIcon className="size-5" />
              </a>
              <a href={site.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="NeuraMsg on Facebook" className="grid size-11 place-items-center rounded-full ring-1 ring-line">
                <FacebookIcon className="size-5" />
              </a>
            </div>
          </div>
        </div>
        <div className="fixed inset-x-0 bottom-0 border-t border-line bg-paper/90 p-4 pb-[max(16px,env(safe-area-inset-bottom))] backdrop-blur-xl">
          <WhatsAppButton className="w-full" />
        </div>
      </div>
    </header>
  );
}

function MenuButton({ label, active, onClick, controls }: { label: string; active: boolean; onClick: () => void; controls: string }) {
  return (
    <button
      type="button"
      aria-expanded={active}
      aria-controls={controls}
      onClick={onClick}
      className={cn("flex items-center gap-1 rounded-full px-3.5 py-2 transition-colors hover:bg-paper-2", active && "bg-paper-2")}
    >
      {label}
      <ChevronDown aria-hidden className={cn("size-4 transition-transform duration-[var(--dur-fast)]", active && "rotate-180")} />
    </button>
  );
}
