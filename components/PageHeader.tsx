import type { ReactNode } from "react";
import Link from "next/link";
import { SITE_URL } from "../constants/site";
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
    <div className="border-b border-slate-200 bg-tint text-slate-900">
      <div className={`${CONTAINER} pb-16 pt-8 sm:pb-20`}>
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
        <h1 className="mt-10 max-w-4xl text-balance text-4xl font-bold leading-[1.08] tracking-tight sm:text-[52px]">
          {title}
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-slate-600">{lead}</p>
        {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
      </div>
    </div>
  );
}
