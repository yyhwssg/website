# Usability Audit

## P0 issues fixed

- Brand identity was inconsistent across visible content and machine-readable metadata.
- Forms could imply a real business handoff without a database, email, CRM, ticket system, or file storage.
- Internal demo pages could be indexed if deployment variables were incomplete.
- Several German pages displayed English fallback UI.

## P1 issues fixed

- Desktop brand and application menus required unnecessary clicks and did not follow common hover/focus behavior.
- The mobile menu overlay inherited the sticky header's filtered containing block, causing incorrect geometry and blocked taps.
- Mobile navigation lacked complete focus, overlay, Escape, scroll-lock, and single-group behavior.
- Catalogue filters, unified search, and compare selections were not reliably shareable or restorable from the URL.
- Active filters were hard to identify or remove individually.
- Selecting a fourth comparison product had no clear feedback.
- Search and comparison empty states lacked a clear recovery path.
- Language switching dropped query parameters and hashes.
- The German mobile hero overflowed at 360 px and 390 px because its long title could not wrap safely.
- Social icons looked interactive without real destinations.
- Cookie settings did not behave like an accessible placeholder dialog.

## Final interaction behavior

- Desktop mega menus open after a short pointer delay, stay open while pointer or focus is inside, switch directly, and close after leaving the complete region.
- Click, Enter, Space, ArrowDown, Escape, Tab, outside click, route changes, `aria-expanded`, and `aria-controls` remain supported.
- Mobile navigation uses click-only accordions, one expanded group, a viewport-level overlay, body scroll lock, focus containment, Escape, overlay close, and focus return.
- Search, filter, compare, and language state persists through URL changes, refresh, browser navigation, and locale switching.

## Forms and cookie state

- Default `FORM_MODE` is `disabled`; users are told not to enter real information.
- `demo` mode remains non-persistent and non-forwarding.
- `production` is rejected when only the console provider is configured.
- Privacy links are real links; support field names no longer collide.
- Cookie settings is explicitly a placeholder, not a completed consent platform.

## Responsive verification

Verified at 360, 390, 768, 1024, and 1440 px. No horizontal overflow remains on the home page, and primary touch targets remain at least 44 px high.
