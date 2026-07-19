# Localization Audit

## Result

German, English, and Chinese now use the same business logic with locale-specific UI copy. Brand names, model names, SDK, API, ROS, ERP, WMS, MES, and URLs remain untranslated by design.

## Corrections

- Replaced binary Chinese/English fallbacks with explicit `de`, `en`, and `zh` copy.
- Localized catalogue, brand, application, product, compare, search, contact, support, cookie, legal, empty-state, status, and validation-facing labels.
- Localized the legal page titles while retaining the standard German terms `Impressum` and `Datenschutz` on German pages.
- Kept query parameters and browser hashes when switching locale.
- Added localized 404 next steps for home, catalogue, and contact.

## Automated coverage

- Checked 18 representative routes for each locale, including a missing route.
- Checked product specification labels and support urgency values separately.
- Forbidden cross-language UI phrases were not found in the tested pages.

## Editorial boundary

The German copy is suitable for an internal B2B preview. A final native-language legal and commercial review is still required after real company and product facts are supplied.
