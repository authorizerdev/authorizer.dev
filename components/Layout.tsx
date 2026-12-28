import Head from "next/head";
import { Schibsted_Grotesk, JetBrains_Mono, Major_Mono_Display } from "next/font/google";
import Nav from "./Nav";
import Footer from "./Footer";
import { HOME_TITLE, META_DESCRIPTION, SITE_NAME, SITE_URL } from "../constants/site";

const sans = Schibsted_Grotesk({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });
const wordmark = Major_Mono_Display({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-wordmark",
  display: "swap",
});

interface LayoutProps {
  children: React.ReactNode;
  /** Page title; defaults to the homepage title. */
  title?: string;
  /** Meta description (~155 chars); defaults to the homepage description. */
  description?: string;
  /** Path of this page ("/ai-agents"); drives canonical, og:url and og:image. */
  path?: string;
  /** JSON-LD nodes for this page. */
  jsonLd?: Record<string, unknown>[];
  /** Error pages: keep out of the index and drop the canonical. */
  noindex?: boolean;
}

export default function Layout({
  children,
  title = HOME_TITLE,
  description = META_DESCRIPTION,
  path = "/",
  jsonLd,
  noindex = false,
}: LayoutProps) {
  const canonicalUrl = `${SITE_URL}${path}`;
  const ogImage = `${SITE_URL}/api/og?path=${encodeURIComponent(path)}`;

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#ffffff" />
        {noindex ? (
          <meta name="robots" content="noindex" />
        ) : (
          <>
            <meta
              name="robots"
              content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
            />
            <link rel="canonical" href={canonicalUrl} />
          </>
        )}

        <meta property="og:site_name" content={SITE_NAME} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:image" content={ogImage} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:type" content="image/png" />
        <meta property="og:image:alt" content={title} />
        <meta property="og:locale" content="en_US" />
        <meta name="twitter:card" content="summary_large_image" />

        <link rel="apple-touch-icon" sizes="180x180" href="/images/favicon_io/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/images/favicon_io/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/images/favicon_io/favicon-16x16.png" />
        <link rel="icon" type="image/png" sizes="192x192" href="/images/favicon_io/android-chrome-192x192.png" />
        {jsonLd && (
          <script
            type="application/ld+json"
            // eslint-disable-next-line react/no-danger
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({ "@context": "https://schema.org", "@graph": jsonLd }).replace(
                /</g,
                "\\u003c"
              ),
            }}
          />
        )}
      </Head>
      <div className={`${sans.variable} ${mono.variable} ${wordmark.variable} min-h-screen font-sans text-slate-900`}>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:font-semibold"
        >
          Skip to content
        </a>
        <Nav />
        <main id="main">{children}</main>
        <Footer />
      </div>
    </>
  );
}
