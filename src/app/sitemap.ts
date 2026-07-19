import type { MetadataRoute } from "next";
import { brands } from "@/data/brands";
import { products } from "@/data/products";
import { applicationScenes } from "@/data/application-scenes";
import { industries } from "@/data/catalog";
import { locales } from "@/lib/i18n";
export default function sitemap():MetadataRoute.Sitemap{if(process.env.INTERNAL_DEMO!=="false")return [];const base=process.env.SITE_URL||"https://www.vtw-robotics.ai",staticPaths=["","/brands","/robots","/applications","/compare","/search","/industries","/software-development","/installation-service","/for-manufacturers","/support","/about","/contact","/impressum","/datenschutz"],paths=[...staticPaths,...brands.map(x=>`/brands/${x.slug}`),...products.map(x=>`/robots/${x.slug}`),...applicationScenes.map(x=>`/applications/${x.slug}`),...industries.map(x=>`/industries/${x.slug}`)];return locales.flatMap(locale=>paths.map(path=>({url:`${base}/${locale}${path}`,lastModified:new Date(),changeFrequency:path.includes("robots")?"weekly":"monthly",priority:path===""?1:.7})))}
