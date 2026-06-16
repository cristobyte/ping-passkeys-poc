import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Dev server runs on http://localhost:5173 to match the redirect URI registered
// in PingOne. The SPA itself never calls WebAuthn — the passkey ceremony runs on
// PingOne's HTTPS hosted login UI, so the app needs no HTTPS/secure context here.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    strictPort: true,
  },
});
