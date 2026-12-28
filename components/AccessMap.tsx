import { useRef, useState } from "react";
import { HiCheck, HiLockClosed } from "react-icons/hi";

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
 * Everything is measured in Maya's triangle, 100 wide and 100 high. The agent's
 * triangle is the same shape moved right by `shift`, so what they share is that
 * triangle again, scaled by (100 - shift) / 100 from Maya's right corner.
 */
const files = [
  { name: "Roadmap", x: 80, y: 91 },
  { name: "Q4 plan", x: 60, y: 66 },
  { name: "Payroll", x: 20, y: 91 },
];

const covers = (shift: number, f: { x: number; y: number }) => f.x + f.y / 2 - 50 > shift;

/** Where the agent rests: open to none, one, two or all three of the files. */
const stops = [
  { shift: 102, answer: "Her agent can't open anything yet." },
  { shift: 58, answer: "Her agent can open Roadmap." },
  { shift: 29, answer: "Her agent can open Roadmap and Q4 plan, not Payroll." },
  { shift: 2, answer: "Her agent can open all three, and nothing Maya can't." },
];

export default function AccessMap() {
  const [stop, setStop] = useState(2);
  const [drag, setDrag] = useState<number | null>(null);
  const scene = useRef<HTMLDivElement>(null);
  const grab = useRef({ x: 0, shift: 0 });
  const shift = drag ?? stops[stop].shift;
  const move = drag === null ? "transition-transform duration-500 ease-out" : "";

  function onPointerDown(e: React.PointerEvent<SVGPathElement>) {
    e.currentTarget.setPointerCapture(e.pointerId);
    grab.current = { x: e.clientX, shift };
    setDrag(shift);
  }

  function onPointerMove(e: React.PointerEvent) {
    if (drag === null || !scene.current) return;
    const moved = ((e.clientX - grab.current.x) / scene.current.offsetWidth) * 100;
    const next = Math.min(102, Math.max(2, grab.current.shift + moved));
    setDrag(next);
    setStop(files.filter((f) => covers(next, f)).length);
  }

  return (
    <div className="access-map min-w-0">
      <div ref={scene} className="relative mt-8 aspect-square w-[74%] max-w-[500px] select-none lg:w-full">
        <svg viewBox="0 0 100 100" aria-hidden className="absolute inset-0 h-full w-full overflow-visible">
          <path d="M50 0 L100 100 H0 Z" className="fill-blue-600" />
          <path
            d="M50 0 L100 100 H0 Z"
            style={{ transform: `translateX(${shift}px)` }}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={() => setDrag(null)}
            onPointerCancel={() => setDrag(null)}
            className={`map-agent touch-pan-y fill-agent ${move} ${drag === null ? "cursor-grab" : "cursor-grabbing"}`}
          />
          <path
            d="M50 0 L100 100 H0 Z"
            style={{ transform: `scale(${(100 - Math.min(shift, 100)) / 100})`, transformOrigin: "100px 100px" }}
            className={`map-shared pointer-events-none fill-shared ${move}`}
          />
        </svg>

        <p className="absolute right-1/2 top-0 -translate-y-1/2 pr-4 font-semibold">Maya</p>
        <div className={`pointer-events-none absolute inset-0 ${move}`} style={{ transform: `translateX(${shift}%)` }}>
          <p className="map-label absolute left-1/2 top-0 -translate-y-1/2 whitespace-nowrap pl-4 font-semibold">AI agent</p>
        </div>

        <ul className="pointer-events-none">
          {files.map((f) => {
            const open = covers(shift, f);
            return (
              <li
                key={f.name}
                style={{ left: `${f.x}%`, top: `${f.y}%` }}
                className={`absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-1 whitespace-nowrap rounded-md px-1.5 py-1 text-[13px] font-semibold transition-colors duration-300 sm:gap-1.5 sm:px-3 sm:py-2 sm:text-base ${
                  open ? "bg-white text-slate-900" : "bg-blue-800 text-white"
                }`}
              >
                {open ? <HiCheck aria-hidden className="shrink-0" /> : <HiLockClosed aria-hidden className="shrink-0" />}
                {f.name}
              </li>
            );
          })}
        </ul>
      </div>

      <div className="border-t-2 border-slate-900 pt-5 lg:max-w-[500px]">
        <label htmlFor="agent-access" className="text-slate-600">
          Drag the agent to change what it can open
        </label>
        <input
          id="agent-access"
          type="range"
          min={0}
          max={3}
          step={1}
          value={3 - stop}
          onChange={(e) => setStop(3 - Number(e.target.value))}
          aria-valuetext={stops[stop].answer}
          className="agent-slider mt-2 block h-8 w-full cursor-grab"
        />
        <p aria-live="polite" className="mt-2 min-h-[56px] text-xl font-semibold leading-snug sm:min-h-[66px] sm:text-2xl">
          {stops[stop].answer}
        </p>
      </div>
    </div>
  );
}
