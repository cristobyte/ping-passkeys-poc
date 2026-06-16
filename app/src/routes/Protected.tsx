import { useAuth } from "react-oidc-context";

export default function Protected() {
  const auth = useAuth();

  // Guarded by App's route, but keep a defensive fallback for clarity.
  if (!auth.isAuthenticated || !auth.user) {
    return (
      <main>
        <p>Not signed in.</p>
      </main>
    );
  }

  const { profile } = auth.user;
  const expiresAt = auth.user.expires_at
    ? new Date(auth.user.expires_at * 1000)
    : null;

  return (
    <main>
      <h1>Protected</h1>
      <p>You are signed in. The data below comes from your ID token.</p>

      <h2>ID token claims</h2>
      <pre>{JSON.stringify(profile, null, 2)}</pre>

      <h2>Access token</h2>
      <p>
        Expires at:{" "}
        {expiresAt ? expiresAt.toLocaleString() : "unknown"}
      </p>

      <button type="button" onClick={() => void auth.signoutRedirect()}>
        Sign out
      </button>
    </main>
  );
}
