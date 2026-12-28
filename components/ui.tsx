import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import { FaCheck, FaRegCopy } from "react-icons/fa";

/** Shared page primitives, so every section keeps the same rhythm and edges. */

export const CONTAINER = "mx-auto w-full max-w-[1240px] px-5 sm:px-8";

export const BUTTON = {
  primary:
    "inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-blue-700",
  secondary:
    "inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-[15px] font-semibold text-slate-800 transition-colors hover:border-slate-400 hover:bg-slate-50",
};

export function H2({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <h2
      id={id}
      className="text-balance text-[34px] font-semibold leading-[1.05] tracking-[-0.03em] text-slate-900 sm:text-[54px]"
    >
      {children}
    </h2>
  );
}

export function Section({
  id,
  title,
  lead,
  tone = "light",
  children,
}: {
  id: string;
  title: ReactNode;
  lead?: ReactNode;
  tone?: "light" | "muted";
  children: ReactNode;
}) {
  const bg = { light: "bg-white", muted: "bg-slate-50" }[tone];
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className={`${bg} scroll-mt-16 py-20 sm:py-28`}>
      <div className={CONTAINER}>
        <div className={lead ? "grid gap-6 lg:grid-cols-[1.5fr_1fr] lg:items-end lg:gap-16" : ""}>
          <H2 id={`${id}-heading`}>{title}</H2>
          {lead && <p className="text-lg leading-relaxed text-slate-600">{lead}</p>}
        </div>
        <div className="mt-14">{children}</div>
      </div>
    </section>
  );
}

export function CopyButton({ text, label }: { text: string; label: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => void (timer.current && clearTimeout(timer.current)), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      return; // clipboard unavailable (permissions or insecure context)
    }
    setCopied(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2000);
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={label}
      className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:border-slate-300 hover:text-slate-900"
    >
      {copied ? <FaCheck className="text-emerald-600" /> : <FaRegCopy />}
      <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
    </button>
  );
}

/**
 * Accessible tabs (roving tabindex, arrow keys). Every panel stays in the HTML
 * so crawlers and find-in-page see all of them.
 */
export function Tabs({
  name,
  tabs,
  className = "",
}: {
  name: string;
  tabs: { id: string; label: string; panel: ReactNode }[];
  className?: string;
}) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(e: React.KeyboardEvent) {
    const last = tabs.length - 1;
    const next = {
      ArrowRight: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setActive(next);
    refs.current[next]?.focus();
  }

  return (
    <div className={`min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-white ${className}`}>
      <div
        role="tablist"
        aria-label={name}
        onKeyDown={onKeyDown}
        className="scrollbar-none flex overflow-x-auto border-b border-slate-200 bg-slate-50 px-2"
      >
        {tabs.map((t, i) => (
          <button
            key={t.id}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`${name}-tab-${t.id}`}
            aria-controls={`${name}-panel-${t.id}`}
            aria-selected={i === active}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className={`whitespace-nowrap border-b-2 px-3.5 py-3 text-sm font-medium transition-colors ${
              i === active
                ? "border-blue-600 text-slate-900"
                : "border-transparent text-slate-500 hover:text-slate-900"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>
      {tabs.map((t, i) => (
        <div
          key={t.id}
          role="tabpanel"
          id={`${name}-panel-${t.id}`}
          aria-labelledby={`${name}-tab-${t.id}`}
          hidden={i !== active}
        >
          {t.panel}
        </div>
      ))}
    </div>
  );
}

/** Strings, comments and keywords only: enough to scan by, with no highlighter to ship. */
const TOKENS =
  /("[^"\n]*"|'[^'\n]*'|`[^`]*`)|((?:\/\/|# )[^\n]*)|\b(import|from|export|default|function|const|return|if|try|catch|except|raise|throw|await|async|def|not|new|next)\b(?!\()/g;

function highlight(code: string): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of Array.from(code.matchAll(TOKENS))) {
    // "http://..." outside quotes is a URL, not a comment.
    if (m[2]?.startsWith("//") && code[m.index - 1] === ":") continue;
    out.push(code.slice(last, m.index));
    const color = m[1] ? "text-emerald-700" : m[2] ? "text-slate-500" : "text-blue-700";
    out.push(
      <span key={m.index} className={color}>
        {m[0]}
      </span>
    );
    last = m.index + m[0].length;
  }
  out.push(code.slice(last));
  return out;
}

export function Code({ children, className = "" }: { children: string; className?: string }) {
  return (
    <pre
      tabIndex={0}
      className={`overflow-x-auto p-5 font-mono text-[13px] leading-relaxed text-slate-800 ${className}`}
    >
      <code>{highlight(children)}</code>
    </pre>
  );
}

/** Renders `backtick` spans as inline code. */
export function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/(`[^`]+`)/g).map((part, i) =>
        part.startsWith("`") && part.endsWith("`") ? (
          <code key={i} className="rounded bg-slate-100 px-1 py-0.5 font-mono text-[0.88em] text-slate-800 [overflow-wrap:anywhere]">
            {part.slice(1, -1)}
          </code>
        ) : (
          part
        )
      )}
    </>
  );
}

export interface QA {
  question: string;
  answer: string;
}

/** Native <details>, so answers are in the HTML and work without JavaScript. */
export function FaqList({ items }: { items: QA[] }) {
  return (
    <div className="divide-y divide-slate-200 border-y border-slate-200">
      {items.map((f, i) => (
        <details key={f.question} open={i === 0} className="group py-5">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-lg font-semibold text-slate-900 [&::-webkit-details-marker]:hidden">
            <h3>{f.question}</h3>
            <span
              aria-hidden
              className="mt-0.5 shrink-0 text-2xl font-normal leading-none text-slate-400 transition-transform group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <p className="mt-3 max-w-3xl leading-relaxed text-slate-600">
            <Rich text={f.answer} />
          </p>
        </details>
      ))}
    </div>
  );
}

/** FAQPage JSON-LD for the same items FaqList renders. */
export function faqJsonLd(items: QA[]): Record<string, unknown> {
  const plain = (t: string) => t.replace(/`/g, "");
  return {
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: plain(f.question),
      acceptedAnswer: { "@type": "Answer", text: plain(f.answer) },
    })),
  };
}
