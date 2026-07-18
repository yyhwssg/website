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
