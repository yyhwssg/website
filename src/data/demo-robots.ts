/**
 * Legacy compatibility adapter for Phase 2 industry components.
 * The authoritative records live in products.ts; no independent products are defined here.
 */
import { brands } from "@/data/brands";
import { products } from "@/data/products";
import type { Localized,Robot } from "@/types";
const l=(value:string):Localized=>({de:value,en:value,zh:value});
export const demoRobots:Robot[]=products.map(p=>{const brand=brands.find(x=>x.id===p.brandId)!;return {id:p.id,slug:p.slug,name:l(p.displayName),category:p.categoryIds[0],shortDescription:p.shortDescription,fullDescription:p.fullDescription,applications:p.capabilities.map((_,i)=>`capability-${i+1}`),industries:p.sceneIds,features:p.keyBenefits,specifications:p.specifications,images:p.images,videos:p.videos,documents:p.documents,serviceOptions:p.serviceOptions,demo:true,featured:p.featured,status:"demo",manufacturer:l(brand.legalName),brand:l(brand.name),model:l(p.model),primaryUse:p.shortDescription,interfaceCapabilities:p.capabilities,certificationStatus:p.certificationStatus,salesRegions:p.salesRegions,installationRequirements:[p.navigation,p.connectivity],softwareCustomization:p.shortDescription,afterSalesModel:p.availabilityStatus,warranty:l("Demo · pending confirmation"),demoAvailable:p.demoAvailable,quoteAvailable:p.quoteAvailable}});
