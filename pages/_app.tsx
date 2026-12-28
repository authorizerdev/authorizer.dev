import type { AppProps } from "next/app";
import { useEffect } from "react";
import { useRouter } from "next/router";

import { pageview } from "../utils/ga";
import "../styles/globals.css";

export default function MyApp({ Component, pageProps }: AppProps) {
  const router = useRouter();

  useEffect(() => {
    router.events.on("routeChangeComplete", pageview);
    return () => router.events.off("routeChangeComplete", pageview);
  }, [router.events]);

  return <Component {...pageProps} />;
}
