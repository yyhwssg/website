import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BrandMark } from "@/components/brand-mark";
import { DemoNotice } from "@/components/demo-notice";
import { PageHero } from "@/components/page-hero";
import { getCatalogCopy } from "@/content/catalog-copy";
import { brands } from "@/data/brands";
import { products } from "@/data/products";
import { productCategories } from "@/data/product-categories";
import { applicationScenes } from "@/data/application-scenes";
import { requireLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { buildLocalizedPath } from "@/lib/urls";
export function generateMetadata({params}:{params:{locale:string}}){const l=requireLocale(params.locale),c=getCatalogCopy(l);return pageMetadata(l,"/brands",c.brandTitle,c.brandText)}
export default function BrandsPage({params}:{params:{locale:string}}){const locale=requireLocale(params.locale),c=getCatalogCopy(locale),base=process.env.SITE_URL||"https://www.vtw-robotics.ai";return <><PageHero eyebrow={c.brandEyebrow} title={c.brandTitle} text={c.brandText}/><div className="shell -mt-5 relative z-10"><DemoNotice locale={locale}/></div><section className="section"><div className="shell grid gap-px bg-line md:grid-cols-2 xl:grid-cols-4">{brands.map(brand=>{const list=products.filter(x=>x.brandId===brand.id),cats=productCategories.filter(x=>list.some(p=>p.categoryIds.includes(x.id))),scenes=applicationScenes.filter(x=>list.some(p=>p.sceneIds.includes(x.id)));return <article key={brand.id} className="flex min-h-[420px] flex-col bg-white p-7"><BrandMark brand={brand}/><p className="mt-8 text-sm leading-6 text-slate-600">{brand.shortDescription[locale]}</p><p className="mt-6 text-xs font-black uppercase tracking-[.12em] text-slate-400">{brand.country[locale]}</p><div className="mt-5 flex flex-wrap gap-2">{cats.slice(0,3).map(x=><span className="border border-line bg-mist px-2 py-1 text-xs font-bold" key={x.id}>{x.name[locale]}</span>)}</div><p className="mt-5 text-xs font-bold text-slate-500">{scenes.slice(0,3).map(x=>x.shortName[locale]).join(" · ")}</p><div className="mt-auto pt-8"><strong className="block text-3xl">{list.length}</strong><span className="text-xs font-bold text-slate-500">{c.models}</span><Link href={buildLocalizedPath(locale,`/brands/${brand.slug}`)} className="mt-5 flex min-h-11 items-center gap-2 font-bold text-blue">{c.viewBrand}<ArrowRight size={17}/></Link></div></article>})}</div></section><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@type":"ItemList",itemListElement:brands.map((x,i)=>({"@type":"ListItem",position:i+1,name:x.name,url:`${base}/${locale}/brands/${x.slug}`}))})}}/></>}
