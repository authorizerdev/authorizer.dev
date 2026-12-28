import type { LandingContent } from "../components/LandingPage";
import { DOCKER_QUICKSTART } from "./snippets";

// Landing-page copy for the solution pages. Every claim here must match the
// docs (docs.authorizer.dev) or the server's behaviour; link the doc page that
// backs it. Written answer-first so each paragraph can be quoted on its own.

const DOCS = "https://docs.authorizer.dev";

export const AI_AGENTS: LandingContent = {
  path: "/ai-agents",
  title: "Auth for AI Agents: Delegation, Approval, Audit | Authorizer",
  description:
    "Let AI agents act for users with short-lived RFC 8693 tokens, permission checks on both the agent and the user, expiring grants and audit logs. Open source.",
  eyebrow: "AI agents",
  h1: "Authentication and authorization for AI agents",
  crumb: "AI agents",
  lead: "Authorizer lets an AI agent act on a user's behalf without everything the user can do. The agent exchanges the user's token for one that lasts five minutes, permission checks need both the agent and the user to be allowed, and each exchange is recorded in the audit log.",
  ctas: [
    { label: "Read the agent docs", href: `${DOCS}/enterprise/agent-identity` },
    { label: "Human approval (CIBA)", href: `${DOCS}/enterprise/ciba` },
    { label: "Token exchange guide", href: `${DOCS}/enterprise/token-exchange` },
  ],
  sections: [
    {
      heading: "How an agent acts for a user",
      body: [
        "An agent is a service account in Authorizer's client registry. It authenticates with its own credentials (a client secret, or a workload identity token such as a Kubernetes or SPIFFE JWT) and exchanges the user's access token for a delegated token using RFC 8693 token exchange.",
        "The delegated token names both identities: `sub` is the user and `act.sub` is the agent. It lives five minutes, has no refresh token, is bound to exactly one resource (RFC 8707), and its scopes are the intersection of the user's scopes, the agent's allowed scopes and what was requested.",
      ],
    },
    {
      heading: "Permissions: the agent and the user must both be allowed",
      body: [
        "When the authorization model declares `type agent`, a check made with a delegated token passes only if the agent and the user each hold the permission. An agent with a broad grant can't reach a document its user can't see, and an agent with no grant can do nothing, whatever the user's access.",
      ],
      bullets: [
        "Time-limited agent grants: a tuple can carry a condition such as `non_expired_grant`, and the server's own clock decides when it expires.",
        "Task-scoped grants: grant a task once, assign agents to it, and delete one tuple to end the task for every agent.",
        "A delegated token can't send condition context or contextual tuples, so an agent can't extend its own window or assert access it wasn't given.",
      ],
    },
    {
      heading: "Revocation and audit",
      body: [
        "Every exchange checks that the user's originating session is still live, so signing the user out stops the agent from minting new tokens. Delegation chains are capped at four hops, and audit logs record the acting agent and the user it acted for.",
      ],
    },
    {
      heading: "Ask a person before a sensitive action",
      body: [
        "Some actions shouldn't ride on a grant made in advance: sending a payment, deleting a repository, emailing a customer. With OpenID CIBA (available as a beta from Authorizer 2.5.0, off by default) an agent describes the action, and the user approves or denies it on Authorizer's own page.",
        "After approval the agent gets a token that works at one API for five minutes and states what was approved. No client can approve on the user's behalf, including the agent's own interface.",
      ],
    },
    {
      heading: "Run it locally",
      body: ["Start a server with Docker, then follow the token exchange guide to register an agent."],
      code: DOCKER_QUICKSTART,
    },
  ],
  faq: [
    {
      question: "Can an AI agent get a token that never expires?",
      answer:
        "No. Delegated tokens last five minutes and cannot be refreshed. The agent needs a valid user access token and a live user session to mint a new one, and its permissions can additionally be time-limited with conditional grants.",
    },
    {
      question: "What stops a prompt-injected agent from accessing more data?",
      answer:
        "Each check requires both the agent and the user to hold the permission, the subject is pinned server-side, and delegated tokens can't send contextual tuples or condition context. The agent can only use access it was explicitly granted.",
    },
    {
      question: "Is this a hosted service?",
      answer:
        "No. Authorizer is open source (Apache-2.0) and self-hosted; users, agents and permissions live in your own database.",
    },
  ],
};

