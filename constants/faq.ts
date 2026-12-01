/**
 * Single source of truth for FAQ content. Consumed by both the visible FAQ
 * section (components/Faq.tsx) and the FAQPage JSON-LD (components/SeoJsonLd.tsx)
 * so the rendered answers and the structured data never drift—Google expects
 * schema FAQ text to match what's on the page.
 *
 * Answers are written answer-first and self-contained for AEO (featured snippets,
 * People Also Ask) and GEO (citation by AI answer engines). Competitor-free by
 * design—named comparisons live on dedicated /alternatives/* pages.
 */
export type FaqItem = {
  question: string;
  answer: string;
};

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "What is Authorizer?",
    answer:
      "Authorizer is an open-source (Apache-2.0) authentication and authorization server you deploy on your own infrastructure. It supports OAuth2 and OpenID Connect, social logins, magic links, email/password, WebAuthn passkeys, multi-factor authentication, SAML 2.0 and OIDC enterprise SSO, SCIM 2.0 provisioning, webhooks, role-based access control, and fine-grained authorization—while storing users in a database you control.",
  },
  {
    question: "How is Authorizer different from hosted authentication platforms?",
    answer:
      "Hosted authentication platforms run identity on their servers and bill per seat or connection as you scale. Authorizer is self-hosted and open source: you run the service, choose your own database backend, and keep every user record in your own storage. It's the better fit when data residency, customization, cost predictability, and ownership matter more than outsourced operations.",
  },
  {
    question: "Which databases does Authorizer support?",
    answer:
      "Authorizer supports 17 databases across SQL, NoSQL, and graph: PostgreSQL, MySQL, MariaDB, SQLite, libSQL (Turso), SQL Server, YugabyteDB, CockroachDB, PlanetScale, SereneDB, MongoDB, Cassandra, ScyllaDB, ArangoDB, AWS DynamoDB, Couchbase, and SurrealDB. Your users live in the database your application already uses.",
  },
  {
    question: "Does Authorizer support fine-grained authorization (FGA)?",
    answer:
      "Yes. Authorizer ships with an embedded OpenFGA engine—the open-source implementation of Google's Zanzibar relationship-based access control (ReBAC)—in the same Go binary that handles login. You model permissions as relationships between users, teams, and resources, then call check_permissions and list_permissions to enforce them. This goes beyond role-based access control (RBAC) to answer document-, object-, and record-level questions like \"can this user view this file?\" with no extra service to deploy.",
  },
  {
    question: "Can Authorizer secure AI assistants and RAG applications?",
    answer:
      "Yes. Because Authorizer combines authentication with an embedded fine-grained authorization engine, you can build permission-aware RAG: fetch the current user's allow-list with their own token, then pre-filter your vector search so the model only ever retrieves documents that user is allowed to see. Forbidden chunks are never scored or placed in the prompt, the pipeline fails closed if authorization is unavailable, and revoking access takes effect on the user's next question—no re-indexing. Everything runs self-hosted on your own hardware.",
  },
  {
    question: "Does Authorizer have an MCP (Model Context Protocol) server?",
    answer:
      "Yes. The Authorizer server has a built-in MCP endpoint: turn it on with --mcp-enabled and connect any MCP client that supports remote servers, such as Claude Code, to <your-url>/mcp. It exposes a curated, read-only subset of Authorizer's API as tools (profile, check_permissions and list_permissions), so an agent can ask \"is this user allowed to see this?\" before it retrieves or summarizes content. Every call is authenticated with the caller's own OAuth token, bound to that endpoint; credential-issuing and destructive operations are never exposed, and identity is pinned to the token's subject, so a model can never escalate beyond it.",
  },
  {
    question: "What APIs and SDKs does Authorizer provide?",
    answer:
      "Authorizer exposes GraphQL, REST, and gRPC APIs over standard OAuth2 and OpenID Connect flows. Official SDKs are available for Go, JavaScript/TypeScript, and React; the Python SDK is a pre-release, Vue and Svelte are in beta, and Flutter is in progress. The fine-grained authorization helpers (check_permissions and list_permissions) ship in the Go, JavaScript, and Python SDKs.",
  },
  {
    question: "Can I use Authorizer in production?",
    answer:
      "Yes. Authorizer is built for production with secure session handling over HTTP-only cookies, one-click deployment templates for Railway, Heroku, and Render, plus Docker and Kubernetes support, and SDKs for integration via standard OAuth2 and OpenID Connect flows.",
  },
  {
    question: "Is Authorizer free?",
    answer:
      "Authorizer is free and open source. There is no per-seat or per-user auth tax—you only pay for the infrastructure you run it on. You can self-host it on your own cloud, VPC, or a one-click platform deployment.",
  },
];
