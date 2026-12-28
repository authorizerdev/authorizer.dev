/** Canonical site origin for SEO, Open Graph, and JSON-LD (no trailing slash). */
export const SITE_URL =
  (process.env.NEXT_PUBLIC_SITE_URL || "https://authorizer.dev").replace(
    /\/$/,
    ""
  );

export const SITE_NAME = "Authorizer";

/** Homepage <title>, ≤ 60 chars so search results don't cut it off. */
export const HOME_TITLE = "Authorizer: Open-Source, Self-Hosted Auth Server";

/** ~155 chars for meta description snippets */
export const META_DESCRIPTION =
  "Open-source, self-hosted auth for users and AI agents: login, passkeys, MFA, SAML SSO, SCIM, OpenFGA permissions and MCP, on your own database.";

export const DEFAULT_DESCRIPTION =
  "Authorizer is an open-source (Apache-2.0) authentication and authorization server you host yourself. It provides OAuth2 and OpenID Connect, SAML 2.0 enterprise SSO, SCIM 2.0 provisioning, passkeys, MFA, organizations, machine-to-machine auth, fine-grained authorization with embedded OpenFGA, and delegated access for AI agents, over GraphQL, REST, gRPC and MCP. Users stay in your own database, and there is no per-user fee.";
