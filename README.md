<img src="public/og-en.png" alt="Abel Magnago, Full Stack Engineer in Rio de Janeiro. Internal systems in production, from infrastructure to product." width="100%">

# Abel Magnago · portfolio

**A static Next.js site on AWS, provisioned end to end with Serverless Framework.**
The public page is one half of it; the other half is a small first-party backend
(analytics, contact with confirmation e-mail, an admin panel behind Cognito + TOTP)
wired into the same domain through CloudFront.

<p>
  <a href="https://abel.dev.br"><img src="https://img.shields.io/badge/live-abel.dev.br-1b3fbf?style=flat-square" alt="Live site"></a>
  <a href="https://www.linkedin.com/in/abel-magnago1"><img src="https://img.shields.io/badge/LinkedIn-abel--magnago1-0a66c2?style=flat-square&logo=linkedin&logoColor=white" alt="LinkedIn"></a>
  <a href="https://github.com/abelmagnag0"><img src="https://img.shields.io/badge/GitHub-abelmagnag0-181717?style=flat-square&logo=github&logoColor=white" alt="GitHub"></a>
  <img src="https://img.shields.io/badge/Next.js-15-000000?style=flat-square&logo=nextdotjs&logoColor=white" alt="Next.js 15">
  <img src="https://img.shields.io/badge/React-19-61dafb?style=flat-square&logo=react&logoColor=black" alt="React 19">
  <img src="https://img.shields.io/badge/TypeScript-3178c6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/AWS-CloudFront_·_Lambda_·_DynamoDB_·_Cognito-ff9900?style=flat-square&logo=amazonaws&logoColor=white" alt="AWS">
</p>

<!-- TOC -->
## Contents

