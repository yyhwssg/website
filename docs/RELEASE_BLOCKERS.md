# Release Blockers

## Internal preview

The current build is suitable for an internal Vercel preview with these safeguards:

- `INTERNAL_DEMO=true`
- `FORM_MODE=disabled`
- `NEXT_PUBLIC_FORM_MODE=disabled`
- no formal domain binding
- no production lead provider

The internal preview uses `noindex`, `nofollow`, a restrictive `robots.txt`, an empty sitemap, visible demo notices, and disabled forms.

## Formal launch blockers

1. Confirm the legal company identity, address, representative, registry, VAT details, phone, and business email.
2. Confirm brand relationships and authorization wording.
3. Replace placeholder product models, specifications, certifications, availability, warranty, lead time, images, documents, and videos with approved material.
4. Configure and test a real email, CRM, database, support-ticket, and file-storage provider before enabling production forms.
5. Complete privacy, retention, spam protection, data-processing, and cookie-consent requirements.
6. Confirm European installation, support coverage, response terms, spare-parts model, and manufacturer escalation rules.
7. Perform final native German legal and commercial copy review.
8. Only after the above, explicitly set `INTERNAL_DEMO=false`, enable a verified production form provider, publish the sitemap, and bind the formal domain.

## Build note

This repository uses `pnpm-lock.yaml` and has no `package-lock.json`. The reproducible install command is `pnpm install --frozen-lockfile`; `npm ci` is not applicable to the current repository state.
