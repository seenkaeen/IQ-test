# Security Headers for Static Production Hosting

This app is a static Vite/React site. Apply these response headers on every route, including `index.html`, built assets, SPA fallbacks, `robots.txt`, and `/.well-known/security.txt`.

Replace `YOUR-DOMAIN.com` with the real custom domain before launch. Do not enable Strict-Transport-Security until HTTPS works on the real domain and every intended subdomain.

## Canonical Headers

```text
Content-Security-Policy: default-src 'self'; base-uri 'self'; object-src 'none'; script-src 'self' 'sha256-R/rLXo/xZq9LtK99bcKIH76r66UZix7cM7lMhwcPkTY='; style-src 'self'; style-src-attr 'none'; img-src 'self' data:; font-src 'self'; connect-src 'self'; frame-ancestors 'none'; form-action 'self'; require-trusted-types-for 'script'; trusted-types default
X-Frame-Options: DENY
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=(), accelerometer=(), gyroscope=(), magnetometer=(), fullscreen=(self)
Cross-Origin-Opener-Policy: same-origin
Cross-Origin-Resource-Policy: same-origin
```

The CSP allows only same-origin scripts plus the hashed JSON-LD structured-data block, styles, fonts, and network requests; allows same-origin or data images for inline SVG/data previews; blocks object embedding; blocks framing with `frame-ancestors 'none'`; and uses Trusted Types where the browser supports it.

## HSTS Gate

Only add HSTS after all of these are true:

- The production custom domain serves valid HTTPS.
- Every intended subdomain covered by `includeSubDomains` serves valid HTTPS.
- HTTP redirects to HTTPS are working.
- You are ready for browsers to remember HTTPS-only access for the max age.

Then add this header:

```text
Strict-Transport-Security: max-age=63072000; includeSubDomains; preload
```

Preload submission is effectively long-lived. Do not submit to preload until the domain and all included subdomains are permanently HTTPS-only.

## Nginx

```nginx
server {
  listen 80;
  listen [::]:80;
  server_name YOUR-DOMAIN.com www.YOUR-DOMAIN.com;
  return 301 https://$host$request_uri;
}

server {
  listen 443 ssl http2;
  listen [::]:443 ssl http2;
  server_name YOUR-DOMAIN.com www.YOUR-DOMAIN.com;

  root /var/www/iq-estimation-site/dist;
  index index.html;
  autoindex off;

  ssl_certificate /etc/letsencrypt/live/YOUR-DOMAIN.com/fullchain.pem;
  ssl_certificate_key /etc/letsencrypt/live/YOUR-DOMAIN.com/privkey.pem;
  ssl_protocols TLSv1.2 TLSv1.3;

  add_header Content-Security-Policy "default-src 'self'; base-uri 'self'; object-src 'none'; script-src 'self' 'sha256-R/rLXo/xZq9LtK99bcKIH76r66UZix7cM7lMhwcPkTY='; style-src 'self'; style-src-attr 'none'; img-src 'self' data:; font-src 'self'; connect-src 'self'; frame-ancestors 'none'; form-action 'self'; require-trusted-types-for 'script'; trusted-types default" always;
  add_header X-Frame-Options "DENY" always;
  add_header X-Content-Type-Options "nosniff" always;
  add_header Referrer-Policy "strict-origin-when-cross-origin" always;
  add_header Permissions-Policy "camera=(), microphone=(), geolocation=(), payment=(), usb=(), accelerometer=(), gyroscope=(), magnetometer=(), fullscreen=(self)" always;
  add_header Cross-Origin-Opener-Policy "same-origin" always;
  add_header Cross-Origin-Resource-Policy "same-origin" always;

  # Enable only after the HSTS gate above is satisfied.
  # add_header Strict-Transport-Security "max-age=63072000; includeSubDomains; preload" always;

  location / {
    try_files $uri $uri/ /index.html;
  }
}
```

The repository also includes `deployment/nginx-security.conf` with the same default header set.

## Apache .htaccess

Use this only when the host allows `.htaccess` and `mod_headers`.

