import { Link } from "react-router-dom";
import { useAuth } from "react-oidc-context";

export default function Home() {
  const auth = useAuth();

  return (
    <main>
      <h1>Ping Passkeys POC</h1>
      <p>
        A proof-of-concept for signing in with PingOne using OIDC and passkeys.
        The passkey ceremony happens on PingOne's hosted login page.
      </p>

      {auth.isAuthenticated ? (
        <p>
          You are signed in. <Link to="/protected">Go to the protected page →</Link>
        </p>
      ) : (
        <button type="button" onClick={() => void auth.signinRedirect()}>
          Sign in with Ping
        </button>
      )}
    </main>
  );
}
