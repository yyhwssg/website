"use client";
import Link from "next/link";
import { useMemo,useState } from "react";
import { Search } from "lucide-react";
import { brands } from "@/data/brands";
import { products } from "@/data/products";
import { applicationScenes } from "@/data/application-scenes";
import { productCategories } from "@/data/product-categories";
import { getCatalogCopy } from "@/content/catalog-copy";
import type { Locale } from "@/types";
export function UnifiedSearch({locale,initialQuery=""}:{locale:Locale;initialQuery?:string}){const c=getCatalogCopy(locale),[q,setQ]=useState(initialQuery);const needle=q.trim().toLowerCase();const result=useMemo(()=>({brands:needle?brands.filter(x=>`${x.name} ${x.chineseName} ${x.shortDescription[locale]}`.toLowerCase().includes(needle)):[],products:needle?products.filter(x=>`${x.displayName} ${x.model} ${x.shortDescription[locale]} ${x.capabilities.map(y=>y[locale]).join(" ")} ${productCategories.filter(c=>x.categoryIds.includes(c.id)).map(c=>c.name[locale]).join(" ")}`.toLowerCase().includes(needle)):[],scenes:needle?applicationScenes.filter(x=>`${x.name[locale]} ${x.description[locale]} ${x.tasks.map(y=>y[locale]).join(" ")}`.toLowerCase().includes(needle)):[]}),[needle,locale]);return <div><label className="flex items-center gap-3 border-b-2 border-ink bg-white p-4"><Search/><input autoFocus data-testid="unified-search" className="w-full text-xl outline-none" value={q} onChange={e=>setQ(e.target.value)} placeholder={c.searchPlaceholder}/></label>{needle&&<div className="mt-10 grid gap-12 lg:grid-cols-3"><Group title={c.brands} items={result.brands.map(x=>[x.id,`${x.name} · ${x.chineseName}`,`/${locale}/brands/${x.slug}`])}/><Group title={c.products} items={result.products.map(x=>[x.id,x.displayName,`/${locale}/robots/${x.slug}`])}/><Group title={c.applications} items={result.scenes.map(x=>[x.id,x.name[locale],`/${locale}/applications/${x.slug}`])}/></div>}</div>}
function Group({title,items}:{title:string;items:string[][]}){return <section><h2 className="border-b border-line pb-3 text-xl font-bold">{title} <span className="text-sm text-slate-400">{items.length}</span></h2><div className="divide-y divide-line">{items.map(x=><Link className="block py-4 font-bold hover:text-blue" key={x[0]} href={x[2]}>{x[1]} →</Link>)}</div></section>}
