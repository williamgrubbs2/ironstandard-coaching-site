# IronStandard Executive Coaching

Static site for IronStandard Consulting Group, LLC. Plain HTML, CSS, and JavaScript. No build step and no server.

The live site is GitHub Pages for this repository, published from `main` at the repository root. The canonical host is `https://ironstandardc.com/`.

## GitHub Pages

Pages is set to deploy from the `main` branch, folder `/` (root). The `CNAME` file sets the custom domain to `ironstandardc.com`. `.nojekyll` keeps GitHub from running Jekyll, so every static file is published as-is.

## Point ironstandardc.com from Porkbun

Add these records only after `ironstandardc.com` is saved in the repository’s Pages settings. Do not turn on Porkbun URL forwarding.

Remove any existing record on the same host first. On a new Porkbun domain that is usually a parking `ALIAS` or `ANAME` on `@`, parking `A` records on `@`, and a parking `CNAME` or `ALIAS` on `www`. Do not leave an `ALIAS` on `@` together with the `A` records below.

| Type | Host | Value |
| --- | --- | --- |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| AAAA | `@` | `2606:50c0:8000::153` |
| AAAA | `@` | `2606:50c0:8001::153` |
| AAAA | `@` | `2606:50c0:8002::153` |
| AAAA | `@` | `2606:50c0:8003::153` |
| CNAME | `www` | `williamgrubbs2.github.io` |

The `www` record must point at `williamgrubbs2.github.io`, with no repository name on the end. GitHub redirects `www.ironstandardc.com` to `ironstandardc.com`.

Enforce HTTPS in the repository’s Pages settings after the certificate is ready. That can take a while once the DNS records resolve.

## Local preview

From this folder:

```sh
python3 -m http.server 8765
```

Then open `http://127.0.0.1:8765/`.
