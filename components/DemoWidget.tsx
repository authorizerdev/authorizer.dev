import { useEffect } from "react";
import { Authorizer, AuthorizerProvider, useAuthorizer } from "@authorizerdev/authorizer-react";
import "@authorizerdev/authorizer-react/styles.css";
import { AUTHORIZER_CONFIG } from "../constants/authorizer";

function Demo({ onReady }: { onReady: () => void }) {
  const { user, logout, loading } = useAuthorizer();
  useEffect(() => {
    if (!loading) onReady();
  }, [loading, onReady]);

  if (loading) return <p className="text-sm text-slate-500">Loading the demo…</p>;
  if (user) {
    return (
      <div className="text-center">
        <p className="text-sm text-slate-500">Signed in as</p>
        <p className="mt-1 font-semibold text-slate-900">{user.email}</p>
        <button type="button" onClick={logout} className="mt-5 text-sm font-semibold text-blue-600 hover:underline">
          Log out
        </button>
      </div>
    );
  }
  return (
    <div className="authorizer-demo max-w-xs">
      <Authorizer />
    </div>
  );
}

/** Loaded on demand (see Integrate.tsx): the SDK is not in the page's first load. */
export default function DemoWidget({ onReady }: { onReady: () => void }) {
  return (
    <AuthorizerProvider config={AUTHORIZER_CONFIG}>
      <Demo onReady={onReady} />
    </AuthorizerProvider>
  );
}
