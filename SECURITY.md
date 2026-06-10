# Security Policy

This project is currently a static Vite/React single-page app. It has no backend, accounts, passwords, cookies, database, file uploads, API endpoints, admin area, or server-side rendering. The controls below are applied where they match the current app, and backend-only controls are required gates for any future backend work.

## 1. HTTPS and Transport Security

- Production deployments must serve the app only over HTTPS and redirect HTTP to HTTPS.
- `public/_headers` intentionally does not enable HSTS by default. Enable `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload` only after HTTPS works on the real custom domain and every intended subdomain.
- `deployment/nginx-security.conf` is the self-hosted template for HTTP-to-HTTPS redirects, TLS 1.2/1.3 only, ECDHE forward secrecy ciphers, disabled directory listing, and hidden Nginx version tokens.
- Static edge hosts must remove or suppress version-disclosure headers where the platform allows it.
- This app does not set cookies. If cookies are added, they must be `Secure`, `HttpOnly`, and `SameSite=Strict` unless a documented flow requires `Lax`.

## 2. Security Headers

- `docs/security-headers.md` is the central hosting-agnostic reference for production security headers and custom-domain rollout.
- `public/_headers` applies the production headers on every route for static hosts that support this file, including Netlify and Cloudflare Pages.
- `vite.config.ts` applies equivalent headers during `vite preview` for local production checks.
- Headers include strict CSP with `frame-ancestors 'none'`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, restrictive `Permissions-Policy`, `Cross-Origin-Opener-Policy`, and `Cross-Origin-Resource-Policy`.
- The CSP allows only same-origin scripts/styles/assets, blocks inline scripts and style attributes, blocks framing, blocks object embedding, and requires Trusted Types for script sinks where supported.
- `index.html` also sets a referrer-policy meta fallback.

## 3. Authentication and Sessions

- Not applicable to the current app because there are no accounts or sessions.
- If authentication is added, passwords must use Argon2id, scrypt, or bcrypt cost 12+, minimum length 12, breached-password checks, MFA with TOTP/WebAuthn, short-lived access tokens, opaque refresh tokens in `HttpOnly` cookies, session rotation after login/privilege changes/logout, server-side invalidation, lockout/backoff after failed attempts, and single-use password reset tokens expiring within 15-30 minutes.

## 4. Input Validation and Injection Prevention

- The current app accepts only local answer selections and does not send data to a server.
- Persisted `localStorage` results are validated before rendering and discarded if malformed.
- React escapes rendered text by default, and the app does not use raw SQL, shell commands, XML parsing, template engines with user input, or file uploads.
- If server input, database access, XML, templating, shell execution, or uploads are added, validation must be server-side with strict type/length/format/range checks, prepared statements or strict ORM query builders, disabled XML external entities, no direct user input in templates, and upload scanning/storage outside the web root with UUID filenames and attachment downloads.

## 5. XSS Prevention

- No component uses `dangerouslySetInnerHTML` or `innerHTML`.
- Inline styles were removed so the CSP can disallow inline script and style attributes.
- User-controlled HTML must not be rendered. If a future feature truly requires HTML, sanitize it with DOMPurify or an equivalent allowlist sanitizer before rendering.

## 6. CSRF Protection

- Not applicable because there are no cookies, sessions, or state-changing server requests.
- If APIs are added, state-changing requests must use synchronizer CSRF tokens for cookie-backed sessions, or double-submit cookies plus Origin validation for SPA APIs.

## 7. Access Control and Authorization

- Not applicable because there are no authenticated resources.
- If authenticated resources are added, authorization must be enforced server-side on every request through a centralized RBAC or ABAC module, with least privilege, ID ownership checks to prevent IDOR, and structured logs for authorization failures.

## 8. CORS

- The current app exposes no API and sends no CORS headers.
- If authenticated endpoints are added, never use `Access-Control-Allow-Origin: *`; use an explicit trusted-origin allowlist, allow only needed methods, and never reflect unvalidated Origin headers.

## 9. Rate Limiting and Abuse Prevention

- Not applicable to the static app because there are no server endpoints.
- If auth or API endpoints are added, use token-bucket or sliding-window rate limits by IP and authenticated user, stricter limits for login/register/reset/MFA, `429` with `Retry-After`, generic error bodies, and CAPTCHA after threshold failures.

## 10. Secrets and Configuration

- The app currently requires no runtime secrets.
- `.gitignore` excludes `.env` and `.env.*`; `.env.example` contains placeholders only.
- `.githooks/pre-commit`, `.gitleaks.toml`, and `.github/workflows/security.yml` provide local and CI secret scanning.
- Use separate secrets per environment and rotate them on schedule or immediately on suspected compromise.

## 11. Dependency and Supply Chain Security

- Dependencies are pinned exactly in `package.json` and `package-lock.json`.
- `npm run security:audit` fails on high/critical npm audit findings.
- `.github/workflows/security.yml` runs install, build, audit, and secret scanning.
- `.github/dependabot.yml` enables weekly dependency security update PRs.
- The current dependency surface is minimal: React, React DOM, Lucide icons, Vite, TypeScript, and React types.

## 12. Error Handling and Information Disclosure

- `ErrorBoundary` shows a generic failure page with a correlation ID instead of stack traces or internal paths.
- Detailed frontend errors are logged as structured JSON in the browser console for debugging.
- If a backend is added, return generic user-facing errors, store detailed errors server-side with correlation IDs, avoid version/path disclosure, and use consistent auth error messages/timing.

## 13. Logging, Monitoring, and Incident Response

- Static hosting logs should be retained for at least 90 days where the provider supports it.
- For any future backend, log authentication events, authorization failures, admin actions, and data mutations as JSON with user ID, IP, timestamp, action, and correlation ID.
- Configure alerts for bursts of failed logins, admin creation, mass access, and unusual geographic access when those features exist.
- Incident response runbook: detect via alerts/logs, contain by disabling affected credentials or deployments, eradicate by patching/removing the cause, recover with verified clean deploys and rotated secrets, then document lessons learned.

## 14. Additional Hardening

- Directory listing is disabled in the Nginx template.
- `public/robots.txt` disallows reserved sensitive paths (`/admin/`, `/api/`, `/internal/`) even though they do not exist today. Robots rules are crawler guidance only, not access control.
- `public/.well-known/security.txt` provides a vulnerability disclosure contact placeholder. Replace `security@YOUR-DOMAIN.com` and the canonical URL before production.
- Use UUIDs for future user-facing resource identifiers; do not expose sequential IDs.
- Schedule quarterly dependency reviews and an annual penetration test for production deployments.
