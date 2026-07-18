import { Breadcrumbs } from "@/components/breadcrumbs";
import { DemoNotice } from "@/components/demo-notice";
import { PageHero } from "@/components/page-hero";
import { UnifiedSearch } from "@/components/unified-search";
import { getCatalogCopy } from "@/content/catalog-copy";
import { requireLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
export function generateMetadata({params}:{params:{locale:string}}){const l=requireLocale(params.locale),c=getCatalogCopy(l);return pageMetadata(l,"/search",c.search,c.unifiedSearch)}
export default function SearchPage({params,searchParams}:{params:{locale:string};searchParams:{q?:string}}){const locale=requireLocale(params.locale),c=getCatalogCopy(locale);return <><Breadcrumbs locale={locale} items={[{label:c.search}]}/><PageHero eyebrow="Unified catalogue search" title={c.search} text={c.unifiedSearch}/><div className="shell -mt-5 relative z-10"><DemoNotice locale={locale}/></div><section className="section"><div className="shell"><UnifiedSearch locale={locale} initialQuery={searchParams.q}/></div></section></>}
