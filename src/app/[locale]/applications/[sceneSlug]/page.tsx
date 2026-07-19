import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight,Check,Code2,MapPin } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CatalogProductCard } from "@/components/catalog-product-card";
import { DemoNotice } from "@/components/demo-notice";
import { BrandMark } from "@/components/brand-mark";
import { getCatalogCopy } from "@/content/catalog-copy";
import { applicationScenes } from "@/data/application-scenes";
import { products } from "@/data/products";
import { brands } from "@/data/brands";
import { productCategories } from "@/data/product-categories";
import { requireLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { buildContactUrl,buildLocalizedPath } from "@/lib/urls";
export function generateStaticParams(){return applicationScenes.map(x=>({sceneSlug:x.slug}))}
export function generateMetadata({params}:{params:{locale:string;sceneSlug:string}}){const locale=requireLocale(params.locale),c=getCatalogCopy(locale),scene=applicationScenes.find(s=>s.slug===params.sceneSlug);return scene?pageMetadata(locale,`/applications/${scene.slug}`,scene.name[locale],scene.description[locale]):{title:c.notFound}}
export default function ScenePage({params}:{params:{locale:string;sceneSlug:string}}){const locale=requireLocale(params.locale),c=getCatalogCopy(locale),scene=applicationScenes.find(x=>x.slug===params.sceneSlug);if(!scene)notFound();const list=products.filter(x=>x.sceneIds.includes(scene.id)),sceneBrands=brands.filter(x=>list.some(p=>p.brandId===x.id)),cats=productCategories.filter(x=>scene.categoryIds.includes(x.id));return <>
  <Breadcrumbs locale={locale} items={[{label:c.applications,href:buildLocalizedPath(locale,"/applications")},{label:scene.name[locale]}]}/>
  <section className="border-b border-line bg-ink text-white"><div className="shell grid min-h-[480px] items-center gap-12 py-16 lg:grid-cols-12"><div className="lg:col-span-8"><p className="rule-label !text-[#7CADFF] before:!bg-[#7CADFF]">{c.applicationShowroom}</p><h1 className="display mt-7">{scene.name[locale]}</h1><p className="mt-7 max-w-3xl text-xl leading-8 text-slate-300">{scene.description[locale]}</p></div><div className="lg:col-span-4"><strong className="text-7xl">{list.length}</strong><p className="mt-2 font-bold text-slate-300">{c.products} · {sceneBrands.length} {c.brands}</p></div></div></section>
  <div className="shell -mt-5 relative z-10"><DemoNotice locale={locale}/></div>
  <section className="section"><div className="shell grid gap-10 lg:grid-cols-3"><div className="border-t-2 border-ink p-6"><h2 className="text-2xl font-bold">{c.challenge}</h2><ul className="mt-5 space-y-3">{scene.problems.map(x=><li className="flex gap-2 text-sm" key={x[locale]}><Check className="text-blue" size={17}/>{x[locale]}</li>)}</ul></div><div className="border-t-2 border-ink p-6"><h2 className="text-2xl font-bold">{c.tasks}</h2><ul className="mt-5 space-y-3">{scene.tasks.map(x=><li className="flex gap-2 text-sm" key={x[locale]}><Check className="text-blue" size={17}/>{x[locale]}</li>)}</ul></div><div className="border-t-2 border-ink p-6"><h2 className="text-2xl font-bold">{c.categories}</h2><div className="mt-5 flex flex-wrap gap-2">{cats.map(x=><span className="border border-line bg-mist px-3 py-2 text-sm font-bold" key={x.id}>{x.name[locale]}</span>)}</div></div></div></section>
  <section className="section bg-mist"><div className="shell"><div className="flex flex-wrap items-end justify-between gap-6"><div><p className="eyebrow">{c.brands}</p><h2 className="h2 mt-5">{c.brands}</h2></div><Link className="min-h-11 font-bold text-blue" href={buildLocalizedPath(locale,"/robots",{scene:scene.id})}>{c.allRobots} →</Link></div><div className="mt-9 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">{sceneBrands.map(x=><Link className="min-h-20 bg-white p-6" href={buildLocalizedPath(locale,`/brands/${x.slug}`)} key={x.id}><BrandMark brand={x}/></Link>)}</div></div></section>
  <section className="section"><div className="shell"><h2 className="h2">{c.products}</h2><div className="mt-10 grid gap-7 md:grid-cols-2 xl:grid-cols-3">{list.map(x=><CatalogProductCard key={x.id} product={x} locale={locale}/>)}</div></div></section>
  <section className="section border-y border-line bg-ink text-white"><div className="shell grid gap-8 lg:grid-cols-3">{[[MapPin,c.implementation,c.assessmentProcess],[Code2,c.software,c.integrationProcess],[Check,c.installation,c.fieldRequirements]].map(([Icon,title,text])=>{const I=Icon as typeof Check;return <div className="border-t border-white/25 p-6" key={title as string}><I className="text-[#7CADFF]"/><h2 className="mt-7 text-2xl font-bold">{title as string}</h2><p className="mt-3 text-sm leading-6 text-slate-300">{text as string}</p></div>})}</div></section>
  <section className="section"><div className="shell flex flex-col items-start justify-between gap-7 border-t-4 border-blue bg-mist p-10 md:flex-row md:items-center"><h2 className="text-3xl font-bold">{scene.name[locale]} · {c.project}</h2><Link className="btn btn-primary" href={buildContactUrl(locale,{topic:"application",scene:scene.name[locale],source:"application"})}>{c.inquiry}<ArrowRight size={17}/></Link></div></section>
</>}
