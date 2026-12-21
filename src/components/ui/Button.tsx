import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/Brand";
import { whatsappLink, type DemoIntent } from "@/config/site";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "on-night" | "ghost-night";
type Size = "md" | "sm";

const base =
  "group inline-flex items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap select-none no-underline " +
  "transition-[background-color,color,border-color,transform] duration-[var(--dur-fast)] ease-[var(--ease-out)] " +
  "active:scale-[.97] active:duration-[var(--dur-instant)]";

const variants: Record<Variant, string> = {
  primary: "bg-vermilion-strong text-white hover:bg-vermilion-deep",
  secondary: "border-[1.5px] border-ink text-ink hover:bg-ink hover:text-paper",
  "on-night": "bg-paper text-ink hover:bg-vermilion-bright hover:text-ink",
  "ghost-night": "border-[1.5px] border-paper/40 text-paper hover:border-paper hover:bg-paper hover:text-ink",
};

const sizes: Record<Size, string> = {
  md: "h-[56px] px-6 text-base",
  sm: "h-10 px-[18px] text-sm",
};

export function buttonClass(variant: Variant = "primary", size: Size = "md", className?: string) {
  return cn(base, variants[variant], sizes[size], className);
}

/** Primary conversion: opens WhatsApp with a prefilled message */
export function WhatsAppButton({
  children = "Book a demo on WhatsApp",
  intent = "demo",
  plan,
  variant = "primary",
  size = "md",
  className,
}: {
  children?: React.ReactNode;
  intent?: DemoIntent;
  plan?: string;
  variant?: Variant;
  size?: Size;
  className?: string;
}) {
  const label = typeof children === "string" ? children : "Book a demo";
  return (
    <a
      href={whatsappLink(intent, plan)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label} (opens WhatsApp)`}
      className={buttonClass(variant, size, cn(size === "sm" ? "gap-2 pl-1.5" : "gap-3 pl-2.5", className))}
    >
      <span
        aria-hidden
        className={cn(
          "grid shrink-0 place-items-center rounded-full bg-[#25D366] text-white transition-transform duration-[var(--dur-base)] ease-[var(--ease-pop)] group-hover:rotate-[-8deg] group-hover:scale-110",
          size === "sm" ? "size-7" : "size-9",
        )}
      >
        <WhatsAppIcon className={size === "sm" ? "size-4" : "size-5"} />
      </span>
      {children}
    </a>
  );
}

export function LinkButton({
  href,
  children,
  variant = "secondary",
  size = "md",
  className,
  arrow = false,
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  arrow?: boolean;
}) {
  return (
    <Link href={href} className={buttonClass(variant, size, className)}>
      {children}
      {arrow && (
        <ArrowRight
          aria-hidden
          className="size-4 transition-transform duration-[var(--dur-fast)] group-hover:translate-x-0.5"
        />
      )}
    </Link>
  );
}

export function TextLink({
  href,
  children,
  className,
  external,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  external?: boolean;
}) {
  const cls = cn(
    "group inline-flex items-center gap-1.5 font-semibold text-vermilion-strong underline decoration-1 underline-offset-4 hover:decoration-2",
    className,
  );
  if (external)
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {children}
        <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
      </a>
    );
  return (
    <Link href={href} className={cls}>
      {children}
      <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
    </Link>
  );
}
