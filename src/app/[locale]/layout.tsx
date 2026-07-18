import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { getDictionary } from "@/content/dictionaries";
import { locales, requireLocale } from "@/lib/i18n";
export function generateStaticParams(){return locales.map(locale=>({locale}))}
export default function LocaleLayout({children,params}:{children:React.ReactNode;params:{locale:string}}){const locale=requireLocale(params.locale),d=getDictionary(locale);const org={"@context":"https://schema.org","@type":"Organization",name:"VTV Robotics",description:d.footer.note,url:`${process.env.SITE_URL||"http://localhost:3000"}/${locale}`,contactPoint:{"@type":"ContactPoint",email:d.common.infoPending,telephone:d.common.infoPending}};return <><Header locale={locale} d={d}/><main>{children}</main><Footer locale={locale} d={d}/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(org)}}/></>}
