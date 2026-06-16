# ping-passkeys-poc

A proof-of-concept that evaluates the **authentication experience** of using
**PingOne cloud** as the identity manager for **OIDC + passwordless passkeys**
from a **React + Vite single-page app (SPA)**.

In this POC, PingOne is **both** the OIDC OpenID Provider (OP) **and** the
native FIDO2 / passkey service. The only component that runs locally is the SPA
(`http://localhost:5173`). The WebAuthn / passkey ceremony itself runs on
PingOne's hosted sign-on UI via a redirect flow, so the SPA is a plain OIDC
**public client** using **Authorization Code + PKCE** — it never calls the
WebAuthn browser APIs directly.

## Goal

Assess how good (or how rough) the end-to-end passkey login experience is when
the identity layer is fully delegated to Ping's cloud:

- Passwordless passkey login with a platform authenticator (Touch ID / Windows Hello).
- Cross-device passkeys (QR code + phone).
- Passkey registration on first sign-in.
- Graceful fallback (password / OTP) when no passkey exists.
- SPA token lifecycle (silent renew) and RP-initiated logout.

See [`docs/findings.md`](docs/findings.md) for the evaluation template used to
capture results.

## Architecture

```
                 Browser (user device)
  +-------------------------------------------------+
  |  React + Vite SPA   http://localhost:5173       |
  |  - oidc-client-ts / react-oidc-context          |
  |  - Public OIDC client (Authorization Code+PKCE) |
  |  - No client secret; no direct WebAuthn calls   |
  +-------------------------------------------------+
        |   ^                                  ^
        |   |  (1) redirect to /authorize      |  (3) redirect back to
        |   |      with PKCE challenge          |      /callback with code
        v   |                                  |
  +-------------------------------------------------+
  |             PingOne cloud (tenant)              |
  |  Issuer:                                        |
  |   https://auth.pingone.{com|eu|ca|asia}/        |
  |        {environmentId}/as                       |
  |                                                 |
  |  +-------------------+  +--------------------+   |
  |  |  PingOne SSO      |  |  PingOne MFA       |   |
  |  |  - OIDC OP        |  |  - FIDO2 passkey   |   |
  |  |  - /authorize     |  |    policy          |   |
  |  |  - /token (PKCE)  |  |  - Discoverable    |   |
  |  |  - /userinfo      |  |    credentials     |   |
  |  |  - JWKS           |  |                    |   |
  |  +-------------------+  +--------------------+   |
  |                                                 |
  |  Passwordless sign-on policy (hosted UI):       |
  |   identifier-first -> FIDO2 passkey             |
  |   -> password / OTP fallback                    |
  |   (2) WebAuthn ceremony runs HERE               |
  +-------------------------------------------------+
```

The `{com|eu|ca|asia}` host segment is determined by the **region / data
residency** of your PingOne environment (NA = `.com`, EU = `.eu`,
CA = `.ca`, APAC = `.asia`).

## Repository layout

```
.
├── README.md            # this file
├── docs/
│   ├── ONBOARDING.md     # create the Ping account + enable services (do this first)
│   ├── SETUP.md          # PingOne console config + run the app
│   └── findings.md       # evaluation template for test scenarios
└── app/                  # React + Vite SPA (the only local component)
    ├── .env.example      # copy to .env and fill in PingOne values
    ├── index.html
    ├── package.json
    ├── tsconfig.json
    ├── vite.config.ts
    └── src/
        ├── main.tsx
        ├── App.tsx
        ├── auth/         # oidc-client-ts / react-oidc-context config
        └── routes/       # protected route + callback handling
```

## Quickstart

1. **Onboard with Ping** — create the account and enable services:
   [`docs/ONBOARDING.md`](docs/ONBOARDING.md).
2. **Configure PingOne and the app** — register the OIDC SPA, set up the FIDO2
   and passwordless policies, create a test user, and wire up the SPA:
   [`docs/SETUP.md`](docs/SETUP.md).
3. **Run the SPA:**

   ```bash
   cd app
   npm install
   npm run dev
   ```

   Then open <http://localhost:5173>.

## Design decision: why pure PingOne cloud (not a local Ping suite)

A natural first instinct for a POC is to run a "Ping suite" entirely locally
(for example **PingFederate** in Docker) so nothing depends on the internet.
That does **not** work for passkeys:

- PingFederate can act as a local OIDC provider, but it does **not** ship a
  self-contained FIDO2 / WebAuthn registration and authentication service.
- Ping's FIDO2 / passkey capability is delivered through **PingID / PingOne MFA**,
  which is a **cloud** service. There is no fully-offline Ping component that
  performs the WebAuthn ceremony and stores discoverable credentials.

Because the whole point of this POC is to evaluate the **passkey** experience,
we therefore use **pure PingOne cloud** as both the OIDC OP and the FIDO2
service. The only thing running locally is the SPA, which keeps the moving
parts minimal and the evaluation focused on the hosted passkey UX.
