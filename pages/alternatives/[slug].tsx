import type { GetStaticPaths, GetStaticProps } from "next";
import Link from "next/link";
import FinalCta from "../../components/FinalCta";
import Layout from "../../components/Layout";
import PageHeader, { breadcrumbJsonLd } from "../../components/PageHeader";
import { BUTTON, CONTAINER, FaqList, faqJsonLd, type QA } from "../../components/ui";
import { REFS, START_PATH } from "../../constants/links";
import alternatives from "../../constants/alternatives.json";

// `checked` in alternatives.json is the date that entry's competitor facts were
// verified against their sources. Re-verify every row when you change it.
type Alternative = (typeof alternatives)[number];

const AUTHORIZER_FIT =
  "Teams that want to own their identity layer: self-hosted, Apache-2.0, users in their own database, with enterprise SSO, fine-grained authorization and AI-agent auth in one server.";

/** Built only from the sourced rows, so the answers can't drift from the table. */
function faqFor(alt: Alternative): QA[] {
  const row = (factor: string) => alt.rows.find((r) => r.factor === factor);
  const faq: QA[] = [
    {
      question:
        alt.kind === "hosted"
          ? `Is there an open-source alternative to ${alt.name}?`
          : `Is Authorizer an alternative to ${alt.name}?`,
      answer: `Authorizer is an open-source (Apache-2.0) authentication and authorization server you can use as an alternative to ${alt.name}. You run it yourself, as a Go binary or Docker image, on any of 17 databases.`,
    },
  ];
  const hosting = row("Self-hosting");
  if (hosting) {
    faq.push({
      question: `How does self-hosting compare between Authorizer and ${alt.name}?`,
      answer: `Authorizer is self-hosted: one Go binary or Docker image on your own infrastructure. ${alt.name}: ${hosting.them}.`,
    });
  }
  const pricing = row("Pricing");
  if (pricing) {
    faq.push({
      question: `How does ${alt.name} pricing compare with Authorizer?`,
      answer: `Authorizer is free and open source, with no per-user fee; you pay only for the infrastructure you run it on. ${alt.name}: ${pricing.them}.`,
    });
  }
  faq.push({
    question: `When is ${alt.name} the better choice?`,
    answer: `${alt.name} fits best here: ${alt.themFit}`,
  });
  return faq;
}

export default function AlternativePage({ alt }: { alt: Alternative }) {
  const path = `/alternatives/${alt.slug}`;
  const faq = faqFor(alt);
  const crumbs = [
    { name: "Authorizer", path: "/" },
    { name: "Alternatives", path: "/alternatives" },
    { name: `vs ${alt.name}`, path },
  ];
  const others = alternatives.filter((a) => a.slug !== alt.slug);

  return (
    <Layout
      title={`Open-Source ${alt.name} Alternative | Authorizer`}
      description={`Authorizer vs ${alt.name}: license, self-hosting, pricing, SAML, permissions and AI agent support compared, with a source for every claim.`}
      path={path}
      jsonLd={[breadcrumbJsonLd(crumbs), faqJsonLd(faq)]}
    >
      <PageHeader crumbs={crumbs} title={`Authorizer vs ${alt.name}`} lead={alt.summary}>
        <a href={START_PATH} className={BUTTON.primary}>
          Try Authorizer locally
        </a>
        <a href={REFS.github} className={BUTTON.secondary}>
          See the source
        </a>
      </PageHeader>

      <article className={`${CONTAINER} space-y-16 py-16`}>
        <section aria-labelledby="fit-heading">
          <h2 id="fit-heading" className="text-2xl font-semibold tracking-[-0.02em]">
            Which one should you choose?
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <div className="rounded-xl border-2 border-blue-600 p-6">
              <h3 className="text-lg font-bold">Choose Authorizer for</h3>
              <p className="mt-2 leading-relaxed text-slate-700">{AUTHORIZER_FIT}</p>
            </div>
            <div className="rounded-xl border border-slate-300 p-6">
              <h3 className="text-lg font-bold">Choose {alt.name} for</h3>
              <p className="mt-2 leading-relaxed text-slate-700">{alt.themFit}</p>
            </div>
          </div>
        </section>

        <section aria-labelledby="table-heading">
          <h2 id="table-heading" className="text-2xl font-semibold tracking-[-0.02em]">
            Authorizer and {alt.name}, factor by factor
          </h2>
          <div className="mt-6 overflow-x-auto rounded-xl border border-slate-200">
            <table className="stack-table w-full sm:min-w-[680px] text-left text-[15px]">
              <caption className="sr-only">Authorizer compared with {alt.name}</caption>
              <thead>
                <tr className="border-b border-slate-200">
                  <th scope="col" className="w-1/5 px-6 py-4 font-bold">Factor</th>
                  <th scope="col" className="w-2/5 px-6 py-4 font-bold text-blue-700">Authorizer</th>
                  <th scope="col" className="w-2/5 px-6 py-4 font-bold">{alt.name}</th>
                </tr>
              </thead>
              <tbody>
                {alt.rows.map((r) => (
                  <tr key={r.factor} className="border-b border-slate-100 align-top last:border-0">
                    <th scope="row" className="px-6 py-4 font-semibold">{r.factor}</th>
                    <td data-label="Authorizer" className="px-6 py-4 text-slate-800">{r.authorizer}</td>
                    <td data-label={alt.name} className="px-6 py-4 text-slate-700">
                      {r.them}{" "}
                      {[r.source, ...((r as { more?: string[] }).more ?? [])].map((href, i, all) => (
                        <a
                          key={href}
                          href={href}
                          className="mr-2 whitespace-nowrap text-sm text-blue-600 underline underline-offset-4"
                          rel="nofollow noopener noreferrer"
                          target="_blank"
                          aria-label={`Source${all.length > 1 ? ` ${i + 1}` : ""} for ${alt.name}, ${r.factor}`}
                        >
                          {all.length > 1 ? `source ${i + 1}` : "source"}
                        </a>
                      ))}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-500">
            {alt.name} facts were checked against the linked official sources on {alt.checked}.
            Products change, so follow the links for current details. {alt.name} is a trademark of{" "}
            {alt.vendor}. This page is not affiliated with or endorsed by {alt.vendor}.
          </p>
        </section>

        <section aria-labelledby="faq-heading">
          <h2 id="faq-heading" className="mb-6 text-2xl font-semibold tracking-[-0.02em]">
            Common questions
          </h2>
          <FaqList items={faq} />
        </section>

        <nav aria-label="Other comparisons">
          <h2 className="text-2xl font-semibold tracking-[-0.02em]">Other comparisons</h2>
          <ul className="mt-6 flex flex-wrap gap-2.5">
            {others.map((a) => (
              <li key={a.slug}>
                <Link
                  href={`/alternatives/${a.slug}`}
                  className="block rounded-lg border border-slate-300 px-4 py-2 text-[15px] font-medium hover:border-blue-600 hover:text-blue-600"
                >
                  vs {a.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </article>
      <FinalCta />
    </Layout>
  );
}

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: alternatives.map((a) => ({ params: { slug: a.slug } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps = async ({ params }) => {
  const alt = alternatives.find((a) => a.slug === params?.slug);
  return alt ? { props: { alt } } : { notFound: true };
};
