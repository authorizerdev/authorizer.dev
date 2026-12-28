import { REFS, START_PATH } from "../constants/links";
import { BUTTON, CONTAINER } from "./ui";

const hosts = [
  { label: "Railway", href: REFS.railway },
  { label: "Render", href: REFS.render },
  { label: "Heroku", href: REFS.heroku },
];

/** Closing call to action, shared by every page. */
export default function FinalCta() {
  return (
    <section aria-labelledby="get-started-heading" className="bg-band text-slate-900">
      <div className={`${CONTAINER} flex flex-col gap-8 py-20 lg:flex-row lg:items-center lg:justify-between`}>
        <div className="max-w-xl">
          <h2 id="get-started-heading" className="text-[34px] font-semibold leading-[1.05] tracking-[-0.03em] sm:text-[54px]">
            Own your identity layer
          </h2>
          <p className="mt-3 text-lg text-slate-800">
            Start locally with one Docker command, or deploy to{" "}
            {hosts.map((h, i) => (
              <span key={h.label}>
                <a href={h.href} className="font-semibold text-slate-900 underline decoration-slate-400 underline-offset-4 hover:decoration-slate-900">
                  {h.label}
                </a>
                {i === hosts.length - 1 ? "" : i === hosts.length - 2 ? " or " : ", "}
              </span>
            ))}{" "}
            in a click.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <a
            href={START_PATH}
            className={BUTTON.primary}
          >
            Get started
          </a>
          <a href={REFS.discord} className={BUTTON.secondary}>
            Ask on Discord
          </a>
        </div>
      </div>
    </section>
  );
}
