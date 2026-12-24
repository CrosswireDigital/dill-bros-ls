# Dill Bros Land Surveying

Static company website for **Dill Bros Land Surveying**, built for GitHub Pages.

The site is plain HTML, CSS, and JavaScript. It has no backend, no build step, and uses relative asset paths so it can be hosted from the repository root.

## Current content

This pass is a client-facing showcase for Dill Bros Land Surveying: why to hire the firm, services, survey process, and Missouri service area, primarily Central Missouri and outlying regions.

The following are intentionally held for a later update:

- Field photos and gallery images
- Team names, bios, and license details
- Phone, email, and office address
- Monuments & Memories, Chain & Compass, and Field Notes content

Those sections currently show only the title and a Coming Soon indicator. Contact uses labeled Coming Soon slots for phone, email, and office.

## Local preview

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

Then open the local preview in a browser. Production URLs for the live site must stay on HTTPS: `https://dillbrosls.com` and `https://www.dillbrosls.com`.

## Deploy to GitHub Pages

1. Push this repository to GitHub.
2. Open **Settings → Pages**.
3. Set the source to **Deploy from a branch**.
4. Choose the `main` branch and the `/ (root)` folder.
5. Save. GitHub will publish the site at the repository’s `github.io` address.

GitHub Pages serves the published site over HTTPS. After the custom domain is connected, turn on **Enforce HTTPS**.

## Custom domain: DillBrosLS.com

Use HTTPS for every public URL:

- `https://dillbrosls.com`
- `https://www.dillbrosls.com`

Do not publish or link the site with `http://`.

### 1. Add the domain in GitHub

1. In the repository, go to **Settings → Pages**.
2. Under **Custom domain**, enter `dillbrosls.com` and save.
3. This repository already includes a `CNAME` file containing `DillBrosLS.com`. If GitHub rewrites that file, keep the custom domain set to the apex domain.

Add the custom domain in GitHub **before** pointing DNS at GitHub Pages.

### 2. Configure DNS

At the DNS provider for `DillBrosLS.com`:

**Apex domain (`dillbrosls.com`)**

Create these `A` records:

| Type | Name | Value |
| --- | --- | --- |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |

Optional IPv6 `AAAA` records:

| Type | Name | Value |
| --- | --- | --- |
| AAAA | `@` | `2606:50c0:8000::153` |
| AAAA | `@` | `2606:50c0:8001::153` |
| AAAA | `@` | `2606:50c0:8002::153` |
| AAAA | `@` | `2606:50c0:8003::153` |

If the DNS provider supports `ALIAS` or `ANAME`, you can point `@` to `<username>.github.io` instead of the `A` records.

**`www` subdomain**

| Type | Name | Value |
| --- | --- | --- |
| CNAME | `www` | `<username>.github.io` |

Point the `CNAME` at `<username>.github.io` or `<organization>.github.io`. Do not include the repository name.

GitHub recommends configuring both the apex domain and `www`. With both in place, GitHub Pages redirects between `https://dillbrosls.com` and `https://www.dillbrosls.com`.

### 3. Enforce HTTPS

1. Wait for DNS to propagate. This can take up to 24 hours.
2. Return to **Settings → Pages**.
3. Enable **Enforce HTTPS**.

After that, the site should resolve at:

- `https://dillbrosls.com`
- `https://www.dillbrosls.com`

Canonical tags, Open Graph URLs, and the sitemap in this repository already use `https://dillbrosls.com/`.

## Files

- `index.html` — main page
- `styles.css` — layout and rustic pioneer survey styling
- `script.js` — mobile navigation and quote-request summary tools
- `favicon.svg` — survey reticle mark
- `404.html` — GitHub Pages not-found page
- `CNAME` — custom domain for GitHub Pages
- `robots.txt` / `sitemap.xml` — basic SEO files
