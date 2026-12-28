import type { SiteStats } from "../lib/stats";
import { DEFAULT_DESCRIPTION, META_DESCRIPTION, SITE_NAME, SITE_URL } from "../constants/site";
import { REFS } from "../constants/links";
import { FAQ_ITEMS } from "../constants/faq";
import { faqJsonLd } from "./ui";

const ORG = { "@id": `${SITE_URL}/#organization` };

/** Homepage structured data. Only state what the page or a linked source shows. */
export function homeJsonLd(stats: SiteStats): Record<string, unknown>[] {
  return [
    {
      "@type": "Organization",
      ...ORG,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/images/favicon_io/android-chrome-512x512.png`,
      description: META_DESCRIPTION,
      founder: { "@type": "Person", name: "Lakhan Samani" },
      sameAs: [
        REFS.github,
        REFS.discord,
        REFS.npm,
        "https://pypi.org/project/authorizer-py/",
        REFS.quay,
        REFS.dockerHub,
        "https://www.producthunt.com/posts/authorizer",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      description: META_DESCRIPTION,
      inLanguage: "en",
      publisher: ORG,
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${SITE_URL}/#software`,
      name: SITE_NAME,
      applicationCategory: "SecurityApplication",
      operatingSystem: "Linux, Docker, Kubernetes",
      softwareVersion: stats.version,
      url: `${SITE_URL}/`,
      downloadUrl: REFS.quay,
      releaseNotes: REFS.changelog,
      softwareHelp: { "@type": "CreativeWork", url: REFS.docs },
      description: DEFAULT_DESCRIPTION,
      license: REFS.apache2,
      isAccessibleForFree: true,
      publisher: ORG,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      featureList: [
        "OAuth2 and OpenID Connect provider",
        "Social login, email/password and magic link",
        "WebAuthn passkeys",
        "Multi-factor authentication with TOTP, email OTP and SMS OTP",
        "SAML 2.0 as Service Provider and Identity Provider",
        "OIDC single sign-on per organization",
        "SCIM 2.0 user and group provisioning",
        "Organizations, multi-tenancy and home realm discovery",
        "Machine-to-machine auth and workload identity (RFC 7523)",
        "Agent delegation with RFC 8693 token exchange",
        "Role-based access control",
        "Fine-grained authorization with embedded OpenFGA",
        "Built-in Model Context Protocol (MCP) server",
        "GraphQL, REST and gRPC APIs",
        "17 SQL, NoSQL and graph database backends",
        "Prometheus metrics, audit logs and rate limiting",
      ],
    },
    {
      "@type": "SoftwareSourceCode",
      name: SITE_NAME,
      codeRepository: REFS.github,
      programmingLanguage: "Go",
      license: REFS.apache2,
      targetProduct: { "@id": `${SITE_URL}/#software` },
    },
    faqJsonLd(FAQ_ITEMS),
  ];
}
