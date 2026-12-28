import { Popover } from "@headlessui/react";
import { FaChevronDown } from "react-icons/fa";
import { SiHeroku, SiKubernetes, SiRailway, SiRender } from "react-icons/si";
import { REFS } from "../constants/links";

const others = [
  { label: "Render", note: "One-click deploy", href: REFS.render, Icon: SiRender },
  { label: "Heroku", note: "One-click deploy", href: REFS.heroku, Icon: SiHeroku },
  { label: "Kubernetes", note: "Helm guide", href: `${REFS.docs}/deployment/helm-chart`, Icon: SiKubernetes },
];

const half = "inline-flex items-center justify-center text-[15px] font-semibold text-slate-800 hover:bg-slate-50";

/** Railway in one click; the arrow lists the other places to deploy. */
export default function DeployButton() {
  return (
    <Popover className="relative">
      <div className="flex rounded-lg border border-slate-300 bg-white transition-colors hover:border-slate-400">
        <a href={REFS.railway} className={`${half} flex-1 gap-2 rounded-l-lg py-3 pl-5 pr-4`}>
          <SiRailway aria-hidden /> Deploy on Railway
        </a>
        <Popover.Button
          aria-label="Other ways to deploy"
          className={`${half} w-12 rounded-r-lg border-l border-slate-300`}
        >
          <FaChevronDown className="text-[11px]" aria-hidden />
        </Popover.Button>
      </div>
      <Popover.Panel className="absolute right-0 top-full z-20 mt-2 w-full min-w-[260px] rounded-xl border border-slate-200 bg-white p-2 shadow-panel">
        <ul>
          {others.map(({ label, note, href, Icon }) => (
            <li key={label}>
              <a href={href} className="flex items-center gap-3 rounded-lg px-3 py-2.5 hover:bg-slate-50">
                <Icon aria-hidden className="text-lg text-slate-600" />
                <span className="flex-1 text-[15px] font-semibold text-slate-900">{label}</span>
                <span className="text-sm text-slate-500">{note}</span>
              </a>
            </li>
          ))}
        </ul>
        <a
          href={`${REFS.docs}/deployment`}
          className="mt-1 block rounded-b-lg border-t border-slate-200 px-3 pb-1.5 pt-3 text-sm font-semibold text-blue-700 hover:text-blue-800"
        >
          All deployment guides
        </a>
      </Popover.Panel>
    </Popover>
  );
}
