import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { REFS } from "../constants/links";
import { AGENT_CHECK } from "../constants/snippets";
import ExtLink from "./ExtLink";
import { BUTTON, Code, CONTAINER, CopyButton, H2 } from "./ui";

/**
 * How an agent gets access. Each step is a real request, and `shows` is what it
 * produces: token claims, the audit event, the call. See docs enterprise/agent-identity.
 */
const steps = [
  {
    title: "The user signs in",
    body: "Your app gets the user's token, as it does for any login.",
    shows: ["sub: maya"],
  },
  {
    title: "The agent asks for its own",
    body: "It swaps the user's token and its own for one that names both and lasts five minutes.",
    shows: ["sub: maya", "act: agent"],
  },
  {
    title: "The exchange is logged",
    body: "The audit log shows which agent got a token, and for which user.",
    shows: ["token.exchange"],
  },
  {
    title: "Your API checks",
    body: "It asks Authorizer about each object. The user and the agent must both be allowed.",
    shows: ["check_permissions"],
  },
];

/** Seconds each step takes; the whole run stays under five, so it needs no pause button. */
const STEP = 0.8;
const after = (n: number) => ({ animationDelay: `${(n * STEP).toFixed(2)}s` });

/**
 * "done" is the server-rendered state: everything visible. Once we know the
 * section is still below the fold, it waits at the start and plays when seen.
 */
function useTrace() {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"done" | "waiting" | "playing">("done");
  const [run, setRun] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el || el.getBoundingClientRect().top < window.innerHeight) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setState("waiting");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setState("playing");
        observer.disconnect();
      },
      { rootMargin: "0px 0px -25% 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const replay = () => {
    setState("playing");
    setRun((n) => n + 1);
  };
  return { ref, state, run, replay };
}

/** Mirrors the live RAG demo and blog post, so homepage, blog and docs tell one story. */
const answers = [
  {
    who: "Alice, engineering",
    allowed: ["onboarding_guide", "tech_stack"],
    answer: "I don't have that information in the knowledge base.",
  },
  {
    who: "Carol, finance",
    allowed: ["onboarding_guide", "q4_report"],
    answer: "Q4 revenue was $14.2M with a 26-month runway at current burn.",
  },
];

export default function AiUseCase() {
  const trace = useTrace();

  return (
    <>
      <section id="ai" aria-labelledby="ai-heading" className="scroll-mt-16 bg-band py-20 text-slate-900 sm:py-28">
        <div className={CONTAINER}>
          <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr] lg:items-end lg:gap-16">
            <H2 id="ai-heading">Permissions your AI can&apos;t talk its way around</H2>
            <p className="text-lg leading-relaxed text-slate-800">
              Prompts can be tricked. Authorizer decides outside the model, so an injected
              instruction can&apos;t grant new access.
            </p>
          </div>

          <div ref={trace.ref} key={trace.run} data-trace={trace.state}>
            <ol className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((s, i) => (
                <li key={s.title} className="relative flex flex-col border-t-2 border-slate-300 pt-4">
                  <span
                    aria-hidden
                    style={after(i)}
                    className="trace-line absolute inset-x-0 -top-[3px] h-1 origin-left bg-blue-600"
                  />
                  <h3 className="text-lg font-semibold">{s.title}</h3>
                  <p className="mb-4 mt-1.5 leading-relaxed text-slate-800">{s.body}</p>
                  <p style={after(i + 0.7)} className="trace-pop mt-auto flex flex-wrap gap-1.5 font-mono text-[13px]">
                    {s.shows.map((c) => (
                      <span key={c} className="rounded bg-white px-2 py-1">
                        {c}
                      </span>
                    ))}
                  </p>
                </li>
              ))}
            </ol>

            <div className="mt-14 grid bg-white lg:grid-cols-[1.6fr_1fr]">
              <div className="min-w-0">
                <div className="flex items-center justify-between gap-4 pl-5 pr-3 pt-3">
                  <p className="text-sm font-semibold">Your API asks</p>
                  <CopyButton text={AGENT_CHECK} label="Copy the permission check" />
                </div>
                <Code>{AGENT_CHECK}</Code>
              </div>
              <div className="border-t border-slate-200 p-5 lg:border-l lg:border-t-0">
                <p className="text-sm font-semibold">Authorizer answers</p>
                <dl className="mt-5 space-y-5">
                  {[
                    { object: "document:q4-plan", ok: true },
                    { object: "document:payroll", ok: false },
                  ].map((r, i) => (
                    <div key={r.object}>
                      <dt className="font-mono text-[13px] text-slate-600">{r.object}</dt>
                      <dd style={after(4.2 + i * 0.6)} className="trace-pop mt-1 text-2xl font-semibold">
                        <span className={r.ok ? "bg-agent px-1.5" : undefined}>{r.ok ? "Allowed" : "Denied"}</span>
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Link href="/ai-agents" className={BUTTON.primary}>
              Auth for AI agents
            </Link>
            <Link href="/mcp-auth" className={BUTTON.secondary}>
              Auth for MCP servers
            </Link>
            <button
              type="button"
              onClick={trace.replay}
              className="px-2 py-3 font-semibold text-slate-900 underline underline-offset-4 hover:text-blue-700 motion-reduce:hidden"
            >
              Play again
            </button>
          </div>
        </div>
      </section>

      <section id="rag" aria-labelledby="rag-heading" className="scroll-mt-16 py-20 sm:py-28">
        <div className={CONTAINER}>
          <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr] lg:items-end lg:gap-16">
            <H2 id="rag-heading">“What was our Q4 revenue and cash runway?”</H2>
            <p className="text-lg leading-relaxed text-slate-600">
              Two people ask the same assistant. It asks the embedded{" "}
              <ExtLink href={REFS.openfga} className="text-slate-900 underline underline-offset-4">
                OpenFGA
              </ExtLink>{" "}
              engine what each may see before it searches, so the model never receives the rest.
            </p>
          </div>
          <div className="mt-14 grid gap-x-10 gap-y-12 md:grid-cols-2">
            {answers.map((a) => (
              <figure key={a.who} className="flex flex-col border-t-2 border-slate-900 pt-4">
                <figcaption className="font-semibold">{a.who}</figcaption>
                <blockquote className="mt-4 text-balance text-2xl leading-snug sm:text-[28px]">{a.answer}</blockquote>
                <p className="mt-6 text-sm text-slate-600">
                  Searched only{" "}
                  {a.allowed.map((d, i) => (
                    <span key={d}>
                      {i > 0 && " and "}
                      <span className="font-mono text-slate-900">{d}</span>
                    </span>
                  ))}
                </p>
              </figure>
            ))}
          </div>
          <a
            href="https://blog.authorizer.dev/permission-aware-rag-authorizer-openfga-qdrant"
            className={`${BUTTON.secondary} mt-12`}
          >
            Build this example
          </a>
        </div>
      </section>
    </>
  );
}
