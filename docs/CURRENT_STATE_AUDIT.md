# VTV Robotics current-state audit

Audit date: 2026-07-18. Baseline commit: `ec6e3d5`.

## What already works

- Next.js App Router, strict TypeScript, Tailwind, Zod and Playwright are installed and previously passed build and browser tests.
- German, English and Chinese route trees exist.
- The catalogue has eight clearly marked demonstration products and category/industry filtering.
- Lead and support endpoints perform server-side validation, basic rate limiting and honeypot checks.
- Legal placeholders, sitemap, robots, canonical/hreflang and basic structured data exist.
- The first version is responsive, keyboard-accessible in its main navigation, and visually consistent.

## Material gaps against the real business

### P0: business truth and conversion

- The home hero leads with “China-Europe Robotics Industry Platform”. It does not explain robot sales, software adaptation, European deployment and after-sales within five seconds.
- There is no dedicated software-development page. API/SDK/ROS integration, business-system integration, diagnostic tooling and the manufacturer-interface dependency are not explained.
- European field deployment is mixed into generic services and support. Responsibility between local field personnel, China-based development resources and the robot manufacturer is not explicit.
- The manufacturer page is too generic and does not show the complete product-to-market cooperation flow.
- Form success currently means only that sanitized data was printed in server logs. No database, email, CRM, ticket, attachment storage or accountable notification is configured.
- The confirmed production deployment status of `https://www.vtw-robotics.ai` is unknown. A formal domain is not proof that DNS, hosting, SSL or the current build is deployed.

### P1: trust and usability

- Navigation reflects the first-version page inventory rather than the three critical user paths.
- Product cards use a repeated SaaS-card pattern and a friendly cartoon-like illustration. They do not yet feel like industrial product sheets.
- Many page-specific texts are embedded in components and mix languages, despite the dictionary layer.
- Product data lacks vendor, brand, model, certification, region, interface/SDK, installation, warranty and service-mode fields needed for real onboarding.
- Demo CTAs can be mistaken for commercially available stock unless the non-purchasable development status is repeated at catalogue and product level.
- Some statements such as “local support” or “planned local contact” are too compressed to explain whether VTV, a partner or the manufacturer performs the work.

### P2: later platform work

- CMS, CRM, email, database, ticketing, file storage, device/serial-number management, customer accounts and remote-log upload remain integration points only.
- Real product photography, approved brand identity, references and verified team/service capacity are missing.

## Visual assessment

The first version is clean and usable, but its repeated rounded cards, small icons and abstract mascot create a recognisable AI/SaaS-template character. The next version should use larger product canvases, stronger technical typography, fewer containers, visible process ownership, tables and editorial bands. The reference website demonstrates the value of product-first imagery, direct CTA language and decisive vertical rhythm; none of its assets, copy or brand styling may be reused.

## Conclusion

The baseline is a sound technical prototype, not yet a launch-ready representation of the operating model. The main work is a commercial and trust-model correction, not increasing page count.