export const MCP_AUTH: LandingContent = {
  path: "/mcp-auth",
  title: "MCP Authentication with OAuth 2.1 | Authorizer",
  description:
    "Secure Model Context Protocol servers with OAuth 2.1: protected resource metadata, audience-bound tokens, client metadata and a built-in MCP server.",
  eyebrow: "Model Context Protocol",
  h1: "Authentication for MCP servers and MCP clients",
  crumb: "MCP auth",
  lead: "Authorizer is an OAuth 2.1 authorization server for the Model Context Protocol. It can protect your own MCP server, and it has one built in that lets MCP clients such as Claude Code ask who the user is and what they may do.",
  ctas: [
    { label: "MCP server docs", href: `${DOCS}/core/mcp` },
    { label: "with-mcp example", href: "https://github.com/authorizerdev/examples/tree/main/with-mcp" },
  ],
  sections: [
    {
      heading: "Protect your own MCP server",
      body: [
        "Your MCP server publishes RFC 9728 protected resource metadata naming Authorizer as its authorization server, and answers unauthenticated calls with a 401 that points to it. Clients request a token with `resource` set to your server's URL (RFC 8707), so the token's audience is your server and it is useless anywhere else.",
        "Authorizer issues those tokens through authorization code with PKCE for a signed-in user, client credentials for a service account, or RFC 8693 token exchange for an agent acting for a user. Your server verifies them against Authorizer's JWKS.",
      ],
    },
    {
      heading: "Authorizer's built-in MCP server",
      body: [
        "Start the server with `--mcp-enabled` and it serves MCP over streamable HTTP at `<url>/mcp`, with the tools `meta`, `profile`, `check_permissions` and `list_permissions`. Only tokens whose audience is exactly `<url>/mcp` are accepted.",
        "MCP hosts discover everything from the 401: protected resource metadata, then authorization server metadata (RFC 8414 / OIDC discovery). Clients can register themselves behind a consent screen, with Client ID Metadata Documents (`--enable-client-id-metadata-document`, which Claude Code needs to sign in) or Dynamic Client Registration (`--enable-dynamic-client-registration`). Both are off by default.",
      ],
      code: `claude mcp add --transport http authorizer https://auth.example.com/mcp`,
    },
  ],
  faq: [
    {
      question: "Which OAuth specs does MCP authorization use?",
      answer:
        "OAuth 2.1 with PKCE, RFC 9728 protected resource metadata, RFC 8414 authorization server metadata and RFC 8707 resource indicators; clients register with Client ID Metadata Documents or RFC 7591 dynamic client registration. Authorizer supports all of them; the two registration methods are off until you turn them on.",
    },
    {
      question: "Why is my MCP call rejected with 401?",
      answer:
        "Most often the token's audience is wrong. Request the token with resource set to the MCP server's URL so its aud claim matches; a normal login token, whose audience is the client id, is rejected by design.",
    },
  ],
};

export const FGA: LandingContent = {
  path: "/fine-grained-authorization",
  title: "Fine-Grained Authorization with OpenFGA | Authorizer",
  description:
    "Fine-grained authorization with OpenFGA built into your auth server: relationship models, conditions, check and list APIs, and permission-aware RAG.",
  eyebrow: "Fine-grained authorization",
  h1: "Fine-grained authorization, built into your auth server",
  crumb: "Fine-grained authorization",
  lead: "Authorizer embeds OpenFGA, the open-source implementation of Google's Zanzibar model. You describe your domain as types and relations, grant access with relationship tuples, and ask Authorizer whether a user may act on an object, with the same server that signs them in.",
  ctas: [
    { label: "Authorization docs", href: `${DOCS}/core/authorization` },
    { label: "FGA cookbook", href: `${DOCS}/core/fga-guide` },
  ],
  sections: [
    {
      heading: "What you can model",
      bullets: [
        "Document sharing with owners, editors and viewers.",
        "Hierarchies: documents inherit access from folders, projects or organizations.",
        "Groups, roles as objects, public access and block lists.",
        "Conditions such as grants that expire, evaluated against the server's clock.",
      ],
    },
    {
      heading: "Ask the question from any client",
      body: [
        "`check_permissions` answers up to 100 relation/object checks in one call and `list_permissions` lists what a user can access. Both are available over GraphQL, REST and gRPC, in the Go, JavaScript and Python SDKs, and as MCP tools. The subject defaults to the caller's own token, so a user can't ask about someone else.",
      ],
      code: `query {
  check_permissions(params: {
    checks: [{ relation: "can_view", object: "document:q4-plan" }]
  }) { results { object allowed } }
}`,
    },
    {
      heading: "Permission-aware RAG",
      body: [
        "Before an AI assistant retrieves documents, ask Authorizer which documents the user may see and pass that list to the vector search as a filter. Forbidden documents are never retrieved or placed in the prompt, and revoking a tuple takes effect on the next question without re-indexing.",
      ],
    },
  ],
  faq: [
    {
      question: "Do I need to run OpenFGA separately?",
      answer:
        "No. OpenFGA runs inside the Authorizer binary and stores its data in your SQL database by default. If your main database is NoSQL, point it at a PostgreSQL, MySQL or SQLite store with `--fga-store`.",
    },
    {
      question: "How is this different from RBAC?",
      answer:
        "RBAC answers whether a user has a role. Fine-grained authorization answers whether a user may act on one specific object, based on relationships such as ownership, team membership or a parent folder. Authorizer supports both.",
    },
  ],
};

