import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { getDictionary } from "@/content/dictionaries";
import { locales, requireLocale } from "@/lib/i18n";
import { Suspense } from "react";
export function generateStaticParams(){return locales.map(locale=>({locale}))}
export default function LocaleLayout({children,params}:{children:React.ReactNode;params:{locale:string}}){const locale=requireLocale(params.locale),d=getDictionary(locale);const descriptions={de:"Robotikvertrieb, Softwareintegration und europäische Projektumsetzung.",en:"Robot sales, software integration and European project delivery.",zh:"机器人销售、软件集成与欧洲项目交付。"};const org={"@context":"https://schema.org","@type":"Organization",name:"VTW Robotics",description:descriptions[locale],url:`${process.env.SITE_URL||"https://www.vtw-robotics.ai"}/${locale}`};return <><Suspense><Header locale={locale}/></Suspense><main>{children}</main><Footer locale={locale} d={d}/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(org)}}/></>}