```apache
<IfModule mod_headers.c>
  Header always set Content-Security-Policy "default-src 'self'; base-uri 'self'; object-src 'none'; script-src 'self' 'sha256-R/rLXo/xZq9LtK99bcKIH76r66UZix7cM7lMhwcPkTY='; style-src 'self'; style-src-attr 'none'; img-src 'self' data:; font-src 'self'; connect-src 'self'; frame-ancestors 'none'; form-action 'self'; require-trusted-types-for 'script'; trusted-types default"
  Header always set X-Frame-Options "DENY"
  Header always set X-Content-Type-Options "nosniff"
  Header always set Referrer-Policy "strict-origin-when-cross-origin"
  Header always set Permissions-Policy "camera=(), microphone=(), geolocation=(), payment=(), usb=(), accelerometer=(), gyroscope=(), magnetometer=(), fullscreen=(self)"
  Header always set Cross-Origin-Opener-Policy "same-origin"
  Header always set Cross-Origin-Resource-Policy "same-origin"

  # Enable only after the HSTS gate above is satisfied.
  # Header always set Strict-Transport-Security "max-age=63072000; includeSubDomains; preload"
</IfModule>

<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteCond %{HTTPS} !=on
  RewriteRule ^ https://%{HTTP_HOST}%{REQUEST_URI} [R=301,L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule ^ /index.html [L]
</IfModule>
```

## Vercel

Add this to `vercel.json` if deploying on Vercel.

```json
{
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "Content-Security-Policy",
          "value": "default-src 'self'; base-uri 'self'; object-src 'none'; script-src 'self' 'sha256-R/rLXo/xZq9LtK99bcKIH76r66UZix7cM7lMhwcPkTY='; style-src 'self'; style-src-attr 'none'; img-src 'self' data:; font-src 'self'; connect-src 'self'; frame-ancestors 'none'; form-action 'self'; require-trusted-types-for 'script'; trusted-types default"
        },
        { "key": "X-Frame-Options", "value": "DENY" },
        { "key": "X-Content-Type-Options", "value": "nosniff" },
        { "key": "Referrer-Policy", "value": "strict-origin-when-cross-origin" },
        {
          "key": "Permissions-Policy",
          "value": "camera=(), microphone=(), geolocation=(), payment=(), usb=(), accelerometer=(), gyroscope=(), magnetometer=(), fullscreen=(self)"
        },
        { "key": "Cross-Origin-Opener-Policy", "value": "same-origin" },
        { "key": "Cross-Origin-Resource-Policy", "value": "same-origin" }
      ]
    }
  ]
}
```

After the HSTS gate is satisfied, add `Strict-Transport-Security` to the same `headers` array.

## Cloudflare Pages

Cloudflare Pages can use a `_headers` file in the deployed output. Keep `public/_headers` in this repo so Vite copies it into `dist/_headers`.

```text
/*
  Content-Security-Policy: default-src 'self'; base-uri 'self'; object-src 'none'; script-src 'self' 'sha256-R/rLXo/xZq9LtK99bcKIH76r66UZix7cM7lMhwcPkTY='; style-src 'self'; style-src-attr 'none'; img-src 'self' data:; font-src 'self'; connect-src 'self'; frame-ancestors 'none'; form-action 'self'; require-trusted-types-for 'script'; trusted-types default
  X-Frame-Options: DENY
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=(), accelerometer=(), gyroscope=(), magnetometer=(), fullscreen=(self)
  Cross-Origin-Opener-Policy: same-origin
  Cross-Origin-Resource-Policy: same-origin
```

If using Cloudflare dashboard rules instead, create a response-header transform rule for `Hostname equals YOUR-DOMAIN.com` and set the same header names and values. Add HSTS only after the HSTS gate is satisfied.

## Netlify

Netlify reads `public/_headers` after Vite copies it to `dist/_headers`.

```text
/*
  Content-Security-Policy: default-src 'self'; base-uri 'self'; object-src 'none'; script-src 'self' 'sha256-R/rLXo/xZq9LtK99bcKIH76r66UZix7cM7lMhwcPkTY='; style-src 'self'; style-src-attr 'none'; img-src 'self' data:; font-src 'self'; connect-src 'self'; frame-ancestors 'none'; form-action 'self'; require-trusted-types-for 'script'; trusted-types default
  X-Frame-Options: DENY
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=(), accelerometer=(), gyroscope=(), magnetometer=(), fullscreen=(self)
  Cross-Origin-Opener-Policy: same-origin
  Cross-Origin-Resource-Policy: same-origin
```

Add `Strict-Transport-Security` to this rule only after the HSTS gate is satisfied.

## Generic Static Servers and CDNs

For S3/CloudFront, Azure Static Web Apps, GitHub Pages behind a proxy, Caddy, or any other static host, configure equivalent response headers at the edge or web server. Apply them to all paths, not just `index.html`, because assets and public files are requested directly.

If the platform cannot set custom headers, put a CDN or reverse proxy in front of the static origin and set the headers there.

## Public File Notes

- `robots.txt` is only crawler guidance. It is not access control and cannot hide sensitive files.
- `/.well-known/security.txt` must use a real monitored mailbox before launch. Replace `security@YOUR-DOMAIN.com` and the `Canonical` URL with the final custom domain.
- `manifest.json` should keep static app metadata only and avoid embedding private URLs or environment-specific endpoints.
