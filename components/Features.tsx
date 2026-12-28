import Link from "next/link";
import ExtLink from "./ExtLink";
import { REFS } from "../constants/links";
import { Section } from "./ui";

/**
 * `refs` are the primary sources behind each claim (the RFC, the W3C
 * recommendation or the upstream project), so a reader can check the standard.
 */
interface Feature {
  name: string;
  text: string;
  refs?: { label: string; href: string }[];
}

const groups: { title: string; text: string; more: { label: string; href: string }; features: Feature[] }[] = [
  {
    title: "Sign users in",
    text: "The login methods people expect, with a hosted login page or your own UI.",
    more: { label: "Passkeys and MFA", href: "/passkeys-mfa" },
    features: [
      {
        name: "Social, password and magic link",
        text: "Google, GitHub, Apple, Microsoft, Facebook, LinkedIn, Discord, X, Twitch and Roblox, plus email and password or a one-time link.",
      },
      {
        name: "Passkeys",
        text: "Phishing-resistant sign-in with Touch ID, Face ID, Windows Hello or a hardware key, as the first factor or the second.",
        refs: [{ label: "W3C WebAuthn", href: REFS.webauthn }],
      },
      {
        name: "Multi-factor authentication",
        text: "Authenticator apps, email and SMS codes, and passkeys. Offered by default, and enforceable for every user.",
        refs: [{ label: "TOTP, RFC 6238", href: REFS.totp }],
      },
      {
        name: "Secure sessions",
        text: "HTTP-only cookies for browsers and authorization code with PKCE for mobile and single-page apps.",
        refs: [{ label: "PKCE, RFC 7636", href: REFS.pkce }],
      },
    ],
  },
  {
    title: "Sell to enterprises",
    text: "What a customer's IT team asks for before they sign.",
    more: { label: "Enterprise SSO", href: "/enterprise-sso" },
    features: [
      {
        name: "SAML and OIDC single sign-on",
        text: "A connection per organization to Okta, Entra ID or any compliant identity provider. Authorizer can also be the SAML identity provider.",
        refs: [{ label: "SAML 2.0", href: REFS.saml }],
      },
      {
        name: "SCIM 2.0 provisioning",
        text: "Users and groups follow the customer's directory, including automatic deactivation.",
        refs: [{ label: "RFC 7644", href: REFS.scimProtocol }],
      },
      {
        name: "Organizations",
        text: "Members, roles and admins per tenant, with verified email domains that route people to their own SSO.",
      },
      {
        name: "Audit logs",
        text: "Structured records of admin and authentication events, including which agent acted for which user.",
      },
    ],
  },
  {
    title: "Give AI agents limited access",
    text: "An agent acts for a user without holding everything the user can do.",
    more: { label: "Auth for AI agents", href: "/ai-agents" },
    features: [
      {
        name: "Delegated tokens",
        text: "An agent gets a five-minute token that names both itself and the user, and both must be allowed.",
        refs: [{ label: "RFC 8693", href: REFS.tokenExchange }],
      },
      {
        name: "Built-in MCP server",
        text: "MCP clients such as Claude Code sign users in with OAuth, then ask what they may access. Read-only, and off until you enable it.",
      },
      {
        name: "Expiring and per-task grants",
        text: "Give an agent access for ten minutes, or for one task, and end it for every agent on that task at once.",
      },
      {
        name: "Human approval (beta)",
        text: "An agent asks a person to approve one action, and gets a token for only that action. Off by default.",
      },
    ],
  },
  {
    title: "Decide who can do what",
    text: "Permissions live next to login, so there is no second service to deploy.",
    more: { label: "Fine-grained authorization", href: "/fine-grained-authorization" },
    features: [
      {
        name: "Fine-grained authorization",
        text: "Relationship-based checks down to a single document, from an embedded OpenFGA engine.",
        refs: [
          { label: "OpenFGA", href: REFS.openfga },
          { label: "Zanzibar paper", href: REFS.zanzibar },
        ],
      },
      { name: "Role-based access control", text: "Define roles, carry them in the token and require them in your API." },
      {
        name: "Machine-to-machine",
        text: "Service accounts, or workload identity with Kubernetes and SPIFFE tokens so there is no secret to store.",
        refs: [{ label: "RFC 7523", href: REFS.jwtBearer }],
      },
      {
        name: "Allowed-object lists",
        text: "Ask which documents a user may see, then use the answer to filter a page, a search or a RAG query.",
      },
    ],
  },
  {
    title: "Run it your way",
    text: "One process, configured by command-line flags.",
    more: { label: "Self-hosted authentication", href: "/self-hosted-authentication" },
    features: [
      {
        name: "Deploy anywhere",
        text: "Docker, Kubernetes with Helm, a plain binary, or one-click on Railway, Render, Heroku and Koyeb.",
      },
      {
        name: "Webhooks and email templates",
        text: "React to sign-ups, logins and access changes, and send emails in your own words.",
      },
      {
        name: "Metrics and health checks",
        text: "Prometheus metrics on their own listener, with liveness and readiness endpoints.",
        refs: [{ label: "Prometheus", href: REFS.prometheus }],
      },
      {
        name: "Hardened defaults",
        text: "Rate limiting, brute-force lockout, CSRF protection, security headers and an at-rest encryption key.",
      },
    ],
  },
];

export default function Features() {
  return (
    <Section
      id="features"
      title="Everything after the login form is included"
      lead="SSO, provisioning and fine-grained permissions are part of the open-source server. There is no enterprise edition to upgrade to."
    >
      <div className="divide-y-2 divide-slate-900 border-y-2 border-slate-900">
        {groups.map((g, i) => (
          <details key={g.title} open={i === 0} className="group">
            <summary className="grid cursor-pointer list-none grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-1 py-6 lg:grid-cols-[1fr_1.4fr_auto] [&::-webkit-details-marker]:hidden">
              <h3 className="text-2xl font-semibold tracking-[-0.02em] text-slate-900 sm:text-[32px]">{g.title}</h3>
              <span
                aria-hidden
                className="text-3xl font-normal leading-none text-slate-900 transition-transform group-open:rotate-45 lg:order-last"
              >
                +
              </span>
              <p className="col-span-2 leading-relaxed text-slate-600 lg:col-span-1">{g.text}</p>
            </summary>
            <dl className="grid gap-x-8 gap-y-8 pb-8 pt-2 sm:grid-cols-2 lg:grid-cols-4">
              {g.features.map((f) => (
                <div key={f.name}>
                  <dt className="font-semibold text-slate-900">{f.name}</dt>
                  <dd className="mt-1.5 leading-relaxed text-slate-600">
                    {f.text}
                    {f.refs && (
                      <span className="mt-1.5 flex flex-wrap gap-x-4 text-sm">
                        {f.refs.map((r) => (
                          <ExtLink
                            key={r.href}
                            href={r.href}
                            className="py-1 text-slate-600 underline decoration-slate-300 underline-offset-4 hover:text-blue-600"
                          >
                            {r.label}
                          </ExtLink>
                        ))}
                      </span>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
            <Link href={g.more.href} className="mb-8 inline-block py-1 font-semibold text-blue-600 underline-offset-4 hover:underline">
              More on {g.more.label}
            </Link>
          </details>
        ))}
      </div>
    </Section>
  );
}
