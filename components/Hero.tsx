import { REFS, START_PATH } from "../constants/links";
import { compact, type SiteStats } from "../lib/stats";
import AccessMap from "./AccessMap";
import DeployButton from "./DeployButton";
import PromptBar from "./PromptBar";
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
    <div className="overflow-x-clip text-slate-900">
      <div className={`${CONTAINER} grid items-center gap-x-16 gap-y-14 pb-16 pt-12 sm:pb-24 sm:pt-16 lg:grid-cols-[1.08fr_1fr]`}>
        <div className="min-w-0">
          <h1 className="text-balance text-[44px] font-semibold leading-[1] tracking-[-0.04em] sm:text-[72px]">
            Open-source auth for your users and your AI agents
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-slate-600 sm:text-xl sm:leading-relaxed">
            Sign people in, decide what each of them can open, and give their AI agents only part of
            that access. One server you host, on your own database.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href={START_PATH} className={BUTTON.primary}>
              Get started
            </a>
            <DeployButton />
          </div>
          <div className="mt-8">
            <PromptBar />
          </div>
          <p className="mt-6 text-sm text-slate-600">
            Free and Apache-2.0.{" "}
            <a href={`${REFS.github}/releases/tag/${stats.version}`} className={inline}>
              Version {stats.version} is out
            </a>
            .{" "}
            <a href="#demo" className={inline}>
              Try the live demo
            </a>
            .
          </p>
        </div>
        <AccessMap />
      </div>

      <div className="border-y border-slate-200 bg-white">
        <div className={`${CONTAINER} py-10`}>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
            {figures.map((f) => (
              <div key={f.label} className="flex flex-col-reverse justify-end gap-1">
                <dt className="text-sm text-slate-600">
                  {f.href ? (
                    <a href={f.href} className="inline-block py-1 hover:text-slate-900">
                      {f.label}
                    </a>
                  ) : (
                    f.label
                  )}
                </dt>
                <dd className="text-4xl font-semibold tracking-[-0.03em] sm:text-[56px] sm:leading-none">{f.value}</dd>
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
