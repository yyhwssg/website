import { Breadcrumbs } from "@/components/breadcrumbs";
import { DemoNotice } from "@/components/demo-notice";
import { PageHero } from "@/components/page-hero";
import { UnifiedSearch } from "@/components/unified-search";
import { getCatalogCopy } from "@/content/catalog-copy";
import { requireLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { Suspense } from "react";
export function generateMetadata({params}:{params:{locale:string}}){const l=requireLocale(params.locale),c=getCatalogCopy(l);return pageMetadata(l,"/search",c.search,c.unifiedSearch)}
export default function SearchPage({params}:{params:{locale:string}}){const locale=requireLocale(params.locale),c=getCatalogCopy(locale);return <><Breadcrumbs locale={locale} items={[{label:c.search}]}/><PageHero eyebrow={c.searchEyebrow} title={c.search} text={c.unifiedSearch}/><div className="shell -mt-5 relative z-10"><DemoNotice locale={locale}/></div><section className="section"><div className="shell"><Suspense><UnifiedSearch locale={locale}/></Suspense></div></section></>}
