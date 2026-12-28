import Link from "next/link";
import FinalCta from "../../components/FinalCta";
import Layout from "../../components/Layout";
import PageHeader, { breadcrumbJsonLd } from "../../components/PageHeader";
import { CONTAINER } from "../../components/ui";
import { SITE_URL } from "../../constants/site";
import alternatives from "../../constants/alternatives.json";

const crumbs = [
  { name: "Authorizer", path: "/" },
  { name: "Alternatives", path: "/alternatives" },
];

const groups = [
  { title: "Hosted identity services", kind: "hosted" },
  { title: "Open-source and self-hostable projects", kind: "self" },
];

export default function Alternatives() {
  const jsonLd = [
    breadcrumbJsonLd(crumbs),
    {
      "@type": "ItemList",
      itemListElement: alternatives.map((a, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: `Authorizer vs ${a.name}`,
        url: `${SITE_URL}/alternatives/${a.slug}`,
      })),
    },
  ];
  return (
    <Layout
      title="Auth Provider Comparisons and Alternatives | Authorizer"
      description="Compare open-source, self-hosted Authorizer with Auth0, Clerk, Firebase, Cognito, Supabase, Keycloak and others, with a source for every claim."
      path="/alternatives"
      jsonLd={jsonLd}
    >
      <PageHeader
        crumbs={crumbs}
        title="Compare auth providers"
        lead="Authorizer is an open-source (Apache-2.0) authentication and authorization server you self-host. These pages compare it with other identity products factor by factor, with an official source for every claim about them, and say when the other product fits better."
      />
      <div className={`${CONTAINER} space-y-14 py-16`}>
        {groups.map((g) => (
          <section key={g.kind}>
            <h2 className="text-2xl font-semibold tracking-[-0.02em]">{g.title}</h2>
            <ul className="mt-4 divide-y divide-slate-200 border-y border-slate-200">
              {alternatives
                .filter((a) => a.kind === g.kind)
                .map((a) => (
                  <li key={a.slug}>
                    <Link
                      href={`/alternatives/${a.slug}`}
                      className="group grid gap-1 py-5 sm:grid-cols-[1fr_2fr] sm:gap-8"
                    >
                      <span className="text-lg font-semibold group-hover:text-blue-600">
                        Authorizer vs {a.name}
                      </span>
                      <span className="leading-relaxed text-slate-600">{a.summary}</span>
                    </Link>
                  </li>
                ))}
            </ul>
          </section>
        ))}
      </div>
      <FinalCta />
    </Layout>
  );
}
