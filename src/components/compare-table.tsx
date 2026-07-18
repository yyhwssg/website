"use client";
import Link from "next/link";
import { useMemo,useState } from "react";
import { brands } from "@/data/brands";
import { products } from "@/data/products";
import { productCategories } from "@/data/product-categories";
import { applicationScenes } from "@/data/application-scenes";
import { getCatalogCopy } from "@/content/catalog-copy";
import type { Locale,RobotProduct } from "@/types";
import { CatalogProductVisual } from "./catalog-product-visual";

export function CompareTable({locale,initialIds}:{locale:Locale;initialIds:string[]}){
  const c=getCatalogCopy(locale);
  const [ids,setIds]=useState(initialIds.slice(0,3));
  const items=useMemo(()=>ids.map(id=>products.find(x=>x.slug===id)).filter(Boolean) as RobotProduct[],[ids]);
  const add=(slug:string)=>{if(slug&&!ids.includes(slug)&&ids.length<3)setIds([...ids,slug])};
  const row=(label:string,value:(p:RobotProduct)=>React.ReactNode)=><div className="grid min-w-[760px] grid-cols-[180px_repeat(3,minmax(190px,1fr))] border-b border-line"><strong className="bg-mist p-4 text-sm">{label}</strong>{[0,1,2].map(i=><div className="p-4 text-sm" key={i}>{items[i]?value(items[i]):"—"}</div>)}</div>;
  return <div>
    <div className="mb-8 flex flex-wrap gap-3"><select aria-label={c.addCompare} className="border border-line p-3" defaultValue="" onChange={e=>{add(e.target.value);e.currentTarget.value=""}}><option value="">{c.addCompare}…</option>{products.filter(x=>!ids.includes(x.slug)).map(x=><option value={x.slug} key={x.id}>{x.displayName}</option>)}</select><span className="self-center text-sm font-bold text-slate-500">{items.length}/3</span></div>
    {items.length===0?<p className="border border-dashed border-line p-12 text-center">{c.noResults}</p>:<div className="overflow-x-auto border-t-2 border-ink">
      <div className="grid min-w-[760px] grid-cols-[180px_repeat(3,minmax(190px,1fr))]"><div className="bg-mist p-4"/>{[0,1,2].map(i=><div className="p-4" key={i}>{items[i]&&<><CatalogProductVisual compact type={items[i].visualType} label={items[i].displayName} brand={brands.find(b=>b.id===items[i].brandId)!.name}/><h2 className="mt-4 text-xl font-bold">{items[i].displayName}</h2><button onClick={()=>setIds(ids.filter(x=>x!==items[i].slug))} className="mt-2 text-sm font-bold text-blue">{c.removeCompare}</button></>}</div>)}</div>
      {row(c.brand,p=>brands.find(x=>x.id===p.brandId)!.name)}
      {row(c.model,p=>p.model)}
      {row(c.categories,p=>productCategories.filter(x=>p.categoryIds.includes(x.id)).map(x=>x.name[locale]).join(", "))}
      {row(c.scenes,p=>applicationScenes.filter(x=>p.sceneIds.includes(x.id)).map(x=>x.shortName[locale]).join(", "))}
      {row(locale==="zh"?"运行时间":"Runtime",p=>p.runtime[locale])}
      {row(locale==="zh"?"载重":"Payload",p=>p.payload[locale])}
      {row(locale==="zh"?"导航方式":"Navigation",p=>p.navigation[locale])}
      {row("SDK",p=>p.sdkSupport===true?c.yes:c.pending)}{row("API",p=>p.apiSupport===true?c.yes:c.pending)}{row("ROS",p=>p.rosSupport===true?c.yes:c.pending)}
      {row(locale==="zh"?"软件定制":"Customization",p=>p.customizationSupport?c.yes:c.no)}{row(locale==="zh"?"环境":"Environment",p=>c[p.indoorOutdoor])}{row(c.status,p=>p.demo?"Demo":"Verified")}
      <div className="grid min-w-[760px] grid-cols-[180px_repeat(3,minmax(190px,1fr))]"><div className="bg-mist p-4"/>{[0,1,2].map(i=><div className="p-4" key={i}>{items[i]&&<Link className="btn btn-primary !w-full" href={`/${locale}/contact?topic=comparison&product=${encodeURIComponent(items[i].displayName)}&source=compare`}>{c.inquiry}</Link>}</div>)}</div>
    </div>}
  </div>
}
