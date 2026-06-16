import type { AuthProviderProps } from "react-oidc-context";
import type { User } from "oidc-client-ts";

/**
 * Configuration for react-oidc-context's <AuthProvider>.
 *
 * Uses the Authorization Code flow with PKCE (response_type "code"), which is
 * the recommended flow for SPAs. The actual passkey/WebAuthn ceremony is
 * performed on PingOne's hosted login page during signinRedirect — we never
 * touch the WebAuthn APIs directly here.
 *
 * redirect_uri / post_logout_redirect_uri are derived from the current origin
 * at runtime so the same build works across localhost and deployed environments
 * (each origin must still be registered in the PingOne application config).
 */
export const oidcConfig: AuthProviderProps = {
  authority: import.meta.env.VITE_PINGONE_ISSUER,
  client_id: import.meta.env.VITE_PINGONE_CLIENT_ID,
  redirect_uri: `${window.location.origin}/callback`,
  post_logout_redirect_uri: window.location.origin,
  response_type: "code",
  scope: "openid profile email",
  // Silent renew uses a refresh token (no hidden iframe), so it only works if
  // the PingOne application is configured to issue refresh tokens. Add the
  // "offline_access" scope above if you want long-lived refresh.
  automaticSilentRenew: true,
};

/**
 * Called by <AuthProvider> after a successful sign-in redirect has been
 * processed. We strip the OIDC query params (code, state, etc.) from the URL,
 * staying on the current path (/callback). Routing onward to /protected is
 * handled inside the Callback component via React Router's <Navigate>, because
 * a manual history.replaceState to a new path would not be observed by
 * BrowserRouter (it listens for popstate, not programmatic replaceState).
 */
export function onSigninCallback(_user: User | void): void {
  // Remove the ?code=...&state=... query string left behind by the IdP redirect.
  window.history.replaceState({}, document.title, window.location.pathname);
}
