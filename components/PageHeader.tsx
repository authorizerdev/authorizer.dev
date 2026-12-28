import type { ReactNode } from "react";
import Link from "next/link";
import { SITE_URL } from "../constants/site";
import { KeycardArt } from "./Keycards";
import { CONTAINER } from "./ui";

export interface Crumb {
  name: string;
  path: string;
}

export const breadcrumbJsonLd = (crumbs: Crumb[]): Record<string, unknown> => ({
  "@type": "BreadcrumbList",
  itemListElement: crumbs.map((c, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: c.name,
    item: `${SITE_URL}${c.path}`,
  })),
});

/** Page top for every page except the homepage. */
export default function PageHeader({
  crumbs,
  title,
  lead,
  children,
}: {
  crumbs: Crumb[];
  title: string;
  lead: string;
  /** Buttons. */
  children?: ReactNode;
}) {
  return (
    <div className="overflow-hidden border-b border-slate-200 text-slate-900">
      <div className={`${CONTAINER} relative pb-16 pt-8 sm:pb-24`}>
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap gap-2 text-sm text-slate-600">
            {crumbs.map((c, i) =>
              i === crumbs.length - 1 ? (
                <li key={c.path} aria-current="page" className="text-slate-900">
                  {c.name}
                </li>
              ) : (
                <li key={c.path}>
                  <Link href={c.path} className="hover:text-slate-900">
                    {c.name}
                  </Link>{" "}
                  <span aria-hidden className="ml-1">/</span>
                </li>
              )
            )}
          </ol>
        </nav>
        <KeycardArt className="absolute -right-10 top-14 hidden w-[380px] xl:block" />
        <h1 className="mt-12 max-w-3xl text-balance text-[40px] font-semibold leading-[1.02] tracking-[-0.035em] sm:text-[60px]">
          {title}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-600">{lead}</p>
        {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
      </div>
    </div>
  );
}
