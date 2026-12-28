import Link from "next/link";
import Layout from "./Layout";
import { SITE_URL } from "../constants/site";
import { SOLUTIONS } from "../constants/nav";
import FinalCta from "./FinalCta";
import PageHeader, { breadcrumbJsonLd } from "./PageHeader";
import { BUTTON, Code, CONTAINER, FaqList, faqJsonLd, Rich, type QA } from "./ui";

export interface LandingSection {
  heading: string;
  /** Paragraphs, written answer-first so each can be quoted on its own. */
  body?: string[];
  bullets?: string[];
  /** Optional code sample (shown verbatim). */
  code?: string;
}

export interface LandingContent {
  path: string;
  /** <title>, ≤ 60 chars where possible. */
  title: string;
  /** Meta description, ~155 chars. */
  description: string;
  /** Short topic name, used by the social image. */
  eyebrow: string;
  h1: string;
  lead: string;
  sections: LandingSection[];
  faq: QA[];
  ctas: { label: string; href: string }[];
  /** Breadcrumb label for this page (defaults to h1). */
  crumb?: string;
}

export default function LandingPage({ content: c }: { content: LandingContent }) {
  const crumbs = [
    { name: "Authorizer", path: "/" },
    { name: c.crumb ?? c.h1, path: c.path },
  ];
  const jsonLd = [
    breadcrumbJsonLd(crumbs),
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}${c.path}`,
      url: `${SITE_URL}${c.path}`,
      name: c.title,
      description: c.description,
      inLanguage: "en",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#software` },
    },
    faqJsonLd(c.faq),
  ];
  const related = SOLUTIONS.filter((s) => s.href !== c.path);

  return (
    <Layout title={c.title} description={c.description} path={c.path} jsonLd={jsonLd}>
      <PageHeader crumbs={crumbs} title={c.h1} lead={c.lead}>
        {c.ctas.map((cta, i) => (
          <a key={cta.href} href={cta.href} className={i === 0 ? BUTTON.primary : BUTTON.secondary}>
            {cta.label}
          </a>
        ))}
      </PageHeader>

      <article className={`${CONTAINER} divide-y divide-slate-200`}>
        {c.sections.map((s) => (
          <section key={s.heading} className="grid gap-x-12 gap-y-4 py-14 lg:grid-cols-[1fr_1.9fr]">
            <h2 className="text-balance text-2xl font-bold leading-snug tracking-tight">{s.heading}</h2>
            <div className="min-w-0 space-y-4 text-[17px] leading-relaxed text-slate-700">
              {s.body?.map((p) => (
                <p key={p}>
                  <Rich text={p} />
                </p>
              ))}
              {s.bullets && (
                <ul className="list-disc space-y-2.5 pl-5 marker:text-blue-600">
                  {s.bullets.map((b) => (
                    <li key={b}>
                      <Rich text={b} />
                    </li>
                  ))}
                </ul>
              )}
              {s.code && <Code className="rounded-xl border border-slate-200 bg-slate-50">{s.code}</Code>}
            </div>
          </section>
        ))}
        <section className="py-14" aria-labelledby="faq-heading">
          <h2 id="faq-heading" className="mb-6 text-2xl font-semibold tracking-[-0.02em]">
            Frequently asked questions
          </h2>
          <FaqList items={c.faq} />
        </section>
      </article>

      <nav aria-label="Related solutions" className="bg-slate-50 py-14">
        <div className={CONTAINER}>
          <h2 className="text-2xl font-semibold tracking-[-0.02em]">More of what Authorizer does</h2>
          <ul className="mt-6 grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => (
              <li key={r.href}>
                <Link href={r.href} className="font-semibold text-blue-600 underline-offset-4 hover:underline">
                  {r.label}
                </Link>
                <p className="mt-0.5 text-slate-600">{r.blurb}</p>
              </li>
            ))}
          </ul>
        </div>
      </nav>
      <FinalCta />
    </Layout>
  );
}
