import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { REFS, SDK_REPOS } from "../constants/links";
import { AUTHORIZER_CONFIG } from "../constants/authorizer";
import { DOCKER_QUICKSTART, INTEGRATIONS } from "../constants/snippets";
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

function Step({ n, title, text, children }: { n: number; title: string; text: ReactNode; children: ReactNode }) {
  return (
    <li className="grid gap-x-12 gap-y-6 border-t-2 border-slate-900 pt-6 lg:grid-cols-[1fr_1.9fr]">
      <div>
        <h3 className="flex gap-4 text-2xl font-semibold tracking-[-0.02em] text-slate-900 sm:text-[32px] sm:leading-tight">
          <span aria-hidden className="text-blue-600">{n}</span>
          {title}
        </h3>
        <p className="mt-3 max-w-md leading-relaxed text-slate-600">{text}</p>
      </div>
      <div className="min-w-0">{children}</div>
    </li>
  );
}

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
      id="start"
      title="Working login in three steps"
      lead="Run the server, sign up, then drop login into your app. Copy each block as it is: the values already match."
    >
      <ol className="space-y-14 sm:space-y-20">
        <Step
          n={1}
          title="Run the server"
          text={
            <>
              You need Docker. Your users are kept in a SQLite file, and you can move to your own database later. No
              Docker? <a href={REFS.railway} className={link}>Deploy on Railway</a> instead.
            </>
          }
        >
          <div className="min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-white">
            <div className="flex items-center justify-between gap-4 border-b border-slate-200 bg-slate-50 py-2 pl-5 pr-3">
              <span className="text-sm text-slate-600">Terminal. Test secrets, for your laptop only.</span>
              <CopyButton text={DOCKER_QUICKSTART} label="Copy the Docker command" />
            </div>
            <Code>{DOCKER_QUICKSTART}</Code>
          </div>
        </Step>

        <Step
          n={2}
          title="Sign up"
          text={
            <>
              Open <code className="font-mono text-[0.9em] text-slate-900">localhost:8080/app</code> and create your
              first user. This is the same form, running live on our demo server. Try it here.
            </>
          }
        >
          <div
            id="demo"
            ref={demoRef}
            onClickCapture={rememberSocialLogin}
            className="flex min-h-[420px] scroll-mt-24 flex-col items-center justify-center rounded-xl border border-slate-200 p-6"
          >
            {demoFailed && (
              <p className="max-w-xs text-center leading-relaxed text-slate-600">
                The demo server isn&apos;t answering here.{" "}
                <a href={`${AUTHORIZER_CONFIG.authorizerURL}/app`} className={link}>
                  Open its login page
                </a>{" "}
                or use the one you just started.
              </p>
            )}
            {showDemo && !demoFailed ? (
              <div data-demo className="flex w-full justify-center">
                <DemoWidget onReady={onReady} />
              </div>
            ) : null}
          </div>
        </Step>

        <Step
          n={3}
          title="Add it to your app"
          text="Show the login form in React or Next.js, or check the token in your backend. Your coding agent can do this step too."
        >
          <Tabs
            name="framework"
            tabs={INTEGRATIONS.map((s) => ({
              id: s.id,
              label: s.label,
              panel: (
                <>
                  <div className="flex items-center justify-between gap-4 border-b border-slate-200 py-2.5 pl-5 pr-3">
                    {s.install ? (
                      <code tabIndex={0} className="overflow-x-auto whitespace-nowrap font-mono text-[13px] text-blue-800 scrollbar-none">
                        {s.install}
                      </code>
                    ) : (
                      <span className="text-sm text-slate-600">Let your coding agent set it up</span>
                    )}
                    <CopyButton
                      text={s.install ?? s.code}
                      label={s.install ? `Copy the ${s.label} install command` : `Copy the ${s.label} setup`}
                    />
                  </div>
                  {s.install && (
                    <div className="flex items-center justify-between gap-4 border-b border-slate-200 py-2.5 pl-5 pr-3">
                      <span className="font-mono text-[13px] text-slate-600">{s.file}</span>
                      <CopyButton text={s.code} label={`Copy ${s.file} for ${s.label}`} />
                    </div>
                  )}
                  <Code className="min-h-[340px]">{s.code}</Code>
                  <div className="flex justify-between gap-4 border-t border-slate-200 px-5 py-3 text-sm">
                    <span className="py-1 text-slate-600">{s.install ? "" : s.file}</span>
                    <a href={s.href} className="py-1 font-semibold text-blue-700 hover:text-blue-800">
                      {s.linkText ?? `Full ${s.label} guide`}
                    </a>
                  </div>
                </>
              ),
            }))}
          />
        </Step>
      </ol>

      <div className="mt-16 grid gap-8 text-slate-600 md:grid-cols-2">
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
