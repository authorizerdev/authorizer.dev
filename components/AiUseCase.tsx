import Link from "next/link";
import { REFS } from "../constants/links";
import { AGENT_CHECK } from "../constants/snippets";
import ExtLink from "./ExtLink";
import { BUTTON, Code, CopyButton, Section } from "./ui";

/** How an agent gets access. Each step is a real request; see docs enterprise/agent-identity. */
const steps = [
  { title: "The user signs in", body: "Your app gets the user's token, as it does for any login." },
  {
    title: "The agent asks for its own",
    body: "It exchanges the user's token and its own for one that names both, and lasts five minutes.",
  },
  {
    title: "Your API checks before it answers",
    body: "It asks Authorizer about each object. The agent and the user must both be allowed, or the answer is no.",
  },
  {
    title: "You can see who did what",
    body: "Each exchange goes in the audit log, with the agent and the user it acted for.",
  },
];

/** Mirrors the live RAG demo and blog post, so homepage, blog and docs tell one story. */
const answers = [
  {
    who: "alice@acme",
    team: "engineering",
    allowed: ["onboarding_guide", "tech_stack"],
    answer: "I don't have that information in the knowledge base.",
  },
  {
    who: "carol@acme",
    team: "finance",
    allowed: ["onboarding_guide", "q4_report"],
    answer: "Q4 revenue was $14.2M with a 26-month runway at current burn.",
  },
];

export default function AiUseCase() {
  return (
    <Section
      id="ai"
      tone="tint"
      title="Permissions your AI can't talk its way around"
      lead="Prompts can be tricked. With Authorizer, the decision about what an agent may reach is made outside the model, so an injected instruction can't grant new access."
    >
      <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-12">
        <ol className="space-y-7">
          {steps.map((s, i) => (
            <li key={s.title} className="flex gap-4">
              <span
                aria-hidden
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white"
              >
                {i + 1}
              </span>
              <div>
                <h3 className="text-lg font-semibold text-slate-900">{s.title}</h3>
                <p className="mt-1 leading-relaxed text-slate-600">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-panel">
          <div className="flex items-center justify-between gap-4 border-b border-slate-200 py-2.5 pl-5 pr-3">
            <p className="text-sm font-medium text-slate-700">Step 3, as a request</p>
            <CopyButton text={AGENT_CHECK} label="Copy the permission check" />
          </div>
          <Code>{AGENT_CHECK}</Code>
          <ul className="space-y-1.5 border-t border-slate-200 px-5 py-4 font-mono text-[13px] text-slate-900">
            <li className="flex justify-between gap-4">
              document:q4-plan <span className="font-semibold text-emerald-700">allowed: true</span>
            </li>
            <li className="flex justify-between gap-4">
              document:payroll <span className="font-semibold text-red-700">allowed: false</span>
            </li>
          </ul>
        </div>
      </div>

      <figure className="mt-16 border-t border-slate-200 pt-12">
        <h3 className="text-2xl font-bold tracking-tight text-slate-900">
          One question, two people, two answers
        </h3>
        <figcaption className="mb-6 mt-3 max-w-3xl leading-relaxed text-slate-600">
          The same check works for search and RAG. Ask the embedded{" "}
          <ExtLink
            href={REFS.openfga}
            className="text-slate-900 underline decoration-slate-400 underline-offset-4 hover:decoration-slate-900"
          >
            OpenFGA
          </ExtLink>{" "}
          engine what a person may see before you retrieve, and the model never receives the rest. Both
          people here asked:{" "}
          <span className="font-semibold text-slate-900">“What was our Q4 revenue and cash runway?”</span>
        </figcaption>
        <div className="grid gap-5 lg:grid-cols-2">
          {answers.map((a) => (
            <div key={a.who} className="rounded-xl border border-slate-200 bg-white p-6 shadow-panel">
              <p className="font-semibold text-slate-900">
                {a.who} <span className="font-normal text-slate-500">({a.team})</span>
              </p>
              <p className="mt-4 text-sm text-slate-500">May see</p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {a.allowed.map((d) => (
                  <li key={d} className="rounded-md bg-blue-50 px-2.5 py-1 font-mono text-[13px] text-blue-800">
                    {d}
                  </li>
                ))}
              </ul>
              <p className="mt-5 border-t border-slate-200 pt-5 leading-relaxed text-slate-800">{a.answer}</p>
            </div>
          ))}
        </div>
      </figure>

      <div className="mt-12 flex flex-wrap gap-3">
        <Link href="/ai-agents" className={BUTTON.primary}>
          Auth for AI agents
        </Link>
        <Link href="/mcp-auth" className={BUTTON.secondary}>
          Auth for MCP servers
        </Link>
        <a
          href="https://blog.authorizer.dev/permission-aware-rag-authorizer-openfga-qdrant"
          className={BUTTON.secondary}
        >
          Build the RAG example
        </a>
      </div>
    </Section>
  );
}
