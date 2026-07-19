import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DemoNotice } from "@/components/demo-notice";
import { PageHero } from "@/components/page-hero";
import { getCatalogCopy } from "@/content/catalog-copy";
import { applicationScenes } from "@/data/application-scenes";
import { products } from "@/data/products";
import { requireLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { buildLocalizedPath } from "@/lib/urls";
export function generateMetadata({params}:{params:{locale:string}}){const l=requireLocale(params.locale),c=getCatalogCopy(l);return pageMetadata(l,"/applications",c.appTitle,c.appText)}
export default function Applications({params}:{params:{locale:string}}){const locale=requireLocale(params.locale),c=getCatalogCopy(locale);return <><PageHero eyebrow={c.applicationEyebrow} title={c.appTitle} text={c.appText}/><div className="shell -mt-5 relative z-10"><DemoNotice locale={locale}/></div><section className="section"><div className="shell grid gap-px bg-line md:grid-cols-2 xl:grid-cols-3">{applicationScenes.map((scene,i)=>{const list=products.filter(x=>x.sceneIds.includes(scene.id)),brandCount=new Set(list.map(x=>x.brandId)).size;return <Link data-testid={`scene-${scene.slug}`} className="group min-h-[360px] bg-white p-7 hover:bg-mist" href={buildLocalizedPath(locale,`/applications/${scene.slug}`)} key={scene.id}><span className="text-sm font-black text-blue">{String(i+1).padStart(2,"0")}</span><h2 className="mt-16 text-3xl font-bold tracking-tight">{scene.name[locale]}</h2><p className="mt-4 text-sm leading-6 text-slate-600">{scene.description[locale]}</p><p className="mt-8 text-xs font-black uppercase tracking-[.12em] text-slate-400">{brandCount} {c.brands} · {list.length} {c.products}</p><span className="mt-6 flex items-center gap-2 font-bold text-blue">{c.findRobot}<ArrowRight className="transition-transform group-hover:translate-x-1" size={18}/></span></Link>})}</div></section></>}
