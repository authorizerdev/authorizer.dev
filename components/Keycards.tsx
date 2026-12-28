import { useState } from "react";
import { HiCheck, HiLockClosed, HiPlus } from "react-icons/hi";
import { agentCard, CARD_FILES as files, HOLE, mayaCard } from "../lib/keycards";

const pct = (v: number, of: number) => `${(v / of) * 100}%`;
const box = (f: { x: number; y: number }) => ({
  left: pct(f.x, 100),
  top: pct(f.y, 112),
  width: pct(HOLE, 100),
  height: pct(HOLE, 112),
});

const list = (names: string[]) =>
  names.length < 2 ? names.join("") : `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;

const tile = "absolute flex flex-col justify-between p-2.5 text-[13px] font-semibold leading-tight sm:p-4 sm:text-lg";

/** The same picture without words, for page headers. */
export function KeycardArt({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 112" aria-hidden className={className}>
      <path fillRule="evenodd" d={mayaCard} className="fill-blue-600" />
      <path fillRule="evenodd" d={agentCard(files.filter((f) => f.given))} className="fill-agent" />
    </svg>
  );
}

export default function Keycards() {
  const [given, setGiven] = useState(files.map((f) => f.given));
  const [lifted, setLifted] = useState(false);

  const open = files.filter((f, i) => given[i] && f.maya).map((f) => f.name.replace(" ", "\u00a0"));
  const answer = open.length ? `Her agent can open ${list(open)}.` : "Her agent can't open anything.";
  const note = given[3] ? "It was given Board notes too, but Maya can't open that, so it stays shut." : "";

  return (
    <div className="keycards min-w-0">
      <p className="text-slate-600">
        {lifted ? "This is what Maya can open." : "Click a file to give or remove the agent's access."}
      </p>
      <div className="relative mt-5 aspect-[100/112] w-full max-w-[480px]">
        <svg viewBox="0 0 100 112" aria-hidden className="absolute inset-0 h-full w-full">
          <path fillRule="evenodd" d={mayaCard} className="fill-blue-600" />
        </svg>
        <p className="absolute left-[6%] top-[4.5%] font-semibold text-white sm:text-xl">Maya</p>
        {files.map((f) => (
          <div key={f.name} aria-hidden style={box(f)} className={`${tile} ${f.maya ? "text-slate-900" : "text-white"}`}>
            {f.maya ? <HiCheck className="h-5 w-5 sm:h-7 sm:w-7" /> : <HiLockClosed className="h-5 w-5 sm:h-7 sm:w-7" />}
            {f.name}
          </div>
        ))}

        <div className={`agent-card pointer-events-none absolute inset-0 transition-transform duration-700 ease-out ${lifted ? "translate-x-[84%] rotate-6" : ""}`}>
          <svg viewBox="0 0 100 112" aria-hidden className="absolute inset-0 h-full w-full overflow-visible">
            <path fillRule="evenodd" d={agentCard(files)} className="fill-agent" />
          </svg>
          <p className="absolute left-[20%] top-[20%] font-semibold sm:text-xl">Maya&apos;s AI agent</p>
          {files.map((f, i) => (
            <div
              key={f.name}
              aria-hidden
              style={box(f)}
              className={`${tile} bg-agent text-slate-900 outline-dashed outline-2 -outline-offset-2 outline-slate-900/50 transition-transform duration-300 ${
                given[i] ? "scale-0" : ""
              }`}
            >
              <HiPlus className="h-5 w-5 sm:h-7 sm:w-7" />
              {f.name}
            </div>
          ))}
        </div>

        {!lifted &&
          files.map((f, i) => (
            <button
              key={f.name}
              type="button"
              aria-pressed={given[i]}
              aria-label={`Give the agent access to ${f.name}`}
              onClick={() => setGiven(given.map((g, j) => (j === i ? !g : g)))}
              style={box(f)}
              className="absolute cursor-pointer hover:ring-4 hover:ring-slate-900 focus-visible:outline-slate-900 focus-visible:outline-offset-4 focus-visible:ring-4 focus-visible:ring-white"
            />
          ))}
      </div>

      <div className="mt-6 max-w-[480px]">
        <div aria-live="polite" className="min-h-[104px] sm:min-h-[112px]">
          <p className="text-xl font-semibold leading-snug sm:text-2xl">{answer}</p>
          <p className="mt-1.5 leading-relaxed text-slate-600">{note}</p>
        </div>
        <button
          type="button"
          onClick={() => setLifted(!lifted)}
          className="py-2 font-semibold underline underline-offset-4 hover:text-blue-700"
        >
          {lifted ? "Put the agent's card back" : "Lift the agent's card"}
        </button>
      </div>
    </div>
  );
}
