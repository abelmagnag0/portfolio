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
- [Architecture](#architecture)
- [Infrastructure, service by service](#infrastructure-service-by-service)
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

## Links

- **Live site**: [abel.dev.br](https://abel.dev.br) · [português](https://abel.dev.br/pt)
- **LinkedIn**: [abel-magnago1](https://www.linkedin.com/in/abel-magnago1)
- **GitHub**: [abelmagnag0](https://github.com/abelmagnag0)
