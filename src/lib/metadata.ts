import type { Metadata } from "next";
import { locales } from "./i18n";
import type { Locale } from "@/types";
const base=process.env.SITE_URL||"https://www.vtw-robotics.ai";
const internal=process.env.INTERNAL_DEMO!=="false";
export function pageMetadata(locale:Locale,path:string,title:string,description:string):Metadata { const route=`/${locale}${path}`,url=`${base}${route}`; return {title,description,robots:{index:!internal,follow:!internal},alternates:{canonical:url,languages:Object.fromEntries(locales.map(x=>[x,`${base}/${x}${path}`]))},openGraph:{title,description,url,type:"website",siteName:"VTW Robotics"}} }
