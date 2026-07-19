import { Breadcrumbs } from "@/components/breadcrumbs";
import { CompareTable } from "@/components/compare-table";
import { DemoNotice } from "@/components/demo-notice";
import { PageHero } from "@/components/page-hero";
import { getCatalogCopy } from "@/content/catalog-copy";
import { requireLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { buildLocalizedPath } from "@/lib/urls";
import { Suspense } from "react";
export function generateMetadata({params}:{params:{locale:string}}){const l=requireLocale(params.locale),c=getCatalogCopy(l);return pageMetadata(l,"/compare",c.productComparison,c.compareNotice)}
export default function ComparePage({params}:{params:{locale:string}}){const locale=requireLocale(params.locale),c=getCatalogCopy(locale);return <><Breadcrumbs locale={locale} items={[{label:c.robots,href:buildLocalizedPath(locale,"/robots")},{label:c.compare}]}/><PageHero eyebrow={c.compareEyebrow} title={c.productComparison} text={c.compareNotice}/><div className="shell -mt-5 relative z-10"><DemoNotice locale={locale}/></div><section className="section"><div className="shell"><Suspense><CompareTable locale={locale}/></Suspense></div></section></>}
