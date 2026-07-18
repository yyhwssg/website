import type { Metadata } from "next";
import { locales } from "./i18n";
import type { Locale } from "@/types";
export function pageMetadata(locale:Locale,path:string,title:string,description:string):Metadata { const url=`/${locale}${path}`; return {title,description,alternates:{canonical:url,languages:Object.fromEntries(locales.map(x=>[x,`/${x}${path}`]))},openGraph:{title,description,url,type:"website",siteName:"VTV Robotics"}} }
