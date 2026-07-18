# Product data model

The catalogue uses `Brand`, `ProductSeries`, `RobotProduct`, `ApplicationScene`, `ProductCategory` and localized fields from `src/types/index.ts`.

`RobotProduct.brandId`, `seriesId`, `categoryIds` and `sceneIds` provide all cross-navigation. No separate brand-product or scene-product copies exist. Interface support is tri-state (`true`, `false`, `null`) so unknown support is not presented as confirmed.

All 32 Phase 3 records are deliberately marked:

```ts
demo: true
verified: false
sourceStatus: "placeholder"
```

Runtime, payload, navigation and connectivity values are non-final demonstration values. They must be replaced with manufacturer-confirmed records before any purchasing use.
