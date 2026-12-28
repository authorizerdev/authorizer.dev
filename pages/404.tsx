import Link from "next/link";
import Layout from "../components/Layout";
import { BUTTON, CONTAINER } from "../components/ui";
import { REFS } from "../constants/links";

export default function NotFound() {
  return (
    <Layout title="Page not found | Authorizer" noindex>
      <div className={`${CONTAINER} py-32`}>
        <h1 className="text-4xl font-semibold tracking-[-0.02em]">We can&apos;t find that page</h1>
        <p className="mt-4 max-w-xl text-lg text-slate-600">
          The link may be old. The docs have a search box, or you can start again from the homepage.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={REFS.docs} className={BUTTON.primary}>Search the docs</a>
          <Link href="/" className={BUTTON.secondary}>Go to the homepage</Link>
        </div>
      </div>
    </Layout>
  );
}
