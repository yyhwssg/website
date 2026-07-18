# Brand catalog model

Phase 3 changes the primary discovery model from service-led navigation to a multi-brand product showroom. `src/data/products.ts` is the authoritative product source. Brand pages select products through `brandId`; application pages select the same records through `sceneIds`.

The eight displayed brands are internal portfolio previews. Every brand defaults to `relationshipStatus: "demo"`; no agency, authorization, exclusivity or partnership is claimed. Brand marks and product visuals are original text/geometric placeholders, not official assets.

Routes: `/[locale]/brands`, `/[locale]/brands/[brandSlug]`, `/[locale]/robots`, `/[locale]/applications`, `/[locale]/applications/[sceneSlug]`.
