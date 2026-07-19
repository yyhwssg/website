# Route and Interaction Audit

## Route coverage

- 195 locale-aware catalogue and business routes returned without 404, 500, application errors, or redirect loops.
- All 8 brand details, 10 application details, and 32 product details were checked in German, English, and Chinese.
- Invalid brand, series, environment, sort, compare IDs, and unknown locale paths fail safely.
- Product JSON-LD uses absolute URLs and `VTW Robotics` organization data.

## URL state contracts

- Catalogue: `q`, `brand`, `series`, `category`, `scene`, `environment`, `sdk`, `ros`, `api`, `custom`, `sort`.
- Search: `q`.
- Compare: `ids`, deduplicated, validated, stable order, maximum three.
- Contact context: `topic`, `brand`, `product`, `scene`, `source`.
- Locale switching preserves valid query parameters and the browser hash.

## Navigation contracts

- Desktop mega menus support pointer, focus, click, keyboard, outside click, route close, and active state.
- Mobile navigation is rendered at document level so fixed positioning is relative to the viewport.
- Mobile navigation closes after a successful route transition rather than unmounting the link before Next.js handles navigation.
- Localized 404 pages provide home, catalogue, and contact recovery actions.

## Test result

- Playwright tests: 50 passed, 0 failed.
- Covered navigation, localization, links, data integrity, URL state, forms, cookie dialog, responsive widths, console errors, and failed same-origin resources.
- Core page console errors and warnings: 0.
- Failed same-origin resources in the core-page smoke test: 0.
