# Boss feedback implementation

## Understanding

The site should behave like a multi-brand robot showroom: brands, models and use cases lead discovery; software, European deployment and after-sales support explain how a selected product can be delivered.

## Implemented changes

- Reordered the home page to hero, brand wall, application discovery, featured products and catalogue before delivery services.
- Added brand and application mega menus in DE, EN and ZH, including mobile accordions.
- Added eight demo brands, fifteen series, ten application scenes and 32 demo products.
- Added brand overview/detail pages with series, category, scene and model filters.
- Added application overview/detail pages with operational problems, tasks, suitable categories, brands and products.
- Rebuilt the product catalogue with brand, series, category, scene, environment, SDK, ROS, API and customization filters plus sorting.
- Rebuilt product details with generic gallery, capabilities, scenes, specifications, interfaces, deployment, service and related products.
- Added a three-product comparison based on URL parameters and grouped client-side search.
- Enquiry links carry brand, product, scene and source-page context.

## Data reuse and demo boundary

All discovery paths query `src/data/products.ts`; the same product is never copied into a separate brand or scene dataset. Every product is placeholder/unverified. Every page carries an internal demo notice, and all brand relationship labels are neutral.

## Required replacement

The items in `PRODUCT_CONTENT_GAPS.md` must be supplied and legally reviewed before public release. Existing service pages remain available but no longer dominate the product journey.
