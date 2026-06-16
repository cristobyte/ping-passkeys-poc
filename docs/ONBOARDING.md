# Onboarding: create a Ping account and enable services

This is the **prerequisite** for everything else. Before you can configure an
application or run the SPA, you need a PingOne tenant with the right services
enabled. Do this first, then continue to [`SETUP.md`](SETUP.md).

> Console labels and navigation move around between PingOne releases. Where the
> exact wording may differ, the text below says "approximately" or gives the
> navigation **path** rather than a pixel-perfect label.

---

## Step 1 — Start a PingOne (CIAM) trial and create an account

1. Go to Ping Identity's site and start a **free PingOne trial**
   (approximately <https://www.pingidentity.com/en/try-ping.html>).
2. Choose the **customer / CIAM** flavor — historically branded
   **"PingOne for Customers"** — because this POC is a customer-facing
   passkey experience. (The trial is typically time-limited, approximately
   **30 days**.)
3. Fill in your details and submit. Use a mailbox you control (for this POC:
   `cristobal.delano@gmail.com`).
4. **Verify your email** from the confirmation message Ping sends.
5. **Set your admin password** when prompted.

## Step 2 — Sign in to the PingOne admin console

1. Sign in to the PingOne **admin console** (approximately
   <https://console.pingone.com>) with the admin account from Step 1.
2. Note that a new tenant is typically **auto-provisioned** with a couple of
   environments already created for you — commonly a default **Administrators**
   environment and a **sample / sandbox** environment. You can use the sandbox
   to experiment, but for a clean POC it is cleaner to create a dedicated
   environment (Step 3).

## Step 3 — Create (or select) an environment for the POC

1. Open the environment switcher / **Environments** view
   (top-left environment picker, or **Environments** in the main navigation).
2. Choose **+ Add Environment** (approximately).
3. Select a **Customer / CIAM solution** template for the environment.
4. Choose a **region**. This matters: the region sets your **data residency**
   and therefore the host used in the OIDC issuer:

   | Region (approx.) | Issuer host           |
   | ---------------- | --------------------- |
   | North America    | `auth.pingone.com`    |
   | Europe           | `auth.pingone.eu`     |
   | Canada           | `auth.pingone.ca`     |
   | Asia-Pacific     | `auth.pingone.asia`   |

5. Name the environment (e.g. `passkeys-poc`) and finish creation.

## Step 4 — Add the required services to the environment

Within the POC environment, open **Manage Environment → Services** (sometimes
shown as **Environment → Services / Overview**). Make sure both of these are
**enabled / added**:

1. **PingOne SSO** — needed to register the **OIDC application** and act as the
   OpenID Provider (the SPA's authority).
2. **PingOne MFA** — needed for **FIDO2 / passkeys**. The passkey
   (WebAuthn) policy lives under MFA.

If a service is not listed as active, use **+ Add Service** (approximately) and
add it to the environment.

## Step 5 — Confirm FIDO is available

1. After **PingOne MFA** is added, navigate to **Authentication → FIDO**
   (the **FIDO** section only appears once MFA is present in the environment).
2. You should see **FIDO Policies** there. If you do, FIDO2 / passkeys are
   ready to configure in [`SETUP.md`](SETUP.md).

**Optional accelerator (Ping Marketplace).** Rather than hand-building the
flows, you can import prebuilt DaVinci / flow templates from the **Ping
Marketplace**, approximately named:

- **"PingOne Passwordless Authentication (Passkey)"**
- **"PingOne Passwordless Registration (Passkey)"**

These give you working passwordless login + passkey enrollment flows you can
attach to your application. They are optional — the manual policy setup in
`SETUP.md` covers the same ground.

## Step 6 — Record the values you'll need later

Write these down now; you'll paste them into the app config in `SETUP.md`:

- **Environment ID** — a GUID. Found at **Environment → Properties / Overview**
  (and visible in many console URLs). This becomes `{environmentId}` in the
  issuer URL.
- **Region / issuer host** — one of `auth.pingone.{com|eu|ca|asia}` from Step 3.

Your OIDC **issuer** will be:

```
https://auth.pingone.{region}/{environmentId}/as
```

(The **Client ID** is created in `SETUP.md` when you register the application.)

---

**Next:** [`docs/SETUP.md`](SETUP.md)
