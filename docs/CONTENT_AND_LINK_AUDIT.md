# Content and Link Audit

## Scope

- Audited the German, English, and Chinese home pages, catalogue pages, brand pages, application pages, product details, service pages, legal pages, forms, metadata, structured data, README, and deployment examples.
- Correct display name: `VTW Robotics`.
- Correct internal identifier: `vtw-robotics` and `vtw-selected` where applicable.
- Canonical production host remains `https://www.vtw-robotics.ai`; no DNS or domain binding was changed.

## Findings and fixes

- Removed the legacy brand spelling from runtime content, metadata, JSON-LD, image labels, documentation, and identifiers.
- Centralized catalogue UI copy in `src/content/catalog-copy.ts` and removed German pages that fell back to English UI.
- Replaced hand-built contact URLs with `buildLocalizedPath`, `buildUrlWithQuery`, and `buildContactUrl` based on `URLSearchParams`.
- Removed non-functional social icons and checked privacy, legal, CTA, breadcrumb, footer, product, brand, and application links.
- Added a locale catch-all route so unknown locale URLs reach the localized 404 page.

## Automated scan

- Route targets scanned: 195.
- Unique internal targets collected from the three rendered home-page shells: 111.
- Failed route or link targets: 0.
- The route set includes 15 static paths, 8 brands, 10 application scenes, and 32 products for each locale.
- Query-bearing catalogue, search, compare, and contact URLs were also checked.

## Remaining content dependencies

- Legal company identity, address, representative, registry, VAT, phone, and business email are still placeholders or unconfirmed.
- Product authorization, availability, certifications, specifications, media rights, warranty, lead time, and service terms still require owner confirmation.
- Demo content remains clearly marked and must not be used as purchasing documentation.
