# Architecture

VTV Robotics uses Next.js App Router, strict TypeScript, React Server Components by default, Tailwind CSS, Zod and Playwright. Locale-first routes live under `src/app/[locale]`. Copy is centralized in `src/content`, business entities in `src/data`, reusable UI in `src/components`, validation/providers in `src/lib`, and data contracts in `src/types`.

Robots, industries, categories and services are data-driven and can later be replaced by CMS adapters. Lead submission uses a `LeadProvider` interface. The development provider emits sanitized server logs; webhook and CRM providers are explicit unconfigured extension points.

Both category and robot detail URLs intentionally share `/[locale]/robots/[slug]`; the route resolves the slug against category and product data. SEO includes canonical/hreflang metadata, sitemap, robots, Organization/Product/Breadcrumb JSON-LD.
