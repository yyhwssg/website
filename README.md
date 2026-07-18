# VTV Robotics

Multilingual B2B website for robot sales, software adaptation, system integration, European field deployment, after-sales coordination and China-Europe manufacturer cooperation.

## Local development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000/de`. English and Chinese are available at `/en` and `/zh`.

## Quality checks

```bash
npm run lint
npm run typecheck
npm run test
npm run build
```

## Main routes

- `/{locale}` home
- `/{locale}/robots` catalogue with filters
- `/{locale}/robots/{category-or-product}` category or product detail
- `/{locale}/industries` and `/{locale}/industries/{slug}`
- `/{locale}/software-development` software adaptation and integration boundaries
- `/{locale}/installation-service` European field deployment and service model
- `/{locale}/for-manufacturers`, `/support`, `/about`, `/contact`
- `/{locale}/impressum`, `/datenschutz`
- `POST /api/leads`, `POST /api/support`

All robots are explicitly marked non-orderable demonstration data. Company details, product specifications, operational capacities and legal content remain unconfirmed; see `docs/CONTENT_GAPS.md`. The formal domain is `https://www.vtw-robotics.ai`, but deployment, DNS and SSL have not been verified from this workspace. Production deployment guidance is in `docs/DEPLOYMENT.md` and the truthful form status is in `docs/LEAD_AND_SUPPORT_FLOW.md`.
