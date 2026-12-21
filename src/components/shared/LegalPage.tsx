import { site } from "@/config/site";
import { Breadcrumbs } from "./PageHero";

export function LegalPage({
  title,
  path,
  intro,
  children,
}: {
  title: string;
  path: string;
  intro?: string;
  children: React.ReactNode;
}) {
  return (
    <article className="pb-24 pt-10 md:pb-32 md:pt-14">
      <div className="container-x">
        <div className="mx-auto max-w-[760px]">
          <Breadcrumbs items={[{ name: title, path }]} />
          <h1 className="display display-l">{title}</h1>
          <p className="mt-5 font-mono text-[12px] text-muted">Last updated: {site.legalUpdated}</p>
          {intro && <p className="lead mt-6 text-muted">{intro}</p>}
          <div className="prose-nm mt-10">{children}</div>
          <CompanyBlock />
        </div>
      </div>
    </article>
  );
}

/** Shown only once the founder supplies registered details (config/site.ts → legal). */
function CompanyBlock() {
  const { entityName, address, grievanceOfficer } = site.legal;
  if (!entityName && !address && !grievanceOfficer) return null;
  return (
    <div className="mt-12 rounded-[var(--radius-card)] bg-paper-2 p-6 text-[15px] leading-relaxed">
      {entityName && <p className="font-semibold">{entityName}</p>}
      {address && <p className="text-muted">{address}</p>}
      {grievanceOfficer && <p className="mt-2">Grievance Officer: {grievanceOfficer}</p>}
    </div>
  );
}