- [Screenshots](#screenshots)
- [What this is](#what-this-is)
- [The idea behind it](#the-idea-behind-it)
- [Art direction](#art-direction)
- [Architecture](#architecture)
- [Infrastructure, service by service](#infrastructure-service-by-service)
- [The application layers](#the-application-layers)
- [Serverless, and why](#serverless-and-why)
- [Security posture](#security-posture)
- [SEO and performance](#seo-and-performance)
- [Run it locally](#run-it-locally)
- [First-time setup](#first-time-setup)
- [Deploying](#deploying)
- [Repo map](#repo-map)
- [Links](#links)

---

## Screenshots

Captured from the built site, not mocked up.

### The cover, both themes

Light (warm paper) is the default. Dark is the alternate, and the choice is
applied before first paint so there's no flash when you switch.

| Light (default) | Dark |
| --- | --- |
| <img src="docs/cover-en.png" alt="Cover, light theme, English: name in Archivo, one-sentence statement, two CTAs, and the stack listed in the right margin with real glyphs." width="100%"> | <img src="docs/cover-dark.png" alt="Cover, dark theme, same composition on near-black paper." width="100%"> |

### Portuguese, at `/pt`

| |
| --- |
| <img src="docs/cover-pt.png" alt="Portuguese cover at /pt, light theme: nome, frase-assinatura, CTAs e a stack na margem direita." width="100%"> |

### The page below the cover

A short editorial one-pager: a strip of client logos, the numbers that changed,
and the contact form.

| Clients | Results |
| --- | --- |
| <img src="docs/companies.png" alt="Clients strip: logos in a row that loops, pausing on hover." width="100%"> | <img src="docs/proof.png" alt="Results section, 'What changed': cards with the number, what it measures, a first-person quote and the organization." width="100%"> |

| Contact |
| --- |
| <img src="docs/contact.png" alt="Contact section, 'Let's talk.': GitHub and LinkedIn as signature lines and the form as the only channel." width="100%"> |

## What this is

A portfolio site for a software engineer, and a deliberate excuse to build the
whole thing properly: hand-written design system, static export, real
infrastructure as code, first-party analytics with no third-party tracker, and
an admin panel that only I can open.

It is also, unavoidably, **a portfolio of the portfolio**. Every decision that
would normally be invisible (why the accent is a stamp red, why the S3 bucket is
private, why there is no Inter font) is written down in the code as a comment
next to the decision it explains. This README is the map to those decisions.

Two rules shaped the whole thing:

1. **Nothing on the page may be a claim I can't back up in an interview.**
   The copy describes the object that was built, with the number attached,
   instead of listing the phases of a job title.
2. **No design decision may be the framework default.** The default is exactly
   what makes a page read as machine-made, so each one was either justified in
   writing or replaced.

## The idea behind it

The site is laid out as a short **editorial one-pager**, in the world of a
registry book (*livro-registro-cartório*):

- The first screen is the **cover**: the name in a large Archivo, one sentence
  of positioning, two CTAs, and the stack in the right margin as annotations
  (glyph, name, what it's used for) instead of badges.
- Below it: the **clients strip** (a logo marquee that pauses on hover/focus,
  drags with the pointer and honours `prefers-reduced-motion`), the
  **results** section (*What changed*: cards with the number, what it measures,
  a first-person quote and the organization) and the **contact** section.
- The **contact form is the only channel**: the e-mail address is not in the
  HTML. Sending writes the lead to DynamoDB, notifies me by e-mail and sends a
  confirmation to the sender in the language of the form (PT/EN).
- A machine-readable summary (*In short* / *Em resumo*) is in the HTML as
  `sr-only`: crawlers, ATS parsers and screen readers get clients, stack,
  education, location and languages; the visible page stays short on purpose.
- Nothing advertises availability. The role is stated as identity, not as a
  signal that I'm on the market.

## Art direction

The palette and type are one system, chosen against the default portfolio look:

| | |
| --- | --- |
| **Surface** | Light is the default: warm paper `#faf8f4`, raised white `#ffffff`, elevated `#f2efe8`. Dark (`#14120f`, `#1b1814`, `#24201a`) is an alternate. Separation comes from the step and a 1px rule, **never** from a shadow. |
| **Ink** | Four steps: `#191714` ink (strong `#000000`, soft `#4e4a43`, faint `#716c63`) in light; mirrored in dark. Focus ring is the accent. |
| **Accent** | Stamp red `#c2351f` (dark: `#ff6b4a`). Used only for the stamp/action/active state and hover — nowhere else. It is the **only** colour on a page otherwise made of paper, ink and a 1px rule. |
| **Type** | Two families, two jobs: **Archivo** (display and body; the name uses tight tracking and high weight) and **Spline Sans Mono** (numbers, dates, section labels). Not Inter, not Roboto, not a thin serif. |
| **Shape** | Radius `0` everywhere (`--radius-*` are all 0). No pills, no floating cards, no gradient, no glow. |
| **Theme** | Light (paper) is the default; dark is chosen by the visitor and remembered in `localStorage`, applied before first paint by a small inline script so there is no flash. Toggle is a delegation listener on `[data-theme-toggle]`, no React hydration needed. |

The mark is a **drawn monogram, not an image**: an `AM` built from three
stroke `<path>` elements on a 96×96 viewBox, `currentColor` so it works in both
themes, plus a baseline rule in the accent red (the book's registration margin).
It lives in `src/library/sections/logo-mark.tsx`, and the same drawing is the
favicon (`public/favicon.svg`), the PWA icons and part of the OG cards. It costs
nothing after the text and can't break without a network.

The stack glyphs are real brand marks via `simple-icons` with a single stroke /
`currentColor` treatment; AWS and OpenAI, which `simple-icons` doesn't ship, are
hand-drawn in the same vocabulary (`src/library/sections/stack-marks.tsx`).

## Architecture

```mermaid
flowchart TB
  V(["visitor"]) -->|"HTTPS"| WAF["WAF<br/>rate limits · scanner probes · managed rules"]
  WAF --> CF["CloudFront<br/>TLS 1.2_2021 · OAC"]
  CF -->|"/ · /pt · /admin · /404"| Fn["CloudFront Function<br/>clean URLs → .html"]
  Fn --> S3[("S3<br/>private · blocks all public access")]
  CF -->|"/api/* · never cached"| APIGW["API Gateway HTTP API"]
  APIGW -->|"public routes"| L1["Lambda<br/>track · leads · config"]
  APIGW -->|"JWT authorizer"| L2["Lambda<br/>admin/stats · admin/leads · admin/traffic"]
  L1 --> DDB[("DynamoDB<br/>events · leads")]
  L2 --> DDB
  L1 --> SES["SES<br/>owner + confirmation e-mail"]
  APIGW -.->|"validates token"| COG["Cognito<br/>password + mandatory TOTP"]
  CF -->|"access logs"| LOGS[("S3 logs<br/>cdn/ · 90-day lifecycle")]
  L2 -->|"CloudWatch · logs · WAF"| LOGS
  L2 -->|"metrics"| CW["CloudWatch"]
  WAF -->|"blocked requests logs"| CW
```

The static export and the API share one domain, so nothing needs CORS from the
browser's point of view: `/api/*` is a CloudFront cache behaviour pointing at the
HTTP API origin.

## Infrastructure, service by service

All of it is CloudFormation written as Serverless Framework resources, split by
concern under `sls/`. What each service is actually doing here:

| Service | Role | Notable choices |
| --- | --- | --- |
| **S3** | Origin for the static export. | Private: `PublicAccessBlockConfiguration` sets all four flags, `OwnershipControls` enforces bucket-owner. The bucket policy grants read **only** to the CloudFront service principal, additionally restricted with a `AWS:SourceArn` condition to this exact distribution. `DeletionPolicy: Retain`. |
| **CloudFront** | One entry point for the site and the API, TLS, caching, access logs. | Origin Access Control (SigV4, sign always) instead of a public bucket. Static assets use the managed *CachingOptimized* policy and are compressed; `/api/*` uses *CachingDisabled*. 403 and 404 both render `/404.html`. Certificate is SNI-only at TLS 1.2_2021. Access logs go to a private logs bucket (prefix `cdn/`, 90-day lifecycle). |
| **CloudFront Function** | Clean URLs. | The static export emits `pt.html`, not `pt/index.html`, so a viewer-request function (JavaScript, `cloudfront-js-2.0`) normalises the trailing slash and appends `.html` to extensionless paths. That's what makes `/pt` and `/admin` work without a file extension. |
| **Route 53** | DNS. | Two `A` ALIAS records (apex and `www`) pointing at the distribution. |
| **ACM** | Certificate. | DNS-validated for apex + `www`, in `us-east-1` (the region CloudFront requires, regardless of where the stack lives). |
| **WAF** | Edge shield in front of the distribution. | 300 req/5min per IP overall, 20 req/5min on `/api/leads`, 120 req/5min on `/api/track`; scanner probes (`.php`, `.env`, `.git`, `wp-*`, `xmlrpc`, etc.) get a bare 404 before they reach CloudFront. AWS managed rule groups (`CommonRuleSet`, `KnownBadInputs`) apply to the static site only — `/api/*` is excluded so a lead's free-text message can't trip an XSS/LFI rule; the Amazon IP-reputation list applies everywhere. Logs: `aws-waf-logs-portfolio-dev` (30 days, cookie redacted). |
| **API Gateway** | HTTP API in front of the Lambdas. | CORS allow-list is explicit. A **JWT authorizer** validates Cognito access tokens at the gateway, so the three admin Lambdas are never even invoked without a valid token. Per-route throttling via stage `extensions` (`sls/api-throttling.yml`): default 50 req/s (burst 100), `/api/leads` 5/s (burst 10), `/api/track` 20/s (burst 50), `/api/config` 5/s (burst 10), admin stats/leads 10/s (burst 20). |
| **Lambda** | Six handlers, one job each. | `track`, `leads`, `admin-config` are public; `admin-stats`, `admin-traffic`, `admin-leads` sit behind the authorizer. IAM is least-privilege: `PutItem`/`Query`/`UpdateItem` on the two tables and their indexes; `ses:SendEmail`; `cloudwatch:GetMetricStatistics`/`ListMetrics`; `s3:ListBucket`/`GetObject` on the logs bucket; `logs:DescribeLogStreams`/`GetLogEvents`/`FilterLogEvents` on the WAF log group. Only `dist-api/**` is packaged, which keeps the zip tiny. |
| **DynamoDB** | Two tables, pay-per-request. | `events` (analytics) has a `byDay` GSI and a **TTL of 400 days** (`expiresAt`). `leads` has a `byStatus` GSI. Both are `Retain` on delete. |
| **SES** | Lead e-mail. | Runs in `sa-east-1` (identities verified, out of the sandbox) while the stack is in `us-east-1`, so the region is pinned through a `SES_REGION` env var. The sender is `no-reply@abel.dev.br`. Two messages per lead, both styled as HTML in the site's visual world (`backend/email.mjs`): the owner notification, with the visitor's address as `Reply-To`, and a confirmation to the sender in the form's language (PT/EN). |
| **Cognito** | Admin identity. | A single user pool with **no self-signup** (`AllowAdminCreateUserOnly`), a 12-character minimum password policy (upper, lower, number, symbol), and **mandatory TOTP**. The app client is **public, with no client secret** (`Authorization Code + PKCE`), because a static site runs its auth code in the browser and a public client is the correct fit for that. Recovery is verified e-mail only; removing a lost TOTP is CLI-only (`pnpm run admin:reset-mfa`). |
| **Alarms** | Monitoring. | SNS e-mail (`leadRecipient`) on WAF blocks, CloudFront 5xx rate, API Gateway throttles/5xx and leads Lambda errors (`sls/alarms.yml`). The e-mail subscription needs one confirmation click after the first deploy. |

## The application layers

Beyond the static page, the same domain serves a small backend at `/api/*`,
proxied by CloudFront.

| Method | Route | What it does |
| --- | --- | --- |
| `POST` | `/api/track` | Records one analytics event |
| `POST` | `/api/leads` | Receives the contact form, stores the lead, notifies me, confirms to the sender |
| `GET` | `/api/config` | Publishes the public Cognito host + client id the admin panel needs |
| `GET` | `/api/admin/stats?days=30` | Aggregated metrics (JWT required) |
| `GET` | `/api/admin/traffic?days=7` | CloudFront/API metrics from CloudWatch, access logs from S3 and WAF blocks (JWT required) |
| `GET` | `/api/admin/leads` | Recent leads (JWT required) |
| `PATCH` | `/api/admin/leads` | Updates a lead status (`new`/`read`/`replied`, JWT required) |

- **Analytics, first-party.** The client (`src/library/analytics/`) posts
  `pageview`, `cv_download`, `contact_submit`, `contact_success`,
  `contact_error`, `social_click`, `project_view`, `section_view`,
  `language_switch` and `outbound_click` to `/api/track` (the allowlist lives in
  the handler). There is no third-party tracker. Geolocation comes from
  CloudFront's `CloudFront-Viewer-*` headers, so **the visitor's IP is never
  read**; device/browser/OS and a bot flag are derived from the User-Agent.
- **Contact.** `src/library/sections/contact-form.tsx` posts to `/api/leads`.
  The handler has a honeypot field (`company`), length caps on every field, an
  HTML-escaped e-mail body, and it normalises `\r\n` before using the address
  as the SES reply-to, so a header can't be injected. The confirmation e-mail to
  the visitor says the message arrived; it does not echo their message back.
- **Admin.** `/admin` is a static client-side page that signs in through Cognito
  (Authorization Code + PKCE) and calls the API with the access token. The panel
  has a sidebar with four views — Overview, Traffic, Audience, Messages — routed
  by hash (`#traffic`, `#audience`, `#messages`), unread-lead count in the badge,
  and a `mailto:` reply per lead. TOTP is required, and the page is `noindex` and
  disallowed in `robots.txt`. The session lasts 30 days per browser: the refresh
  token lives in `localStorage`, rotates on every renewal (with a 60 s reuse
  grace), and is revoked on sign-out.

Handler sources live in `backend/` (with shared helpers in `backend/lib/` and
the HTML e-mail templates in `backend/email.mjs`) and are bundled by
`scripts/build-api.mjs` (esbuild) into `dist-api/`, which is the only thing
Serverless packages.

## Serverless, and why

The whole stack is one `sls deploy` away from existing, and deploying content is
one command that doesn't touch infrastructure. That split is the point:

- **`pnpm run deploy`** does infrastructure. `build:api` then `sls deploy`.
  CloudFormation creates or updates every resource above, including the
  `/api/*` behaviour on the CloudFront distribution.
- **`pnpm run publish`** does content. `pnpm build` (static export to `out/`),
  then `aws s3 sync ./out` and a CloudFront invalidation. No infrastructure
  change.

Two traps are worth knowing before you run either:

- **`pnpm deploy` and `pnpm publish` without `run` are pnpm's own commands**
  (workspace deploy, registry publish) and won't touch this project's scripts.
  Use `pnpm run`.
- **The service is named `portfolio`, but the stack is still
  `portfolio-site-dev`.** The stack was created when the project lived on a
  different computer, and it already owns the CloudFront distribution and the
  DNS records. Renaming it would create a parallel stack and the `A`/`ALIAS`
  records would collide. To migrate properly you'd remove `ApexRecord` and
  `WwwRecord` first. This is pinned deliberately in `serverless.yml`.

Serverless Framework v4 also refuses to run without a login or a key; the
first-time setup below covers that.

## Security posture

- **No application secret exists.** There is no password, no session secret and
  no HMAC key in the repo, in the CloudFormation template, or in any Lambda's
  environment. Identity lives in Cognito and the gateway validates the token.
  This was a deliberate move away from an earlier SSM-password design, where the
  secret would have been resolvable into the template and into
  `aws lambda get-function-configuration`.
- The S3 bucket blocks all public access and is readable only by this
  distribution, enforced by `SourceArn`.
- CloudFront redirects viewers to HTTPS and serves TLS 1.2_2021 minimum. HSTS
  (one year, apex and `www`, no subdomains), `X-Content-Type-Options: nosniff`,
  `X-Frame-Options: DENY` and a strict-origin referrer policy go on every
  response, site and API.
- Admin: password (12+ chars) **and** mandatory TOTP. The pool allows no
  self-signup. The gateway's JWT authorizer runs before any admin Lambda.
  Sessions last 30 days per browser, with refresh-token rotation and a 60 s
  reuse grace; signing out revokes the refresh token server-side.
- Analytics stores no IP address; events self-delete after 400 days.
- The contact endpoint has a honeypot and normalises input against header
  injection. Public routes are throttled at the gateway before the Lambda runs
  (values in the infrastructure table above).
- **Edge shield (WAF)**: rate limits per IP overall, on `/api/leads` and on
  `/api/track`; scanner probes get a bare 404; AWS managed rule groups on the
  static site only, IP-reputation list everywhere; WAF logs for 30 days with
  the cookie field redacted.
- **Alarms**: SNS e-mail on WAF blocks, CloudFront 5xx, API Gateway
  throttles/5xx and leads Lambda errors.
- 404 pages do not track analytics (bots probing nonexistent paths used to
  inflate the visit counts) — `RootShell` accepts `analytics={false}`.

## SEO and performance

Built to be crawled, ranked and read.

- **Content that is crawlable without JavaScript.** The *In short* / *Em resumo*
  summary is in the HTML as `sr-only` (clip, not `display:none`), so crawlers,
  ATS parsers and screen readers read clients, stack, education, location and
  languages while the visible page stays short.
- **Structured data**, via `next-seo` and the builders in `src/library/seo/`:
  a `ProfilePageJsonLd` for the author, a `WebSite` + `Person` graph sharing one
  `@id`, `WorkJsonLd` (an `ItemList` of `CreativeWork`s fed from
  `work.data.ts`), and `NavigationJsonLd` (`SiteNavigationElement`).
- **Internationalisation**: English at `/`, Portuguese at `/pt`, with canonical
  and `hreflang` (including `x-default`) generated from a single source of truth.
- **`llms.txt`** at `/llms.txt` (allowed explicitly in `robots.txt`), and
  `robots.ts` disallows `/admin` plus `/*.txt$` — the RSC payload files the
  static export emits next to each page, which duplicate the HTML and shouldn't
  be indexed.
- **Sitemap `lastmod`** comes from `CONTENT_LAST_MODIFIED` in `seo/site.ts`, not
  the build time: a CSS tweak deployed is not a content change.
- **OG/Twitter cards** are static 1200×630 PNGs (`public/og.png`, `og-en.png`)
  built by `scripts/build-og.mjs`. Next's `opengraph-image.tsx` convention is
  **not** used: it requires an edge runtime, and with `output: 'export'` the file
  was simply never generated, so every link preview 404'd.
- **Performance**: CSS is inlined into the exported HTML (`scripts/inline-css.mjs`)
  so the first paint needs no CSS request; fonts come from `next/font` with
  `display: swap`; the cover is code (monogram + stack glyphs), not a hero
  image; `sitemap.ts` and `robots.ts` come from the Metadata API.

Validate the result with the Rich Results Test, the LinkedIn Post Inspector and
Twitter's Card Validator.

## Run it locally

Requirements: Node 18.18+, `pnpm`, and the AWS CLI configured (only for
publishing).

```bash
pnpm install
pnpm dev          # dev server
pnpm build        # static export → out/
pnpm typecheck    # tsc --noEmit
pnpm lint         # eslint
```

### Docker dev server

Runs the dev server (with hot reload) in a container, with the project mounted:

```bash
pnpm install            # once, on the host (the container reuses node_modules)
docker compose up       # → http://localhost:4321
```

Or without compose:

```bash
docker run --rm -it --user "$(id -u):$(id -g)" -e HOME=/tmp \
  -v "$PWD":/app -v "$PWD/.next-container":/app/.next -w /app -p 4321:3000 node:22-slim \
  ./node_modules/.bin/next dev -H 0.0.0.0 -p 3000
```

`.next` is isolated in `.next-container/` (gitignored) so a `pnpm build` on the
host can't corrupt a dev server that's running. There's also a `Dockerfile`
with a self-contained build for when you don't want to depend on the host's
`node_modules`.

> In `next dev`, `/api/*` is proxied to the published API
> (`https://abel.dev.br` by default — override with `API_PROXY_TARGET`), so
> `/admin` works locally without CORS: `/api/config` and `/api/admin/*` are
> same-origin. The proxy only exists in development (`output: export` rejects
> rewrites), so rebuild/publish for production. The Cognito pool accepts
> callbacks on `localhost:3000`, `:3100` and `:4321`; another port must be added
> to `CallbackURLs`/`LogoutURLs` in `sls/cognito.yml`.

## First-time setup

0. Authenticate the Serverless Framework. v4 refuses any command without a login
   or a licence key:

   ```bash
   sls login
   ```

   A machine can keep a stale key (`~/.serverlessrc` with `userId: null`) even
   after you switch computers. To run without a terminal, set
   `SERVERLESS_ACCESS_KEY` or `SERVERLESS_LICENSE_KEY`.

1. Verify the SES sender (`no-reply@abel.dev.br`). The domain is verified, or in
   sandbox the recipient. Adjust `custom.leadRecipient` / `custom.sesSender` in
   `serverless.yml` if needed.

2. Deploy the infrastructure (API, tables, Cognito, WAF, logs, alarms and the
   `/api/*` behaviour on CloudFront):

   ```bash
   pnpm run deploy
   ```

3. Create the single admin user. The script prompts for the e-mail and password
   in the terminal and never writes the password to a file:

   ```bash
   pnpm run admin:create
   ```

4. Open `https://abel.dev.br/admin` and sign in. Cognito asks for e-mail and
   password, and on the first login shows the QR code to register the
   authenticator app. Subsequent logins ask for the 6-digit code.

   Lost the phone or switched authenticator?

   ```bash
   pnpm run admin:reset-mfa
   ```

   That removes the TOTP; the next login registers a new one. There is no
   self-service way to remove the second factor, on purpose.

## Deploying

```bash
pnpm run build:api   # esbuild → dist-api/
sls deploy           # or: pnpm run deploy
```

To publish content after a change (build, S3 sync, CloudFront invalidation):

```bash
pnpm run publish
```

Optional env vars for the publish script: `STACK_NAME` (default
`portfolio-site-dev`), `AWS_PROFILE`, `AWS_REGION` / `AWS_DEFAULT_REGION`, and
`DOMAIN_NAME` (used as a fallback to find the distribution by alias).

Regenerating assets:

```bash
pnpm images   # portrait crops (4:5 and square) from assets/portrait-source.png
pnpm logos    # project logos → public/projects/*
pnpm og       # link cards → public/og.png and public/og-en.png
pnpm assets   # all three (images + logos + og)
```

`pnpm og` reuses the `@font-face` rules `next/font` emits into `.next/` when
present (falling back to a system serif otherwise) and needs `chromium` on
`PATH`, so run it after a `pnpm build`. `pnpm images` shells out to `ffmpeg`,
which also needs to be on `PATH`.

## Repo map

```
backend/          Lambda handler sources (bundled to dist-api/ by esbuild)
  email.mjs         HTML e-mail templates (owner + confirmation)
  lib/              shared helpers (http, request/geo/UA, DynamoDB store)
docs/             screenshots used by this README (real captures of the built site)
sls/              CloudFormation resources, split by service
  cognito.yml       user pool, TOTP, public PKCE client
  s3.yml            private bucket + CloudFront-only bucket policy
  logs.yml          private CloudFront access-logs bucket (90-day lifecycle)
  cloudfront.yml    distribution, OAC, clean-URL function, /api/* behaviour
  waf.yml           WebACL, rate rules, scanner probes, managed rules, WAF logs
  dynamodb.yml      events (byDay, 400-day TTL) and leads (byStatus)
  route53.yml       apex + www ALIAS records
  acm.yml           DNS-validated certificate
  api-throttling.yml  per-route and global throttling on the HTTP API stage
  alarms.yml        SNS topic + CloudWatch alarms
scripts/          build-api · inline-css · build-og · prepare-images/logos · publish.sh · admin scripts
src/
  app/(en)/         root route group "/" (English metadata)
  app/(pt)/         "/pt" and "/admin"
  app/globals.css   design tokens (light default, dark alternate) + utilities
  library/app/      HomePage composition and RootShell (theme script, JSON-LD)
  library/sections/ the page sections (cover, companies, proof, summary, contact, footer, nav)
  library/admin/    Cognito PKCE client for the admin panel
  library/analytics/ first-party event client
  library/seo/      site constants and the JSON-LD builders
  library/utils/    dictionary (PT-BR source + EN) and settings provider
  library/components/ UI primitives and layout
serverless.yml    provider, functions, IAM, and the pinned stack/bucket name
```

## Links

- **Live site**: [abel.dev.br](https://abel.dev.br) · [português](https://abel.dev.br/pt)
- **LinkedIn**: [abel-magnago1](https://www.linkedin.com/in/abel-magnago1)
- **GitHub**: [abelmagnag0](https://github.com/abelmagnag0)