export const SELF_HOSTED: LandingContent = {
  path: "/self-hosted-authentication",
  title: "Self-Hosted Authentication Server, Open Source | Authorizer",
  description:
    "Run your own open-source authentication server: one Go binary or Docker image, 17 databases, OAuth2 and OIDC, no per-user fee. Start with one command.",
  eyebrow: "Self-hosted authentication",
  h1: "Self-hosted authentication on your own database",
  crumb: "Self-hosted authentication",
  lead: "Authorizer is an open-source (Apache-2.0) authentication server you run on your own infrastructure. It ships as one Go binary or Docker image, stores users in a database you already operate, and gives your apps standard OAuth2 and OpenID Connect sign-in.",
  ctas: [
    { label: "Start with Docker", href: `${DOCS}/getting-started` },
    { label: "Deployment guides", href: `${DOCS}/deployment` },
  ],
  sections: [
    {
      heading: "Start a server with one command",
      body: [
        "This runs Authorizer with SQLite on a named volume. Open `http://localhost:8080/app` for the login page and `http://localhost:8080/dashboard` for the admin dashboard. The secrets are placeholders for local use only.",
      ],
      code: DOCKER_QUICKSTART,
    },
    {
      heading: "What you need to run it in production",
      bullets: [
        "One of 17 databases, including PostgreSQL, MySQL, SQL Server, MongoDB and DynamoDB.",
        "A public HTTPS address, passed as `--url`. The server refuses to start without it.",
        "Redis (`--redis-url`) if you run more than one replica, so rate limits are shared. Without it, sessions live in the database and each replica counts limits on its own.",
        "An SMTP server for verification, magic link and password reset emails.",
        "Real secrets for `--client-secret`, `--admin-secret` and `--encryption-key`, and an RS256 or ES256 key pair so your APIs can verify tokens through JWKS.",
      ],
    },
    {
      heading: "Configuration you can review",
      body: [
        "Every setting is a command-line flag. The server reads no `.env` file or environment variables, and the dashboard can't change server configuration, so what is running is exactly what is in your deployment manifest.",
      ],
    },
    {
      heading: "Operating it",
      bullets: [
        "`/healthz` and `/readyz` for liveness and readiness probes.",
        "Prometheus metrics on a separate listener, kept off the public port by default.",
        "Structured audit logs with a retention period you choose.",
        "Per-IP rate limiting on by default.",
        "Signing-key rotation with a secondary key, so existing tokens keep working.",
      ],
    },
  ],
  faq: [
    {
      question: "Is Authorizer free to self-host?",
      answer:
        "Yes. The whole server is Apache-2.0, including SAML, SCIM and fine-grained authorization. You pay only for the infrastructure you run it on.",
    },
    {
      question: "Which database should I use?",
      answer:
        "Use the one your team already operates. PostgreSQL or MySQL is the simplest choice if you also want fine-grained authorization, because the embedded OpenFGA engine stores its data in the same SQL database. With a NoSQL database, OpenFGA needs a separate SQL store.",
    },
    {
      question: "Can I run Authorizer on Kubernetes?",
      answer:
        "Yes. There is a Helm chart and a plain-manifest guide. Set `--redis-url` when you run several replicas so they share rate limits.",
    },
    {
      question: "Do I have to build my own login page?",
      answer:
        "No. The server includes a login page at `/app` and React components. You can also build your own screens on the GraphQL, REST or gRPC API.",
    },
  ],
};

