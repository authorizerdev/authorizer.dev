import { useState } from "react";

/** Two overlapping triangles: the user's access, the agent's grants, and what they share. */
export function Overlap({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 600 400" aria-hidden className={className}>
      <path d="M200 0 L400 400 H0 Z" className="fill-blue-600" />
      <path d="M400 0 L600 400 H200 Z" className="fill-agent" />
      <path d="M300 200 L400 400 H200 Z" className="fill-shared" />
    </svg>
  );
}

/**
 * Who can open what. The answers for the agent are the ones a 2.5.4 server
 * gives for this setup; the request behind them is AGENT_CHECK in snippets.ts.
 */
const files = [
  {
    name: "Payroll",
    at: "left-[28%] top-[66%]",
    ok: false,
    why: "Maya can, but her agent was never given access.",
  },
  {
    name: "Q4 plan",
    at: "left-1/2 top-[87%]",
    ok: true,
    why: "Maya can, and her agent was given access too.",
  },
  {
    name: "Board notes",
    at: "left-[72%] top-[66%]",
    ok: false,
    why: "Her agent was given access, but Maya can't open it herself.",
  },
];

export default function AccessMap() {
  const [selected, setSelected] = useState(0);
  const file = files[selected];

  return (
    <div className="min-w-0">
      <p className="text-slate-600">Pick a file to see who can open it.</p>
      <div className="relative mt-4">
        <div className="relative mb-2 h-10 text-[15px] font-semibold leading-tight sm:text-base">
          <p className="absolute bottom-0 left-1/3 -translate-x-1/2 whitespace-nowrap">Maya</p>
          <p className="absolute bottom-0 left-2/3 -translate-x-1/2 whitespace-nowrap">Maya&apos;s AI agent</p>
        </div>
        <div className="relative">
          <Overlap className="block w-full" />
          {files.map((f, i) => (
            <button
              key={f.name}
              type="button"
              aria-pressed={i === selected}
              onClick={() => setSelected(i)}
              className={`absolute ${f.at} -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-md px-2.5 py-2 text-sm font-semibold transition-colors before:absolute before:-inset-2 focus-visible:outline-slate-900 focus-visible:outline-offset-4 focus-visible:ring-4 focus-visible:ring-white sm:px-4 sm:py-2.5 sm:text-base ${
                i === selected ? "bg-slate-900 text-white ring-2 ring-white" : "bg-white text-slate-900 hover:bg-slate-100"
              }`}
            >
              {f.name}
            </button>
          ))}
        </div>
      </div>
      <div aria-live="polite" className="mt-6 min-h-[92px] border-t-2 border-slate-900 pt-4">
        <p className="text-slate-600">Can Maya&apos;s agent open {file.name}?</p>
        <p className="mt-1 text-xl font-semibold leading-snug sm:text-2xl">
          <span className={file.ok ? "bg-agent px-1.5" : undefined}>{file.ok ? "Yes." : "No."}</span>{" "}
          <span className="font-normal">{file.why}</span>
        </p>
      </div>
    </div>
  );
}
