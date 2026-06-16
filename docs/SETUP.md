# Setup: configure PingOne and run the app

Complete [`ONBOARDING.md`](ONBOARDING.md) first — you need a PingOne
environment with **PingOne SSO** and **PingOne MFA** enabled, plus your
**environment ID** and **region**.

> Console labels and navigation paths vary by PingOne release. Where wording may
> differ, this guide says "approximately" or gives the navigation **path**.

---

## Section 1 — Register the OIDC SPA application

1. In the PingOne admin console, go to **Applications → Applications**.
2. Click **+ Add Application** (approximately).
3. Give it a name (e.g. `Passkeys POC SPA`).
4. Choose application type **OIDC Web App? No** — select **Single-Page App
   (SPA)**. This pre-selects the SPA-appropriate defaults:
   - **Grant type:** Authorization Code.
   - **PKCE:** required, code challenge method **S256**.
   - **Token endpoint authentication method:** **None** (public client — there
     is **no client secret**).
5. Open the application's **Configuration** tab and set the redirect / sign-off
   URLs:
   - **Redirect URI (sign-on):** `http://localhost:5173/callback`
   - **Sign-off / post-logout redirect URL:** `http://localhost:5173`
     (the **bare origin, no trailing slash** — PingOne matches this string
     exactly, and the app sends `window.location.origin`, which has no slash).
6. Under **Resources / Scopes**, grant the OIDC scopes:
   - `openid`
   - `profile`
   - `email`
7. **Save**, then make sure the application is **enabled** (toggle at the top).
8. **Copy the Client ID** from the application's **Overview / Configuration**
   tab — you'll paste it into the app's `.env` in Section 5.

> The SPA derives `redirect_uri` and `post_logout_redirect_uri` from
> `window.location.origin` at runtime (see `app/src/auth/oidcConfig.ts`), so the
> values registered here just need to match the origin you run the app from
> (`http://localhost:5173`).

## Section 2 — Configure the FIDO2 / passkey policy

1. Go to **Authentication → FIDO → FIDO Policies**.
2. **+ Add Policy** (approximately) or edit the default FIDO policy.
3. Set **Discoverable Credentials = Required**.
   - This is what makes it a **true passkey** (a resident, discoverable
     credential usable for passwordless sign-in) rather than a second factor
     bound to a known username.
4. Set the **Relying Party (RP) name** — a human-friendly name shown by the
   authenticator's prompt (e.g. `Passkeys POC`).
5. Leave **user verification** at **Required / Preferred** so the platform
   authenticator asks for biometric / PIN.
6. **Save** and make this the **active / default** FIDO policy for the
   environment.

> The **RP ID** is derived from the domain serving PingOne's hosted sign-on
> page (the `auth.pingone.{region}` host), **not** from `localhost`. The passkey
> is bound to PingOne's domain, which is why cross-device and platform passkeys
> work even though the SPA runs on localhost.

## Section 3 — Build the passwordless sign-on policy

1. Go to **Authentication → Authentication Policies** (sometimes **Sign-On
   Policies**).
2. **+ Add Policy** (approximately) and create an **identifier-first**
   passwordless flow:
   1. **Step 1 — Identifier first:** prompt the user for their identifier
      (username / email) without a password.
   2. **Step 2 — FIDO2 / passkey:** present the FIDO2 step using the policy from
      Section 2 (Discoverable Credentials = Required) so the user authenticates
      with a passkey.
   3. **Fallback:** add a **password** and/or **OTP** (email/SMS) step that runs
      when the user has **no registered passkey**, so first-time users and users
      on devices without a passkey can still get in (and then enroll a passkey).
3. **Save** the policy.
4. **Attach the sign-on policy to the SPA application:** open the application
   from Section 1 → **Policies** (or **Authentication / Sign-On Policy**
   binding) → select this passwordless policy → **Save**.

> If you imported the Marketplace flows mentioned in `ONBOARDING.md`
> ("PingOne Passwordless Authentication (Passkey)" /
> "PingOne Passwordless Registration (Passkey)"), attach those instead of
> hand-building the steps above.

## Section 4 — Create a test user

1. Go to **Directory → Users**.
2. **+ Add User** (approximately).
3. Fill in **username**, **email**, and a temporary **password** (the password
   is the Section 3 fallback / first-login credential).
4. **Save**. You will register this user's passkey on first sign-in (Section 6).

## Section 5 — Configure and run the app

1. From the repo root, copy the env template into the app:

   ```bash
   cp app/.env.example app/.env
   ```

   > Both `.env` and `.env.local` are git-ignored in this repo, so either
   > filename keeps your values out of version control — this guide uses `.env`
   > throughout.

2. Edit the copied file and fill in the two values:

   ```dotenv
   # https://auth.pingone.{region}/{environmentId}/as
   VITE_PINGONE_ISSUER=https://auth.pingone.com/YOUR_ENVIRONMENT_ID/as

   # Client ID copied in Section 1
   VITE_PINGONE_CLIENT_ID=YOUR_CLIENT_ID
   ```

   - Replace `{region}` with your region host from onboarding
     (`com` / `eu` / `ca` / `asia`).
   - Replace `YOUR_ENVIRONMENT_ID` with the environment ID from onboarding.
   - The `redirect_uri` / `post_logout_redirect_uri` are **not** set here — the
     app derives them from the current origin at runtime.

3. Install and run:

   ```bash
   cd app
   npm install
   npm run dev
   ```

4. Open <http://localhost:5173>.

## Section 6 — Register and use a passkey

1. In the SPA, click **Sign in**. The browser redirects to PingOne's **hosted
   sign-on UI** (the WebAuthn ceremony happens there, not in the SPA).
2. Enter the test user's identifier (Section 4).
3. **First sign-in (no passkey yet):**
   - Authenticate with the **fallback** (password / OTP) from Section 3.
   - PingOne then **enrolls a passkey** — the platform prompts to create one
     with **Touch ID**, **Windows Hello**, or a **phone** (cross-device via QR).
4. **Subsequent sign-ins:** choose the passkey and authenticate
   **passwordlessly** with your platform authenticator — no password required.
5. After a successful sign-in, PingOne redirects back to
   `http://localhost:5173/callback`; the SPA exchanges the code (PKCE) for
   tokens and lands the user in the protected area.

When you're ready to evaluate the experience, record results in
[`findings.md`](findings.md).
