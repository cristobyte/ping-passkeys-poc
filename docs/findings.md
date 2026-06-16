# Findings: passkey authentication evaluation

Use this template to capture the authentication **experience** of PingOne cloud
as the OIDC OP + FIDO2 passkey service for the React + Vite SPA.

For each scenario, fill in the fields and check the boxes. Keep notes concrete
(what you clicked, what the prompt said, how long it took, anything confusing).

**Test context**

- Date: `__________`
- Tester: `__________`
- Browser + version: `__________`
- OS / platform authenticator (Touch ID / Windows Hello / Android / iOS): `__________`
- PingOne region / environment ID: `__________`
- App commit / version: `__________`

Legend for **Result**: ✅ Pass · ⚠️ Pass with friction · ❌ Fail · ⬜ Not tested

---

## 1. Passwordless passkey login (platform authenticator)

Sign in using an already-registered passkey on the local device
(Touch ID / Windows Hello), with **no password**.

- [ ] Hosted sign-on UI offered the passkey as the primary option
- [ ] Platform authenticator prompt appeared (biometric / PIN)
- [ ] No password was requested
- [ ] Returned to the SPA authenticated

**Result:** `⬜`
**Time to sign in (s):** `______`
**Friction:** `__________`
**Notes:** `__________`

## 2. Cross-device passkey (QR + phone)

Sign in on the desktop using a passkey stored on a **phone**, via the QR-code /
hybrid (CTAP) flow.

- [ ] QR code / "use a phone" option was offered
- [ ] Phone scanned the QR and prompted for biometric
- [ ] Proximity / Bluetooth step completed
- [ ] Returned to the SPA authenticated

**Result:** `⬜`
**Time to sign in (s):** `______`
**Friction:** `__________`
**Notes:** `__________`

## 3. Passkey registration on first sign-in

A user with **no passkey** signs in (via fallback) and is prompted to **enroll**
a passkey.

- [ ] Fallback auth (password/OTP) succeeded
- [ ] Enrollment was offered automatically after first sign-in
- [ ] Passkey was created on the chosen authenticator
- [ ] Enrollment could be skipped / deferred (note behavior)
- [ ] New passkey worked on the next login

**Result:** `⬜`
**Friction:** `__________`
**Notes:** `__________`

## 4. Fallback (password / OTP) when no passkey exists

Confirm a user without a passkey (or on an unsupported device/browser) can still
authenticate.

- [ ] Password step was offered
- [ ] OTP (email/SMS) step worked (if configured)
- [ ] Flow degraded gracefully on a browser without WebAuthn
- [ ] User was nudged toward passkey enrollment afterward

**Result:** `⬜`
**Friction:** `__________`
**Notes:** `__________`

## 5. SPA token refresh (silent renew) + RP-initiated logout

Validate the OIDC token lifecycle in the SPA (oidc-client-ts /
react-oidc-context with `automaticSilentRenew`).

- [ ] Access token silently renewed before expiry (no visible redirect/prompt)
- [ ] Session persisted across a page reload
- [ ] RP-initiated logout cleared the SPA session
- [ ] Post-logout redirect returned to `http://localhost:5173`
- [ ] After logout, protected route required re-authentication

**Result:** `⬜`
**Friction:** `__________`
**Notes:** `__________`

---

## Overall assessment

**Summary of the passkey experience:**

`__________`

**Top friction points (ranked):**

1. `__________`
2. `__________`
3. `__________`

**What worked well:**

`__________`

**Blockers / open questions:**

`__________`

**Recommendation** (would you adopt PingOne cloud for OIDC + passkeys?):

- [ ] Yes — adopt
- [ ] Yes — with caveats
- [ ] No — not yet
- [ ] Needs further evaluation

**Rationale:** `__________`
