import { DemoNotice } from "@/components/demo-notice";
import { PageHero } from "@/components/page-hero";
import { ProductCatalog } from "@/components/product-catalog";
import { getCatalogCopy } from "@/content/catalog-copy";
import { products } from "@/data/products";
import { requireLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
export function generateMetadata({params}:{params:{locale:string}}){const l=requireLocale(params.locale),c=getCatalogCopy(l);return pageMetadata(l,"/robots",c.catalogTitle,c.catalogText)}
export default function RobotsPage({params,searchParams}:{params:{locale:string};searchParams:{brand?:string;scene?:string}}){const locale=requireLocale(params.locale),c=getCatalogCopy(locale);return <><PageHero eyebrow="Multi-brand product showroom" title={c.catalogTitle} text={c.catalogText}/><div className="shell -mt-5 relative z-10"><DemoNotice locale={locale}/></div><ProductCatalog products={products} locale={locale} initialBrand={searchParams.brand} initialScene={searchParams.scene}/></>}