export const ENTERPRISE_SSO: LandingContent = {
  path: "/enterprise-sso",
  title: "Open-Source Enterprise SSO: SAML, OIDC, SCIM | Authorizer",
  description:
    "Add SAML 2.0 and OIDC single sign-on, SCIM 2.0 provisioning and domain-based routing per customer, in an open-source server with no per-connection fee.",
  eyebrow: "Enterprise SSO",
  h1: "Enterprise SSO for B2B apps, without a per-connection fee",
  crumb: "Enterprise SSO",
  lead: "Authorizer models each of your customers as an organization with its own SAML 2.0 or OpenID Connect connection, SCIM 2.0 endpoint and verified email domains. Your app integrates once; each customer connects their own identity provider.",
  ctas: [
    { label: "SSO guide", href: `${DOCS}/core/sso-guide` },
    { label: "SAML example app", href: "https://github.com/authorizerdev/examples/tree/main/with-org-saml" },
  ],
  sections: [
    {
      heading: "Single sign-on per organization",
      body: [
        "Give an organization a SAML connection (Okta, Microsoft Entra ID, ADFS) or an OpenID Connect connection. Authorizer validates the assertion or ID token, creates the user on first login, adds them to the organization, and issues a normal Authorizer session. Your app sees the same tokens whichever way someone signed in.",
        "Identities are keyed to the identity provider and its subject, never to an email address. If a new SSO login collides with an existing account's email, it is rejected instead of linked.",
      ],
    },
    {
      heading: "Send people to the right login page",
      body: [
        "Verify that an organization owns `acme.com` with a DNS TXT record, and a login for `jane@acme.com` can be routed to Acme's identity provider automatically. This is called home realm discovery. A verified domain only decides routing: it never grants membership.",
      ],
    },
    {
      heading: "Provision and offboard with SCIM 2.0",
      body: [
        "Each organization gets its own SCIM endpoint token for Okta, Microsoft Entra ID or OneLogin. When the directory deactivates someone, Authorizer revokes their sessions and refresh tokens immediately. Groups sync too, stored as relationships in the embedded OpenFGA engine.",
      ],
    },
    {
      heading: "Be the identity provider",
      body: [
        "Authorizer can also issue signed SAML assertions to apps such as Zendesk, Salesforce and Notion, so your users reach them with the Authorizer session they already have.",
      ],
    },
  ],
  faq: [
    {
      question: "Is SAML SSO included in the open-source version?",
      answer:
        "Yes. SAML 2.0 as Service Provider and Identity Provider, OIDC connections, SCIM 2.0 and organizations are all part of the Apache-2.0 server. There is no enterprise edition or per-connection charge.",
    },
    {
      question: "Can my customer's IT admin manage their own SSO connection?",
      answer:
        "Yes. A member with the `authorizer:org_admin` role can manage their organization's members, SSO connection, SCIM endpoint and domains, and nothing outside it. Creating and deleting organizations stays with the platform operator.",
    },
    {
      question: "What happens when an employee leaves the customer's company?",
      answer:
        "Their identity provider sends a SCIM deactivation. Authorizer marks the user as revoked and ends their sessions and refresh tokens straight away.",
    },
  ],
};

