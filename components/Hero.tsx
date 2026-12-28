import { HiArrowRight } from "react-icons/hi";
import { REFS } from "../constants/links";
import { compact, type SiteStats } from "../lib/stats";
import AccessExample from "./AccessExample";
import DeployButton from "./DeployButton";
import { BUTTON, CONTAINER } from "./ui";

const inline = "text-slate-900 underline decoration-slate-300 underline-offset-4 hover:decoration-slate-900";

export default function Hero({ stats }: { stats: SiteStats }) {
  const figures: { value: string; label: string; href?: string }[] = [
    { value: stats.stars.toLocaleString("en-US"), label: "GitHub stars", href: REFS.github },
    {
      value: compact(stats.dockerHubPulls + stats.quayActivity),
      label: "Docker downloads",
      href: REFS.quay,
    },
    { value: compact(stats.npmMonthly), label: "npm downloads a month", href: REFS.npm },
    {
      value: stats.railwayActive.toLocaleString("en-US"),
      label: "active Railway deployments",
    },
  ];

  return (
    <div className="bg-gradient-to-b from-tint to-white text-slate-900">
      <div className={`${CONTAINER} grid items-center gap-12 pb-16 pt-14 sm:pt-20 lg:grid-cols-[1.05fr_1fr] lg:gap-14`}>
        <div className="min-w-0">
          <a
            href={`${REFS.github}/releases/tag/${stats.version}`}
            className="group inline-flex items-center gap-2 text-sm font-medium text-blue-700 hover:text-blue-800"
          >
            Authorizer {stats.version} is out
            <HiArrowRight className="transition-transform group-hover:translate-x-0.5" aria-hidden />
          </a>
          <h1 className="mt-5 text-balance text-[40px] font-bold leading-[1.06] tracking-tight sm:text-[56px]">
            Open-source auth for your users and your AI agents
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600">
            Sign people in, decide what each of them can open, and give their AI agents only part of
            that access. One server you host, on your own database.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={REFS.quickstart} className={BUTTON.primary}>
              Get started
            </a>
            <DeployButton />
          </div>
          <p className="mt-6 text-sm text-slate-600">
            Free and Apache-2.0.{" "}
            <a href="#demo" className={inline}>
              Try the live demo
            </a>{" "}
            or{" "}
            <a href="#integrate" className={inline}>
              run it with Docker
            </a>
            .
          </p>
        </div>

        <AccessExample />
      </div>

      <div className="border-y border-slate-200 bg-white">
        <div className={`${CONTAINER} py-10`}>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
            {figures.map((f) => (
              <div key={f.label} className="flex flex-col-reverse justify-end gap-1">
                <dt className="text-sm text-slate-600">
                  {f.href ? (
                    <a href={f.href} className="hover:text-slate-900">
                      {f.label}
                    </a>
                  ) : (
                    f.label
                  )}
                </dt>
                <dd className="text-3xl font-bold tabular-nums tracking-tight sm:text-4xl">{f.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-8 text-xs leading-relaxed text-slate-500">
            Docker: all-time pulls on{" "}
            <a href={REFS.dockerHub} className={inline}>
              Docker Hub
            </a>{" "}
            plus the last 90 days of repository activity on{" "}
            <a href={REFS.quay} className={inline}>
              Quay.io
            </a>
            . npm: authorizer-js, last month. Railway: active projects from our two templates (
            <a href={REFS.railwayTemplates[0]} className={inline}>
              first
            </a>
            ,{" "}
            <a href={REFS.railwayTemplates[1]} className={inline}>
              second
            </a>
            ); other self-hosted installs are not counted.
          </p>
        </div>
      </div>
    </div>
  );
}
