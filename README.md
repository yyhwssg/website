# VTW Robotics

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
- `/{locale}/brands` and `/{locale}/brands/{brandSlug}`
- `/{locale}/applications` and `/{locale}/applications/{sceneSlug}`
- `/{locale}/robots/{productSlug}` product detail
- `/{locale}/compare` and `/{locale}/search`
- `/{locale}/industries` and `/{locale}/industries/{slug}`
- `/{locale}/software-development` software adaptation and integration boundaries
- `/{locale}/installation-service` European field deployment and service model
- `/{locale}/for-manufacturers`, `/support`, `/about`, `/contact`
- `/{locale}/impressum`, `/datenschutz`
- `POST /api/leads`, `POST /api/support`

All robots are explicitly marked non-orderable demonstration data. `INTERNAL_DEMO=true` keeps pages noindex/nofollow and blocks crawlers. Forms default to `FORM_MODE=disabled` and `NEXT_PUBLIC_FORM_MODE=disabled`; no data is stored or forwarded. Company details, product specifications, operational capacities and legal content remain unconfirmed; see `docs/CONTENT_GAPS.md`.
