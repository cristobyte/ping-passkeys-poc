import { Navigate } from "react-router-dom";
import { useAuth } from "react-oidc-context";

/**
 * Rendered at /callback while react-oidc-context's <AuthProvider> processes the
 * redirect from PingOne (exchanging the authorization code for tokens). Once
 * the user is authenticated we hand off to /protected via React Router so the
 * router's location stays in sync. If processing fails, fall back to home.
 */
export default function Callback() {
  const auth = useAuth();

  if (auth.isAuthenticated) {
    return <Navigate to="/protected" replace />;
  }

  if (auth.error) {
    return <Navigate to="/" replace />;
  }

  return (
    <main>
      <p>Completing sign-in…</p>
    </main>
  );
}
