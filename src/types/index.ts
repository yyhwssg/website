export type Locale = "de" | "en" | "zh";
export type Localized = Record<Locale, string>;

export interface Robot {
  id: string;
  slug: string;
  name: Localized;
  category: string;
  shortDescription: Localized;
  fullDescription: Localized;
  applications: string[];
  industries: string[];
  features: Localized[];
  specifications: { label: Localized; value: Localized }[];
  images: string[];
  videos: string[];
  documents: string[];
  serviceOptions: string[];
  demo: boolean;
  featured: boolean;
  status: "demo" | "planned" | "available";
  manufacturer: Localized;
  brand: Localized;
  model: Localized;
  primaryUse: Localized;
  interfaceCapabilities: Localized[];
  certificationStatus: Localized;
  salesRegions: Localized;
  installationRequirements: Localized[];
  softwareCustomization: Localized;
  afterSalesModel: Localized;
  warranty: Localized;
  demoAvailable: boolean | null;
  quoteAvailable: boolean | null;
}

export interface Industry {
  id: string;
  slug: string;
  name: Localized;
  description: Localized;
  challenges: Localized[];
  recommendedCategories: string[];
  useCases: Localized[];
}

export interface Service {
  id: string;
  slug: string;
  title: Localized;
  description: Localized;
  deliverables: Localized[];
  targetCustomers: string[];
}

export type RelationshipStatus = "demo" | "under-evaluation" | "planned" | "confirmed" | "authorized";
export type SourceStatus = "placeholder" | "manufacturer-confirmed" | "verified";

export interface Brand {
  id:string; slug:string; name:string; chineseName:string; legalName:string;
  shortDescription:Localized; fullDescription:Localized; country:Localized;
  website:string|null; logo:string|null; heroImage:string|null; brandColor:string;
  productSeries:string[]; featured:boolean; demo:boolean;
  relationshipStatus:RelationshipStatus; relationshipLabel:Localized; verificationStatus:Localized;
}

export interface ProductSeries {
  id:string; slug:string; brandId:string; name:string; description:Localized;
  categoryIds:string[]; sceneIds:string[]; demo:boolean; verified:boolean;
}

export interface ApplicationScene {
  id:string; slug:string; name:Localized; shortName:Localized; description:Localized;
  problems:Localized[]; tasks:Localized[]; categoryIds:string[]; featured:boolean;
}

export interface ProductCategory {
  id:string; slug:string; name:Localized; description:Localized; visualType:string;
}

export interface RobotProduct {
  id:string; slug:string; brandId:string; seriesId:string; model:string; displayName:string;
  categoryIds:string[]; sceneIds:string[]; shortDescription:Localized; fullDescription:Localized;
  keyBenefits:Localized[]; capabilities:Localized[];
  specifications:{label:Localized;value:Localized}[];
  dimensions:Localized; weight:Localized; runtime:Localized; speed:Localized; payload:Localized;
  navigation:Localized; connectivity:Localized; sdkSupport:boolean|null; rosSupport:boolean|null;
  apiSupport:boolean|null; customizationSupport:boolean; indoorOutdoor:"indoor"|"outdoor"|"both";
  certificationStatus:Localized; salesRegions:Localized; availabilityStatus:Localized;
  demoAvailable:boolean; quoteAvailable:boolean; images:string[]; videos:string[]; documents:string[];
  serviceOptions:string[]; featured:boolean; demo:true; verified:false; sourceStatus:"placeholder";
  visualType:string;
}