export const PASSKEYS_MFA: LandingContent = {
  path: "/passkeys-mfa",
  title: "Self-Hosted Passkeys and MFA, Open Source | Authorizer",
  description:
    "Add WebAuthn passkeys, authenticator apps, email codes and SMS codes to your app with an open-source auth server you host. MFA is offered by default.",
  eyebrow: "Passkeys and MFA",
  h1: "Passkeys and multi-factor authentication you host yourself",
  crumb: "Passkeys and MFA",
  lead: "Authorizer supports WebAuthn passkeys as a way to sign in and as a second factor, plus authenticator apps, email codes and SMS codes. The built-in login page and React components already include the screens.",
  ctas: [
    { label: "MFA and passkeys docs", href: `${DOCS}/core/security#multi-factor-authentication-mfa--passkeys` },
    { label: "React components", href: `${DOCS}/sdks/authorizer-react/components` },
  ],
  sections: [
    {
      heading: "Passkeys as the first factor",
      body: [
        "People can sign in with Touch ID, Face ID, Windows Hello or a hardware security key and never type a password. Passkey login needs no flag to turn on. A passkey also satisfies MFA by itself, because every WebAuthn login already checks a fingerprint, face or PIN on the device.",
      ],
    },
    {
      heading: "Second factors",
      bullets: [
        "TOTP codes from any authenticator app (RFC 6238), with recovery codes.",
        "Email codes, once SMTP is configured.",
        "SMS codes, once Twilio is configured.",
        "A passkey as the second step after a password.",
      ],
    },
    {
      heading: "Optional or required",
      body: [
        "By default, people are offered MFA the first time they sign in and may skip it. Start the server with `--enforce-mfa` to require it: no access token is issued until the user has enrolled a factor. Each method can be turned off with its own flag.",
      ],
    },
    {
      heading: "Lockout and recovery",
      body: [
        "Five wrong codes in 15 minutes block further attempts for that user, wherever they come from. If someone loses their only factor, an admin resets their MFA and they enrol again at the next login.",
      ],
    },
  ],
  faq: [
    {
      question: "Are passkeys free in Authorizer?",
      answer:
        "Yes. Passkeys and every MFA method are part of the open-source server. The only outside cost is your SMS provider if you send codes by text message.",
    },
    {
      question: "Can I use passkeys without passwords?",
      answer:
        "Yes. Passkeys work as a primary login method. `--disable-webauthn-mfa` turns them off only as a second factor and doesn't affect passkey login.",
    },
    {
      question: "Why does login return no access token after I upgrade to 2.4.0 or later?",
      answer:
        "MFA setup is offered by default since 2.4.0, so the response says `Proceed to mfa setup` until the user enrols a factor or skips. For scripted local tests, start the server with `--disable-mfa`.",
    },
  ],
};

export const M2M: LandingContent = {
  path: "/machine-to-machine",
  title: "Machine-to-Machine Auth, Workload Identity | Authorizer",
  description:
    "Authenticate services, CI jobs and agents with OAuth2 client credentials, or with Kubernetes and SPIFFE tokens so there is no secret to store. Open source.",
  eyebrow: "Machine-to-machine",
  h1: "Machine-to-machine authentication, with or without secrets",
  crumb: "Machine-to-machine",
  lead: "Register each backend service, CI job or agent as a service account with its own scopes. It gets a token with the OAuth2 client credentials grant, using either a client secret or a signed token its platform already gives it.",
  ctas: [
    { label: "Client registry docs", href: `${DOCS}/core/client-registry` },
    { label: "Workload identity docs", href: `${DOCS}/enterprise/workload-identity` },
  ],
  sections: [
    {
      heading: "Service accounts with a scope ceiling",
      body: [
        "A service account can only ask for scopes on its own allow-list, and a request for anything else fails with `invalid_scope`. Secrets are generated by the server, stored as a bcrypt hash and shown once. Disabling a client stops new tokens immediately.",
      ],
      code: `curl -X POST https://auth.example.com/oauth/token \\
  -u "$CLIENT_ID:$CLIENT_SECRET" \\
  -d grant_type=client_credentials \\
  -d scope=read:payments`,
    },
    {
      heading: "Workload identity: nothing to store or rotate",
      body: [
        "With RFC 7523 client assertions, a workload authenticates with a JWT it already holds: a Kubernetes ServiceAccount token, a cloud OIDC token or a SPIFFE JWT-SVID. You register the issuer once, bind it to a service account and list the exact subjects allowed to use it.",
        "EKS, GKE and AKS publish a public issuer, so they work directly. Clusters on the default private issuer need their public keys mirrored to a reachable URL. SPIFFE support follows a draft specification and is a preview.",
      ],
    },
    {
      heading: "Checks that fail closed",
      bullets: [
        "Only asymmetric signatures are accepted; `none` and HMAC are refused.",
        "The audience must match exactly, so a token minted for another service can't be replayed.",
        "An issuer with no allowed subjects authenticates nobody.",
        "Assertions are single-use.",
      ],
    },
  ],
  faq: [
    {
      question: "What is the difference between machine-to-machine and user authentication?",
      answer:
        "User authentication proves who a person is, usually in a browser. Machine-to-machine authentication proves which service is calling, with no person present, using the OAuth2 client credentials grant.",
    },
    {
      question: "Can a service act on behalf of a user?",
      answer:
        "Yes, with RFC 8693 token exchange. The service swaps the user's token and its own for a five-minute token that names both, limited to scopes they both have.",
    },
    {
      question: "How do I authenticate a Kubernetes pod without a secret?",
      answer:
        "Project a ServiceAccount token whose audience is your Authorizer URL, register the cluster as a trusted issuer, and send the token as `client_assertion` to `/oauth/token`.",
    },
  ],
};
