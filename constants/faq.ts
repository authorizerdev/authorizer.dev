/**
 * Single source of truth for FAQ content. Consumed by both the visible FAQ
 * section (components/Faq.tsx) and the FAQPage JSON-LD (components/SeoJsonLd.ts)
 * so the rendered answers and the structured data never drift. Google expects
 * schema FAQ text to match what's on the page.
 *
 * Answers are written answer-first and self-contained for AEO (featured snippets,
 * People Also Ask) and GEO (citation by AI answer engines). Competitor-free by
 * design: named comparisons live on dedicated /alternatives/* pages.
 */
export type FaqItem = {
  question: string;
  answer: string;
};

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "What is Authorizer?",
    answer:
      "Authorizer is an open-source (Apache-2.0) authentication and authorization server that you run yourself. It handles login (passwords, social accounts, magic links and passkeys), multi-factor authentication, SAML and OpenID Connect single sign-on, SCIM provisioning, permissions, and delegated access for AI agents. Users are stored in a database you control.",
  },
  {
    question: "How is Authorizer different from hosted authentication platforms?",
    answer:
      "A hosted platform runs identity on its own servers and usually charges by usage, such as active users or SSO connections. You run Authorizer yourself, on your own database, and pay only for the infrastructure. That suits teams that need control over where user data lives. A hosted platform suits teams that don't want to operate another service.",
  },
  {
    question: "Which databases does Authorizer support?",
    answer:
      "Authorizer supports 17 databases: PostgreSQL, MySQL, MariaDB, SQLite, libSQL (Turso), SQL Server, YugabyteDB, CockroachDB, PlanetScale, SereneDB, MongoDB, Cassandra, ScyllaDB, ArangoDB, Amazon DynamoDB, Couchbase and SurrealDB. Fine-grained authorization needs a SQL store, so with a NoSQL database you point it at a separate PostgreSQL, MySQL or SQLite one.",
  },
  {
    question: "How do I self-host an authentication server with Authorizer?",
    answer:
      "Run the Docker image quay.io/authorizer/authorizer with your database connection, your public URL, and your secrets passed as command-line flags. The login page is then at /app and the admin dashboard at /dashboard. For production, use a managed database, HTTPS, and Redis if you run more than one replica. There is also a Helm chart for Kubernetes and one-click templates for Railway, Render, Heroku, and Koyeb.",
  },
  {
    question: "Does Authorizer support SAML SSO and SCIM?",
    answer:
      "Yes, and both are part of the open-source server. Each organization can have its own SAML 2.0 or OpenID Connect connection to an identity provider such as Okta or Microsoft Entra ID, plus a SCIM 2.0 endpoint that creates, updates, and deactivates users. Authorizer can also act as a SAML identity provider for other apps.",
  },
  {
    question: "Does Authorizer support fine-grained authorization (FGA)?",
    answer:
      "Yes. Authorizer embeds OpenFGA, an open-source engine based on Google's Zanzibar design, in the same binary that handles login. You describe relationships between users, teams and resources, then call check_permissions to ask whether a user can view one file, or list_permissions to get every file they can view.",
  },
  {
    question: "Can an AI agent act on behalf of a user with Authorizer?",
    answer:
      "Yes. The agent exchanges the user's token and its own for a delegated token (OAuth 2.0 Token Exchange, RFC 8693) that lasts five minutes and names both of them. When it asks Authorizer for permission, the agent and the user must both be allowed, so an agent never gets more access than its user, and usually gets less. Each exchange is written to the audit log with the agent and the user.",
  },
  {
    question: "Can Authorizer secure AI assistants and RAG applications?",
    answer:
      "Yes. Before you search, ask Authorizer which documents the current user may see and pass that list to your vector search as a filter. Documents outside the list are never retrieved or placed in the prompt. When you revoke access, the next question reflects it, without re-indexing.",
  },
  {
    question: "Does Authorizer have an MCP (Model Context Protocol) server?",
    answer:
      "Yes. The Authorizer server has a built-in MCP endpoint: turn it on with --mcp-enabled and connect an MCP client that supports remote servers, such as Claude Code, to <your-url>/mcp. For Claude Code to sign in with OAuth, also set --enable-client-id-metadata-document. It exposes a curated, read-only subset of Authorizer's API as tools (profile, check_permissions and list_permissions), so an agent can ask \"is this user allowed to see this?\" before it retrieves or summarizes content. Every call is authenticated with the caller's own OAuth token, bound to that endpoint; operations that issue credentials or change data are not exposed, and the user's identity comes from the token, not from the model.",
  },
  {
    question: "What APIs and SDKs does Authorizer provide?",
    answer:
      "Authorizer has GraphQL, REST and gRPC APIs, and works with standard OAuth2 and OpenID Connect clients. There are SDKs for JavaScript/TypeScript, React, Go and Python. The Vue and Svelte SDKs are in beta, and Flutter is in progress.",
  },
  {
    question: "Can I use Authorizer in production?",
    answer:
      "Yes. For production, use a managed database, HTTPS, your own secrets and an RS256 or ES256 key pair, and add Redis if you run more than one replica. The server has health checks, Prometheus metrics, audit logs and rate limiting. The security hardening guide in the docs lists what to set.",
  },
  {
    question: "Is Authorizer free?",
    answer:
      "Yes. The whole server is Apache-2.0, including SAML, SCIM and fine-grained authorization, and there is no per-user fee. You pay for the infrastructure it runs on.",
  },
];
