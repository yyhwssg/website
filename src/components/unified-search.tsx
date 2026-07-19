"use client";
import Link from "next/link";
import { usePathname,useRouter,useSearchParams } from "next/navigation";
import { useMemo,useRef } from "react";
import { Search,X } from "lucide-react";
import { brands } from "@/data/brands";
import { products } from "@/data/products";
import { applicationScenes } from "@/data/application-scenes";
import { productCategories } from "@/data/product-categories";
import { getCatalogCopy } from "@/content/catalog-copy";
import { buildLocalizedPath,updateQuery } from "@/lib/urls";
import type { Locale } from "@/types";

export function UnifiedSearch({locale}:{locale:Locale}){
  const c=getCatalogCopy(locale),router=useRouter(),pathname=usePathname(),params=useSearchParams(),inputRef=useRef<HTMLInputElement>(null),q=params.get("q")||"",needle=q.trim().toLowerCase();
  const setQuery=(value:string)=>router.replace(updateQuery(pathname,new URLSearchParams(params.toString()),{q:value||null}),{scroll:false});
  const result=useMemo(()=>({brands:needle?brands.filter(x=>`${x.name} ${x.chineseName} ${x.shortDescription[locale]}`.toLowerCase().includes(needle)):[],products:needle?products.filter(x=>`${x.displayName} ${x.model} ${x.shortDescription[locale]} ${x.capabilities.map(y=>y[locale]).join(" ")} ${productCategories.filter(category=>x.categoryIds.includes(category.id)).map(category=>category.name[locale]).join(" ")}`.toLowerCase().includes(needle)):[],scenes:needle?applicationScenes.filter(x=>`${x.name[locale]} ${x.description[locale]} ${x.tasks.map(y=>y[locale]).join(" ")}`.toLowerCase().includes(needle)):[]}),[needle,locale]);
  const total=result.brands.length+result.products.length+result.scenes.length;
  return <div><label className="flex min-h-16 items-center gap-3 border-b-2 border-ink bg-white p-4"><Search/><span className="sr-only">{c.search}</span><input ref={inputRef} autoFocus data-testid="unified-search" className="w-full text-xl outline-none" value={q} onChange={e=>setQuery(e.target.value)} onKeyDown={e=>{if(e.key==="Escape"){setQuery("");inputRef.current?.blur()}}} placeholder={c.searchPlaceholder}/>{q&&<button className="grid min-h-11 min-w-11 place-items-center" type="button" onClick={()=>{setQuery("");inputRef.current?.focus()}} aria-label={c.clearSearch}><X/></button>}</label>
    {!needle?<p className="mt-8 border border-dashed border-line bg-mist p-8 text-center text-slate-600">{c.searchEmpty}</p>:total===0?<div className="mt-8 border border-dashed border-line bg-mist p-8 text-center"><p className="font-bold">{c.searchNoResults}</p><button data-testid="search-empty-clear" onClick={()=>setQuery("")} className="btn btn-secondary mt-5 sm:!w-auto">{c.clearSearch}</button></div>:<div className="mt-10 grid gap-12 lg:grid-cols-3"><Group title={c.brands} items={result.brands.map(x=>[x.id,`${x.name} · ${x.chineseName}`,buildLocalizedPath(locale,`/brands/${x.slug}`)])}/><Group title={c.products} items={result.products.map(x=>[x.id,x.displayName,buildLocalizedPath(locale,`/robots/${x.slug}`)])}/><Group title={c.applications} items={result.scenes.map(x=>[x.id,x.name[locale],buildLocalizedPath(locale,`/applications/${x.slug}`)])}/></div>}
  </div>
}
function Group({title,items}:{title:string;items:string[][]}){return <section><h2 className="border-b border-line pb-3 text-xl font-bold">{title} <span className="text-sm text-slate-400">{items.length}</span></h2><div className="divide-y divide-line">{items.map(x=><Link className="block min-h-12 py-4 font-bold hover:text-blue" key={x[0]} href={x[2]}>{x[1]} →</Link>)}</div></section>}
