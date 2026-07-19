import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight,Code2,MapPin,Wrench } from "lucide-react";
import { BrandMark } from "@/components/brand-mark";
import { BrandProducts } from "@/components/brand-products";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { DemoNotice } from "@/components/demo-notice";
import { getCatalogCopy } from "@/content/catalog-copy";
import { brands } from "@/data/brands";
import { products } from "@/data/products";
import { productSeries } from "@/data/product-series";
import { productCategories } from "@/data/product-categories";
import { applicationScenes } from "@/data/application-scenes";
import { requireLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { buildContactUrl,buildLocalizedPath } from "@/lib/urls";
export function generateStaticParams(){return brands.map(x=>({brandSlug:x.slug}))}
export function generateMetadata({params}:{params:{locale:string;brandSlug:string}}){const locale=requireLocale(params.locale),c=getCatalogCopy(locale),brand=brands.find(b=>b.slug===params.brandSlug);return brand?pageMetadata(locale,`/brands/${brand.slug}`,`${brand.name} · ${c.demoBrand}`,brand.shortDescription[locale]):{title:c.notFound}}
export default function BrandPage({params}:{params:{locale:string;brandSlug:string}}){const locale=requireLocale(params.locale),c=getCatalogCopy(locale),brand=brands.find(x=>x.slug===params.brandSlug);if(!brand)notFound();const list=products.filter(x=>x.brandId===brand.id),series=productSeries.filter(x=>x.brandId===brand.id),cats=productCategories.filter(x=>list.some(p=>p.categoryIds.includes(x.id))),scenes=applicationScenes.filter(x=>list.some(p=>p.sceneIds.includes(x.id)));return <>
  <Breadcrumbs locale={locale} items={[{label:c.brands,href:buildLocalizedPath(locale,"/brands")},{label:brand.name}]}/>
  <section className="border-b border-line bg-mist"><div className="shell grid min-h-[430px] items-center gap-12 py-16 lg:grid-cols-12"><div className="lg:col-span-7"><BrandMark brand={brand} large/><p className="mt-7 max-w-2xl text-xl leading-8 text-slate-600">{brand.fullDescription[locale]}</p><div className="mt-7 flex flex-wrap gap-2">{cats.map(x=><span key={x.id} className="border border-line bg-white px-3 py-2 text-sm font-bold">{x.name[locale]}</span>)}</div></div><div className="lg:col-span-5"><div className="border-t-4 bg-ink p-8 text-white" style={{borderColor:brand.brandColor}}><span className="text-6xl font-black">{list.length}</span><p className="mt-2 font-bold">{c.models}</p><p className="mt-8 text-sm leading-6 text-slate-300">{brand.relationshipLabel[locale]}<br/>{brand.verificationStatus[locale]}</p></div></div></div></section>
  <div className="shell -mt-5 relative z-10"><DemoNotice locale={locale}/></div>
  <section className="section"><div className="shell"><div className="grid gap-10 lg:grid-cols-[1fr_2fr]"><div><p className="eyebrow">{c.series}</p><h2 className="h2 mt-5">{c.series}</h2></div><div className="grid gap-px bg-line sm:grid-cols-2">{series.map(x=><div className="bg-white p-6" key={x.id}><h3 className="text-xl font-bold">{x.name}</h3><p className="mt-3 text-sm leading-6 text-slate-600">{x.description[locale]}</p></div>)}</div></div><div className="mt-16"><BrandProducts products={products} brandId={brand.id} locale={locale}/></div></div></section>
  <section className="section border-y border-line bg-mist"><div className="shell grid gap-8 lg:grid-cols-3">{[[Code2,c.software,c.interfaceAssessment],[MapPin,c.applications,scenes.map(x=>x.shortName[locale]).join(" · ")],[Wrench,c.installation,c.fieldServiceSummary]].map(([Icon,title,text])=>{const I=Icon as typeof Code2;return <div className="border-t-2 border-ink bg-white p-7" key={title as string}><I className="text-blue"/><h2 className="mt-8 text-2xl font-bold">{title as string}</h2><p className="mt-3 text-sm leading-6 text-slate-600">{text as string}</p></div>})}</div></section>
  <section className="section"><div className="shell flex flex-col justify-between gap-7 border-t-4 border-blue bg-ink p-8 text-white md:flex-row md:items-center md:p-12"><div><h2 className="text-3xl font-bold">{brand.name} · {c.project}</h2><p className="mt-3 text-slate-300">{c.demoNotice}</p></div><Link className="btn bg-blue text-white" href={buildContactUrl(locale,{topic:"brand",brand:brand.name,source:"brand"})}>{c.inquiry}<ArrowRight size={17}/></Link></div></section>
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@type":"Brand",name:brand.name,description:brand.shortDescription[locale]})}}/>
</>}
