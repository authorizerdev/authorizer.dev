import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { REFS, SDK_REPOS } from "../constants/links";
import { AUTHORIZER_CONFIG } from "../constants/authorizer";
import { INTEGRATIONS } from "../constants/snippets";
import { Code, CopyButton, Section, Tabs } from "./ui";

const DemoWidget = dynamic(() => import("./DemoWidget"), {
  ssr: false,
  loading: () => <p className="text-sm text-slate-500">Loading the demo…</p>,
});

/** Set before a social login leaves the page, so we can scroll back afterwards. */
const RETURN_KEY = "authorizer_demo_pending";

const sdks: { label: string; href: string; note?: string }[] = [
  { label: "JavaScript / TypeScript", href: SDK_REPOS.js },
  { label: "React", href: SDK_REPOS.react },
  { label: "Go", href: SDK_REPOS.go },
  { label: "Python", href: SDK_REPOS.python },
  { label: "Vue", href: SDK_REPOS.vue, note: "beta" },
  { label: "Svelte", href: SDK_REPOS.svelte, note: "beta" },
  { label: "Flutter", href: SDK_REPOS.flutter, note: "in progress" },
];

const link = "font-semibold text-blue-600 underline-offset-4 hover:underline";

export default function Integrate() {
  const demoRef = useRef<HTMLDivElement>(null);
  const returning = useRef(false);
  const [showDemo, setShowDemo] = useState(false);
  const [demoFailed, setDemoFailed] = useState(false);

  // The widget renders nothing when it can't reach the server, so look for its controls.
  useEffect(() => {
    if (!showDemo) return;
    const timer = setTimeout(
      () => setDemoFailed(!demoRef.current?.querySelector("[data-demo] :is(input, button)")),
      6000
    );
    return () => clearTimeout(timer);
  }, [showDemo]);

  useEffect(() => {
    const el = demoRef.current;
    if (!el) return;
    if (sessionStorage.getItem(RETURN_KEY)) {
      sessionStorage.removeItem(RETURN_KEY);
      returning.current = true;
      setShowDemo(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShowDemo(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const onReady = useCallback(() => {
    if (!returning.current) return;
    returning.current = false;
    demoRef.current?.scrollIntoView({ block: "center" });
  }, []);

  function rememberSocialLogin(e: React.MouseEvent) {
    const button = (e.target as HTMLElement).closest("button");
    if (button && button.type !== "submit") sessionStorage.setItem(RETURN_KEY, "1");
  }

  return (
    <Section
      id="integrate"
      title="Start the server, add login, protect your API"
      lead="One Docker command runs it on your laptop. Then render the React component or the built-in login page, or build your own screens on the API. Any backend can verify the tokens, because Authorizer is a standard OAuth2 and OpenID Connect provider."
    >
      <div className="grid gap-8 lg:grid-cols-[1.45fr_1fr]">
        <Tabs
          name="integrations"
          tabs={INTEGRATIONS.map((s) => ({
            id: s.id,
            label: s.label,
            panel: (
              <>
                <div className="flex items-center justify-between gap-4 border-b border-slate-200 py-2.5 pl-5 pr-3">
                  {s.install ? (
                    <code className="overflow-x-auto whitespace-nowrap font-mono text-[13px] text-blue-800 scrollbar-none">
                      {s.install}
                    </code>
                  ) : (
                    <span className="text-sm text-slate-600">
                      {s.id === "docker" ? "Then open localhost:8080/app to sign up" : "Let your coding agent set it up"}
                    </span>
                  )}
                  <CopyButton text={s.code} label={`Copy the ${s.label} code`} />
                </div>
                <Code className="min-h-[340px]">{s.code}</Code>
                <div className="flex justify-between gap-4 border-t border-slate-200 px-5 py-3.5 text-sm">
                  <span className={s.install ? "font-mono text-slate-500" : "text-slate-500"}>{s.file}</span>
                  <a href={s.href} className="font-semibold text-blue-700 hover:text-blue-800">
                    {s.linkText ?? `Full ${s.label} guide`}
                  </a>
                </div>
              </>
            ),
          }))}
        />

        <div
          id="demo"
          ref={demoRef}
          onClickCapture={rememberSocialLogin}
          className="flex scroll-mt-24 flex-col rounded-xl border border-slate-200"
        >
          <p className="border-b border-slate-200 px-6 py-4 text-sm text-slate-600">
            <strong className="font-semibold text-slate-900">Live demo.</strong> This is the React
            component, connected to a real server.
          </p>
          <div className="flex min-h-[420px] flex-1 flex-col items-center justify-center gap-4 p-6">
            {demoFailed && (
              <p className="max-w-xs text-center text-sm leading-relaxed text-slate-600">
                The demo server isn&apos;t answering here.{" "}
                <a href={`${AUTHORIZER_CONFIG.authorizerURL}/app`} className={link}>
                  Open its login page
                </a>{" "}
                or run your own with the Docker command.
              </p>
            )}
            {showDemo && !demoFailed ? (
              <div data-demo className="flex w-full justify-center">
                <DemoWidget onReady={onReady} />
              </div>
            ) : null}
          </div>
        </div>
      </div>

      <div className="mt-10 grid gap-8 text-slate-600 md:grid-cols-2">
        <p className="leading-relaxed">
          <strong className="font-semibold text-slate-900">APIs.</strong> Use{" "}
          <a href={`${REFS.docs}/core/graphql-api`} className={link}>GraphQL</a>,{" "}
          <a href={`${REFS.docs}/core/rest-api`} className={link}>REST</a>,{" "}
          <a href={`${REFS.docs}/core/grpc`} className={link}>gRPC</a> or{" "}
          <a href={`${REFS.docs}/core/mcp`} className={link}>MCP</a>, or point any{" "}
          <a href={`${REFS.docs}/core/oauth2-oidc`} className={link}>OpenID Connect</a> client at
          the discovery URL.
        </p>
        <p className="leading-relaxed">
          <strong className="font-semibold text-slate-900">SDKs.</strong>{" "}
          {sdks.map((s, i) => (
            <span key={s.label}>
              <a href={s.href} className={link}>{s.label}</a>
              {s.note && ` (${s.note})`}
              {i < sdks.length - 1 ? ", " : "."}
            </span>
          ))}
        </p>
      </div>
    </Section>
  );
}
