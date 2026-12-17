# IronStandard Executive Coaching

Static site for IronStandard Consulting Group, LLC. Plain HTML, CSS, and JavaScript. No build step and no server.

Publish the repository root. The site is the files in this folder.

## Cloudflare Pages

1. Create a project and connect this repository.
2. Framework preset: None.
3. Build command: leave empty.
4. Build output directory: `/` (the repository root).
5. Deploy. Cloudflare will show the DNS records for your hostname.

## Netlify

1. Add a new site from this repository.
2. Build command: leave empty.
3. Publish directory: `.`
4. Deploy. Netlify will show the DNS records for your hostname.

A `_headers` file in the root sets a few basic response headers. Netlify and Cloudflare Pages both read it.

## GitHub Pages

1. In the repository settings, open Pages.
2. Deploy from the branch you want to publish, folder `/ (root)`.
3. GitHub will give you a `*.github.io` address. For a custom domain, add a `CNAME` file with `ironstandardc.com` if you use the project site that way, then set DNS as below.

GitHub’s apex records have long been:

- `185.199.108.153`
- `185.199.109.153`
- `185.199.110.153`
- `185.199.111.153`

Use the records the host shows you at deploy time. Those four are the historical GitHub Pages addresses, not a substitute for the screen in front of you if the host prints something else.

## Point ironstandardc.com from Porkbun

Use the DNS records your host displays after the first deploy. Do not turn on Porkbun URL forwarding. Forwarding sends people through a Porkbun address and breaks the certificate and the canonical URL.

Typical records:

- Apex (`ironstandardc.com`): an `ALIAS` or `ANAME` to the host target, if Porkbun offers it. If the host asks for `A` records instead, use the addresses it prints.
- `www`: a `CNAME` to the host target.

This site treats `https://ironstandardc.com/` as the canonical host. After DNS is in place, set the host to redirect `www` to the apex and to serve HTTPS.

## Local preview

From this folder:

```sh
python3 -m http.server 8765
```

Then open `http://127.0.0.1:8765/`.
