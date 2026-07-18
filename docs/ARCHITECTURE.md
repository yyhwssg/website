# Architecture

VTV Robotics uses Next.js App Router, strict TypeScript, React Server Components by default, Tailwind CSS, Zod and Playwright. Locale-first routes live under `src/app/[locale]`. Core commercial copy is centralized in `src/content/business-content.ts`; product UI terminology is in `src/content/product-content.ts`. Business entities live in `src/data`, reusable UI in `src/components`, validation/providers in `src/lib`, and data contracts in `src/types`.

Robots, industries, categories and services are data-driven and can later be replaced by CMS adapters. The robot contract includes manufacturer, brand, model, interface/SDK, certification, sales-region, installation, software-customization, service, warranty, demo and quote states. Lead submission uses a `LeadProvider` interface. The development provider emits sanitized server logs and explicitly reports that nothing was persisted; webhook and CRM providers are unconfigured extension points.

Both category and robot detail URLs intentionally share `/[locale]/robots/[slug]`; the route resolves the slug against category and product data. SEO includes canonical/hreflang metadata, sitemap, robots, Organization/Product/Breadcrumb JSON-LD.
