# RouteScope

**A network-egress health check for indie developers and small teams.**

When your traffic goes through a proxy, a VPN, a corporate gateway, or a
cloud dev environment, a simple question gets hard to answer: *which route
is my traffic actually taking right now?* RouteScope answers it in one
click, entirely from the browser:

- **Public egress IP** — what the internet sees as your source address
- **WebRTC candidates** — cross-checked against the HTTP egress to flag
  egress mismatch / leak risk
- **DNS resolution via DoH** — whether encrypted DNS is reachable and what
  it returns
- **Endpoint latency** — browser `fetch` timing (honestly labeled: not ICMP
  ping) to Cloudflare, Google, and AWS regions
- **Score + findings** — a 0–100 score with plain-language explanations

Plus the workflow around the check:

- **History** — every check is saved (localStorage in the static build;
  synced per-user after Amplify deployment)
- **Shareable reports** — a report is encoded into a URL hash, so a link
  shows a read-only report with no server involved
- **Compare** — pick two checks (e.g. before/after switching networks) and
  see a field-by-field diff with changes highlighted
- **Bilingual UI** — Chinese / English toggle
- **Sign-in** — local demo mode in the static build; Amazon Cognito via
  Amplify Auth after deployment (see `amplify/auth/resource.ts`)

## Run it locally

No build step. Open `index.html` in a browser, or serve the folder:

```bash
npx serve .
# or: python3 -m http.server 8000
```

Run the core-logic tests (share encoding, scoring, diff):

```bash
node tests/core.test.mjs
```

## Deploy on AWS Amplify

This project is built for the **AWS Amplify Your Ideas** hackathon
(Workplace Efficiency category) and deploys on the Amplify free tier:

- `amplify.yml` — hosting build spec (static artifact + backend pipeline)
- `amplify/backend.ts` — Amplify Gen 2 backend entry
- `amplify/auth/resource.ts` — email sign-in (Cognito)
- `amplify/data/resource.ts` — `CheckReport` model: owner-only history,
  guest read for shared reports

Step-by-step instructions: see [DEPLOY.md](DEPLOY.md).

## Running cost

Designed to stay inside the Amplify free tier (Basic plan):

| Component | Expected usage | Cost |
|---|---|---|
| Amplify Hosting | Single static page (~40 KB), hackathon-scale traffic | $0 within free tier (5 GB storage / 15 GB served per month) |
| Amplify Auth (Cognito) | Hackathon-scale sign-ups | $0 within free tier (10,000 MAU) |
| Amplify Data (AppSync + DynamoDB) | A few small JSON records per user | $0 within free tier |
| Third-party check endpoints | Public IP echo / DoH / STUN, called from the browser | $0 |

Expected total: **$0/month** at hackathon scale. The checks themselves run
in the visitor's browser, so there is no per-check server cost.

## Honest limitations

- Latency is browser `fetch` timing, not ICMP ping.
- Endpoints blocked by the visitor's network show as failures — that is
  itself a diagnostic signal, and the UI says so.
- The static build keeps history in `localStorage` and sign-in is a
  clearly-labeled local demo; both become real (Cognito + synced data)
  after Amplify deployment.

## Agent Toolkit

Development uses the AWS Agent Toolkit Amplify skill
(`aws agent-toolkit add-skill --skill-name aws-amplify`).
Usage proof is collected in [docs/agent-toolkit-proof/](docs/agent-toolkit-proof/).
