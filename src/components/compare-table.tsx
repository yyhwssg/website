"use client";
import Link from "next/link";
import { usePathname,useRouter,useSearchParams } from "next/navigation";
import { useEffect,useState } from "react";
import { brands } from "@/data/brands";
import { products } from "@/data/products";
import { productCategories } from "@/data/product-categories";
import { applicationScenes } from "@/data/application-scenes";
import { getCatalogCopy } from "@/content/catalog-copy";
import { buildContactUrl,buildLocalizedPath,updateQuery } from "@/lib/urls";
import type { Locale,RobotProduct } from "@/types";
import { CatalogProductVisual } from "./catalog-product-visual";

export function CompareTable({locale}:{locale:Locale}){
  const c=getCatalogCopy(locale),router=useRouter(),pathname=usePathname(),params=useSearchParams(),[message,setMessage]=useState("");
  const raw=params.get("ids")||"",ids=Array.from(new Set(raw.split(",").filter(slug=>products.some(p=>p.slug===slug)))).slice(0,3),items=ids.map(id=>products.find(x=>x.slug===id)!).filter(Boolean);
  const setIds=(next:string[])=>router.replace(updateQuery(pathname,new URLSearchParams(params.toString()),{ids:next.length?Array.from(new Set(next)).slice(0,3).join(","):null}),{scroll:false});
  useEffect(()=>{const normalized=ids.join(",");if(raw!==normalized)router.replace(updateQuery(pathname,new URLSearchParams(params.toString()),{ids:normalized||null}),{scroll:false})},[raw,ids,router,pathname,params]);
  const add=(slug:string)=>{setMessage("");if(!slug||ids.includes(slug))return;if(ids.length>=3){setMessage(c.maxCompare);return}setIds([...ids,slug])};
  const row=(label:string,value:(p:RobotProduct)=>React.ReactNode)=><div className="grid min-w-[780px] grid-cols-[180px_repeat(3,minmax(200px,1fr))] border-b border-line"><strong className="sticky left-0 z-10 bg-mist p-4 text-sm shadow-[1px_0_0_#dce3ea]">{label}</strong>{[0,1,2].map(i=><div className="p-4 text-sm" key={i}>{items[i]?value(items[i]):"—"}</div>)}</div>;
  return <div><div className="mb-4 flex flex-wrap items-center gap-3"><select aria-label={c.addCompare} className="min-h-12 border border-line p-3" defaultValue="" onChange={e=>{add(e.target.value);e.currentTarget.value=""}}><option value="">{c.addCompare}…</option>{products.filter(x=>!ids.includes(x.slug)).map(x=><option value={x.slug} key={x.id}>{x.displayName}</option>)}</select><strong className="text-sm">{items.length}/3</strong><span className="text-sm text-slate-500">{c.maxCompare}</span></div>{message&&<p data-testid="compare-limit-alert" role="alert" className="mb-5 border-l-2 border-amber-500 bg-amber-50 p-3 text-sm font-bold">{message}</p>}
    {items.length===0?<div className="border border-dashed border-line bg-mist p-12 text-center"><p className="font-bold">{c.compareEmpty}</p><Link className="btn btn-primary mt-5 sm:!w-auto" href={buildLocalizedPath(locale,"/robots")}>{c.browseCatalog}</Link></div>:<><p className="mb-3 text-sm font-bold text-slate-500 md:hidden">↔ {c.scrollCompare}</p><div className="overflow-x-auto border-t-2 border-ink" tabIndex={0} aria-label={c.scrollCompare}>
      <div className="grid min-w-[780px] grid-cols-[180px_repeat(3,minmax(200px,1fr))]"><div className="sticky left-0 z-10 bg-mist p-4"/>{[0,1,2].map(i=><div className="p-4" key={i}>{items[i]&&<><CatalogProductVisual compact locale={locale} type={items[i].visualType} label={items[i].displayName} brand={brands.find(b=>b.id===items[i].brandId)!.name}/><h2 className="mt-4 text-xl font-bold">{items[i].displayName}</h2><button data-testid={`remove-${items[i].slug}`} onClick={()=>setIds(ids.filter(x=>x!==items[i].slug))} className="min-h-11 text-sm font-bold text-blue">{c.removeCompare}</button></>}</div>)}</div>
      {row(c.brand,p=>brands.find(x=>x.id===p.brandId)!.name)}{row(c.model,p=>p.model)}{row(c.categories,p=>productCategories.filter(x=>p.categoryIds.includes(x.id)).map(x=>x.name[locale]).join(", "))}{row(c.scenes,p=>applicationScenes.filter(x=>p.sceneIds.includes(x.id)).map(x=>x.shortName[locale]).join(", "))}{row(c.runtime,p=>p.runtime[locale])}{row(c.payload,p=>p.payload[locale])}{row(c.navigation,p=>p.navigation[locale])}{row("SDK",p=>p.sdkSupport===true?c.yes:c.pending)}{row("API",p=>p.apiSupport===true?c.yes:c.pending)}{row("ROS",p=>p.rosSupport===true?c.yes:c.pending)}{row(c.customization,p=>p.customizationSupport?c.yes:c.no)}{row(c.environment,p=>c[p.indoorOutdoor])}{row(c.status,p=>p.demo?c.demoStatus:c.verified)}
      <div className="grid min-w-[780px] grid-cols-[180px_repeat(3,minmax(200px,1fr))]"><div className="sticky left-0 z-10 bg-mist p-4"/>{[0,1,2].map(i=><div className="p-4" key={i}>{items[i]&&<Link className="btn btn-primary !w-full" href={buildContactUrl(locale,{topic:"comparison",product:items[i].displayName,source:"compare"})}>{c.inquiry}</Link>}</div>)}</div>
    </div></>}
  </div>
}
