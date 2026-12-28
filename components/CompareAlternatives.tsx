import Link from "next/link";
import alternatives from "../constants/alternatives.json";
import { Section } from "./ui";

/**
 * Category-level comparison: self-hosted Authorizer against hosted identity
 * platforms in general. Named, sourced comparisons live on /alternatives/*.
 */
const rows = [
  {
    factor: "Where it runs",
    authorizer: "Your cloud, VPC or laptop; you operate it",
    others: "The vendor's infrastructure; they operate it",
  },
  {
    factor: "Where users live",
    authorizer: "Your own database",
    others: "Typically a user store the vendor manages",
  },
  {
    factor: "What you pay for",
    authorizer: "Only the infrastructure it runs on",
    others: "Usually usage, such as active users or SSO connections, often with a free tier",
  },
  {
    factor: "Enterprise SSO",
    authorizer: "SAML, OIDC and SCIM in the open-source server",
    others: "Widely available, often on paid plans or priced per connection",
  },
  {
    factor: "Permissions",
    authorizer: "RBAC and OpenFGA in the same binary",
    others: "Usually role-based; fine-grained authorization is sometimes a separate product",
  },
  {
    factor: "AI agents",
    authorizer: "Delegated tokens, agent-and-user checks and a read-only MCP server",
    others: "Most can sign users in to MCP servers; some also offer delegated agent access",
  },
  {
    factor: "Best when",
    authorizer: "You want to control where user data lives and what you run",
    others: "You don't want to run an auth service yourself",
  },
];

export default function CompareAlternatives() {
  return (
    <Section
      id="compare"
      tone="muted"
      title="How Authorizer differs from hosted identity platforms"
      lead="A hosted platform runs auth for you and keeps your users on its side. With Authorizer you run one more service, and in return user data stays in your own database."
    >
      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
        <table className="stack-table w-full sm:min-w-[640px] text-left text-[15px]">
          <caption className="sr-only">Authorizer compared with typical hosted identity platforms</caption>
          <thead>
            <tr className="border-b border-slate-200">
              <td className="w-1/5 px-6 py-4" />
              <th scope="col" className="w-2/5 px-6 py-4 font-bold text-blue-700">Authorizer</th>
              <th scope="col" className="w-2/5 px-6 py-4 font-bold text-slate-900">Hosted platforms</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.factor} className="border-b border-slate-100 align-top last:border-0">
                <th scope="row" className="px-6 py-4 font-semibold text-slate-900">{r.factor}</th>
                <td data-label="Authorizer" className="px-6 py-4 text-slate-800">{r.authorizer}</td>
                <td data-label="Hosted platforms" className="px-6 py-4 text-slate-600">{r.others}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <h3 className="mt-12 text-lg font-bold text-slate-900">Side-by-side comparisons, with sources</h3>
      <ul className="mt-4 grid grid-cols-2 gap-x-6 sm:grid-cols-3 lg:grid-cols-5">
        {alternatives.map((a) => (
          <li key={a.slug}>
            <Link
              href={`/alternatives/${a.slug}`}
              className="block border-t border-slate-300 py-3 font-semibold text-slate-900 hover:text-blue-600"
            >
              <span className="sr-only">Authorizer </span>vs {a.name}
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}
