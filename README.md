# VTV Robotics

Original, multilingual B2B robotics sales and service platform for Germany, Europe and China-Europe manufacturer cooperation.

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
- `/{locale}/services`, `/for-manufacturers`, `/support`, `/about`, `/contact`
- `/{locale}/impressum`, `/datenschutz`
- `POST /api/leads`, `POST /api/support`

All robots are explicitly marked demonstration data. Company details, product specifications, operational capacities and legal content remain unconfirmed; see `docs/CONTENT_GAPS.md`. Production deployment guidance is in `docs/DEPLOYMENT.md`.
