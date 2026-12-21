import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { JsonLd, breadcrumbLd } from "@/lib/seo";
import { cn } from "@/lib/cn";

export type Crumb = { name: string; path: string };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const all = [{ name: "Home", path: "/" }, ...items];
  return (
    <>
      <nav aria-label="Breadcrumb" className="mb-8">
        <ol className="flex flex-wrap items-center gap-1.5 font-mono text-[12px] text-muted">
          {all.map((c, i) => {
            const last = i === all.length - 1;
            return (
              <li key={c.path} className="flex items-center gap-1.5">
                {last ? (
                  <span aria-current="page" className="text-ink">
                    {c.name}
                  </span>
                ) : (
                  <Link href={c.path} className="hover:text-ink hover:underline">
                    {c.name}
                  </Link>
                )}
                {!last && <ChevronRight aria-hidden className="size-3" />}
              </li>
            );
          })}
        </ol>
      </nav>
      <JsonLd data={breadcrumbLd(all)} />
    </>
  );
}

export function PageHero({
  crumbs,
  eyebrow,
  title,
  lead,
  children,
  visual,
  center = false,
}: {
  crumbs: Crumb[];
  eyebrow?: string;
  title: string;
  lead?: string;
  children?: React.ReactNode;
  visual?: React.ReactNode;
  center?: boolean;
}) {
  return (
    <section className="pb-16 pt-10 md:pb-24 md:pt-14">
      <div className={cn("container-x grid items-center gap-12", !!visual && "lg:grid-cols-12 lg:gap-8")}>
        <div className={cn(!!visual && "lg:col-span-6", center && "mx-auto text-center")}>
          <Breadcrumbs items={crumbs} />
          {eyebrow && <p className="mono-label mb-5 text-vermilion-strong">{eyebrow}</p>}
          <h1 className={cn("display display-l", center ? "mx-auto max-w-[16ch]" : "max-w-[15ch]")}>{title}</h1>
          {lead && (
            <p className={cn("lead mt-6 max-w-[52ch] text-muted", center && "mx-auto")}>{lead}</p>
          )}
          {children && <div className={cn("mt-8 flex flex-wrap gap-3", center && "justify-center")}>{children}</div>}
        </div>
        {visual && <div className="flex justify-center lg:col-span-6 lg:justify-end">{visual}</div>}
      </div>
    </section>
  );
}
