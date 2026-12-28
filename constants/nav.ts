/** Solution pages, in the order they appear in the nav, footer and related links. */
export const SOLUTIONS = [
  { href: "/self-hosted-authentication", label: "Self-hosted authentication", blurb: "Your server, your database, your users" },
  { href: "/ai-agents", label: "AI agents", blurb: "Limited access on a user's behalf" },
  { href: "/mcp-auth", label: "MCP auth", blurb: "OAuth 2.1 for MCP servers and clients" },
  { href: "/passkeys-mfa", label: "Passkeys and MFA", blurb: "WebAuthn, TOTP, email and SMS codes" },
  { href: "/enterprise-sso", label: "Enterprise SSO", blurb: "SAML, OIDC and SCIM per organization" },
  { href: "/fine-grained-authorization", label: "Fine-grained authorization", blurb: "OpenFGA built into the server" },
  { href: "/machine-to-machine", label: "Machine-to-machine", blurb: "Service accounts and workload identity" },
] as const;
