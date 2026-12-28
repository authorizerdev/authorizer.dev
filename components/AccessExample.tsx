import { useState } from "react";
import { HiCheck, HiOutlineDocumentText, HiX } from "react-icons/hi";

/**
 * Who can open what. These are the results a 2.5.4 server returns for this
 * setup; the request behind them is AGENT_CHECK in constants/snippets.ts.
 */
const documents = [
  { name: "Q4 plan", maya: true, agent: true },
  { name: "Payroll", maya: true, agent: false },
  { name: "Board notes", maya: false, agent: true },
];

const callers = [
  { id: "maya", label: "Maya", note: "Signed in with a passkey" },
  { id: "agent", label: "Maya's AI agent", note: "Acting for Maya, with its own five-minute token" },
] as const;

type Caller = (typeof callers)[number]["id"];

function decide(d: (typeof documents)[number], caller: Caller) {
  if (caller === "maya") {
    return d.maya ? { ok: true, why: "Shared with Maya" } : { ok: false, why: "Not shared with Maya" };
  }
  if (d.maya && d.agent) return { ok: true, why: "Maya and the agent both have access" };
  return { ok: false, why: d.maya ? "Maya has access, the agent doesn't" : "The agent has access, Maya doesn't" };
}

export default function AccessExample() {
  const [caller, setCaller] = useState<Caller>("agent");
  const current = callers.find((c) => c.id === caller)!;

  return (
    <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-panel sm:p-7">
      <fieldset>
        <legend className="text-lg font-bold text-slate-900">Who can open these files?</legend>
        <div className="mt-3 grid grid-cols-2 gap-1 rounded-lg bg-slate-100 p-1">
          {callers.map((c) => (
            <label key={c.id} className="cursor-pointer">
              <input
                type="radio"
                name="caller"
                value={c.id}
                checked={caller === c.id}
                onChange={() => setCaller(c.id)}
                className="peer sr-only"
              />
              <span className="flex h-11 items-center justify-center rounded-md px-2 text-center text-[15px] font-semibold text-slate-600 transition-colors hover:text-slate-900 peer-checked:bg-white peer-checked:text-blue-700 peer-checked:shadow-sm peer-focus-visible:ring-2 peer-focus-visible:ring-blue-600">
                {c.label}
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <p className="mt-3 text-sm text-slate-600">{current.note}</p>

      <ul aria-live="polite" className="mt-5 divide-y divide-slate-100 border-t border-slate-200">
        {documents.map((d) => {
          const { ok, why } = decide(d, caller);
          return (
            <li key={d.name} className="flex items-center gap-3.5 py-4">
              <HiOutlineDocumentText aria-hidden className="h-6 w-6 shrink-0 text-slate-400" />
              <div className="min-w-0 flex-1">
                <p className="font-semibold text-slate-900">{d.name}</p>
                <p className="text-sm text-slate-600">{why}</p>
              </div>
              <span
                className={`inline-flex shrink-0 items-center gap-1 rounded-md px-2.5 py-1 text-sm font-semibold ${
                  ok ? "bg-emerald-50 text-emerald-800" : "bg-slate-100 text-slate-700"
                }`}
              >
                {ok ? <HiCheck aria-hidden /> : <HiX aria-hidden />}
                {ok ? "Allowed" : "Denied"}
              </span>
            </li>
          );
        })}
      </ul>
      <p className="border-t border-slate-200 pt-4 text-sm text-slate-600">
        Authorizer makes each decision.{" "}
        <a href="#ai" className="font-semibold text-blue-700 hover:text-blue-800">
          See how it works
        </a>
      </p>
    </div>
  );
}
