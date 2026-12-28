import Link from "next/link";
import { REFS } from "../constants/links";
import { SOLUTIONS } from "../constants/nav";
import alternatives from "../constants/alternatives.json";
import Logo from "./Logo";

const columns: { title: string; links: { href: string; label: string }[] }[] = [
  { title: "Solutions", links: SOLUTIONS.map(({ href, label }) => ({ href, label })) },
  {
    title: "Compare",
    links: [
      ...alternatives.map((a) => ({ href: `/alternatives/${a.slug}`, label: `vs ${a.name}` })),
      { href: "/alternatives", label: "All comparisons" },
    ],
  },
  {
    title: "Developers",
    links: [
      { href: REFS.docs, label: "Documentation" },
      { href: REFS.quickstart, label: "Quickstart" },
      { href: "https://www.youtube.com/watch?v=aQrpYCyrDjU", label: "Authorizer 2.0 video" },
      { href: REFS.examples, label: "Example apps" },
      { href: REFS.skills, label: "Agent skills" },
      { href: REFS.llms, label: "llms.txt" },
      { href: REFS.changelog, label: "Changelog" },
    ],
  },
  {
    title: "Community",
    links: [
      { href: REFS.github, label: "GitHub" },
      { href: REFS.discord, label: "Discord" },
      { href: REFS.blog, label: "Blog" },
      { href: "https://github.com/sponsors/authorizerdev/", label: "Sponsor" },
      { href: REFS.license, label: "Apache-2.0 license" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto grid max-w-[1240px] grid-cols-2 gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[1.3fr_1fr_1fr_1fr_1fr]">
        <div className="col-span-2 lg:col-span-1">
          <Link href="/" className="flex items-center gap-2.5 text-slate-900">
            <Logo />
            <span className="font-wordmark text-lg font-semibold">Authorizer</span>
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-600">
            Open-source authentication and authorization you run yourself, on your own database.
          </p>
        </div>
        {columns.map((c) => (
          <nav key={c.title} aria-label={c.title}>
            <h2 className="text-sm font-semibold text-slate-900">{c.title}</h2>
            <ul className="mt-4 space-y-1.5">
              {c.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="inline-block py-1 text-sm text-slate-600 transition-colors hover:text-slate-900">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <p className="mx-auto max-w-[1240px] border-t border-slate-200 px-5 py-6 text-sm text-slate-600 sm:px-8">
        © {new Date().getFullYear()} authorizer.dev
      </p>
    </footer>
  );
}
