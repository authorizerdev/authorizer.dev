/**
 * Code shown on the site. Each integration snippet is the short form of the
 * matching quickstart on docs.authorizer.dev/getting-started/*; change both
 * together, and run them against a live server first.
 */

/**
 * Mirrors the README/docs quickstart. `--url` is required (the server refuses
 * to start without it). `--encryption-key` is separate from `--jwt-secret`
 * since 2.4.0. `--allowed-origins` lists the app's own address (3000 for Next.js,
 * 5173 for Vite); without it the browser login fails. No `-u root`: since v2.4.9 the image's non-root user owns
 * /authorizer/data, so the named volume is writable.
 */
export const DOCKER_QUICKSTART = `docker run -p 8080:8080 \\
  -v authorizer_data:/authorizer/data \\
  quay.io/authorizer/authorizer \\
  --database-type=sqlite \\
  --database-url=/authorizer/data/data.db \\
  --url=http://localhost:8080 \\
  --allowed-origins=http://localhost:8080,http://localhost:3000,http://localhost:5173 \\
  --client-id=123456 \\
  --client-secret=secret \\
  --admin-secret=admin \\
  --jwt-type=HS256 \\
  --jwt-secret=test \\
  --encryption-key=test-encryption-key`;

/**
 * Real output from Authorizer 2.5.4. The user's own token gets `true` for both;
 * the delegated token gets this. Setup: docs enterprise/agent-identity.
 */
export const AGENT_CHECK = `# Maya can open q4-plan and payroll.
# Her agent was only granted q4-plan.
curl $AUTHORIZER_URL/v1/check_permissions \\
  -H "Authorization: Bearer $AGENT_TOKEN" \\
  -H "Origin: $AUTHORIZER_URL" \\
  -H "Content-Type: application/json" \\
  -d '{"checks": [
    {"relation": "can_view", "object": "document:q4-plan"},
    {"relation": "can_view", "object": "document:payroll"}
  ]}'`;

export const AGENT_PROMPT =
  "Add login to my app with Authorizer. Start from https://docs.authorizer.dev/llms.txt";

/** From github.com/authorizerdev/skills. */
export const AGENT_QUICKSTART = `# In Claude Code
/plugin marketplace add authorizerdev/skills
/plugin install authorizer@authorizer-skills

# Then ask for what you want
Run Authorizer locally and add login
to my Next.js app.`;

export interface Snippet {
  id: string;
  label: string;
  file: string;
  /** One-line install command, when there is one. */
  install?: string;
  /** Link text; defaults to "Full <label> guide". */
  linkText?: string;
  code: string;
  href: string;
}

const START = "https://docs.authorizer.dev/getting-started";

export const INTEGRATIONS: Snippet[] = [
  {
    id: "react",
    label: "React",
    file: "App.jsx",
    install: "npm install @authorizerdev/authorizer-react",
    href: `${START}/react`,
    code: `import { AuthorizerProvider, Authorizer, useAuthorizer }
  from '@authorizerdev/authorizer-react';
import '@authorizerdev/authorizer-react/styles.css';

function Account() {
  const { user, loading, logout } = useAuthorizer();
  if (loading) return <p>Loading…</p>;
  if (!user) return <Authorizer />; // login, signup, social, MFA
  return <button onClick={logout}>Log out {user.email}</button>;
}

export default function App() {
  return (
    <AuthorizerProvider config={{
      authorizerURL: 'http://localhost:8080',
      redirectURL: window.location.origin,
      clientID: '123456',
    }}>
      <Account />
    </AuthorizerProvider>
  );
}`,
  },
  {
    id: "nextjs",
    label: "Next.js",
    file: "app/page.tsx",
    install: "npm install @authorizerdev/authorizer-react",
    href: `${START}/nextjs`,
    code: `'use client';
import { AuthorizerProvider, Authorizer, useAuthorizer }
  from '@authorizerdev/authorizer-react';
import '@authorizerdev/authorizer-react/styles.css';

function Account() {
  const { user, loading, logout } = useAuthorizer();
  if (loading) return <p>Loading…</p>;
  if (!user) return <Authorizer />; // login, signup, social, MFA
  return <button onClick={logout}>Log out {user.email}</button>;
}

export default function Page() {
  return (
    <AuthorizerProvider config={{
      authorizerURL: 'http://localhost:8080',
      redirectURL: typeof window === 'undefined' ? '' : window.location.origin,
      clientID: '123456',
    }}>
      <Account />
    </AuthorizerProvider>
  );
}`,
  },
  {
    id: "node",
    label: "Node.js",
    file: "auth.js",
    install: "npm install @authorizerdev/authorizer-js",
    href: `${START}/nodejs`,
    code: `import { Authorizer } from '@authorizerdev/authorizer-js';

const authorizerURL = 'http://localhost:8080';
const auth = new Authorizer({
  authorizerURL,
  redirectURL: authorizerURL,
  clientID: '123456',
  extraHeaders: { Origin: authorizerURL },
});

export async function requireAuth(req, res, next) {
  const token = (req.headers.authorization ?? '').split(' ')[1] ?? '';
  const { data, errors } = await auth.validateJWTToken({
    token_type: 'access_token', token,
  });
  if (errors.length || !data?.is_valid) return res.sendStatus(401);
  req.user = data.claims;
  next();
}`,
  },
  {
    id: "go",
    label: "Go",
    file: "main.go",
    install: "go get github.com/authorizerdev/authorizer-go/v2",
    href: `${START}/go`,
    code: `client, err := authorizer.NewAuthorizerClient(
	"123456", "http://localhost:8080", "", nil)
if err != nil {
	log.Fatal(err)
}

// in your middleware
res, err := client.ValidateJWTToken(&authorizer.ValidateJWTTokenRequest{
	TokenType: authorizer.TokenTypeAccessToken,
	Token:     token,
})
if err != nil || !res.IsValid { // fail closed
	http.Error(w, "unauthorized", http.StatusUnauthorized)
	return
}
next(w, r)`,
  },
  {
    id: "python",
    label: "Python",
    file: "main.py",
    install: "pip install authorizer-py fastapi uvicorn",
    href: `${START}/python`,
    code: `from authorizer import (
    AsyncAuthorizerClient, TokenType, ValidateJWTTokenRequest)
from fastapi import HTTPException

client = AsyncAuthorizerClient(
    client_id="123456", authorizer_url="http://localhost:8080")

async def current_user(token: str) -> dict:
    try:
        res = await client.validate_jwt_token(ValidateJWTTokenRequest(
            token=token, token_type=TokenType.ACCESS_TOKEN))
    except Exception:  # fail closed
        raise HTTPException(401, "unauthorized")
    if not res.is_valid:
        raise HTTPException(401, "unauthorized")
    return res.claims`,
  },
  {
    id: "claude-code",
    label: "Claude Code",
    file: "Skills for coding agents",
    href: "https://github.com/authorizerdev/skills",
    linkText: "Cursor, Codex and others",
    code: AGENT_QUICKSTART,
  },
];
